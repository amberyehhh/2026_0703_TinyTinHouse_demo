// 用真的瀏覽器打開網頁檢查。用法：node test/run.cjs
const { chromium } = require("playwright"),
  http = require("http"),
  fs = require("fs"),
  path = require("path"),
  assert = require("assert");
const root = path.join(__dirname, ".."),
  TYPE = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = http.createServer((q, r) => {
  const f = path.join(root, q.url === "/" ? "index.html" : decodeURIComponent(q.url));
  fs.readFile(f, (e, b) => {
    r.writeHead(e ? 404 : 200, { "content-type": TYPE[path.extname(f)] || "text/plain" });
    r.end(e ? "" : b);
  });
});
// 畫完會呼叫 noLoop，p5 的 isLooping() 變成 false
const drawn = p => p.waitForFunction(() => window.isLooping && !window.isLooping(), null, { timeout: 20000 });
// 把畫布縮成 40×28 格，數有幾種顏色，並找出四個角落有沒有畫到
const colors = p =>
  p.evaluate(() => {
    const c = document.createElement("canvas");
    c.width = 40;
    c.height = 28;
    const x = c.getContext("2d");
    x.drawImage(document.querySelector("canvas"), 0, 0, 40, 28);
    return [...new Uint32Array(x.getImageData(0, 0, 40, 28).data.buffer)];
  });

const CASES = {
  "打開後畫滿整張，沒有錯誤": async open => {
    const p = await open();
    await drawn(p);
    const c = await colors(p);
    assert.ok(new Set(c).size > 100, "顏色太少，可能沒畫出來");
    assert.ok(new Set(c.slice(-40)).size > 10, "最下面一排沒畫到");
  },
  "重新整理，圖樣不一樣": async open => {
    const p = await open();
    await drawn(p);
    const a = await colors(p);
    await p.reload();
    await drawn(p);
    assert.notDeepEqual(await colors(p), a);
  },
  "按 S 下載圖片，打開網頁時不會自己下載": async open => {
    const p = await open();
    let n = 0;
    p.on("download", () => n++);
    await drawn(p);
    assert.equal(n, 0);
    const [d] = await Promise.all([p.waitForEvent("download"), p.keyboard.press("s")]);
    assert.equal(d.suggestedFilename(), "tiny-tin-house.png");
  },
  "p5 沒載到時有說明": async open => {
    const p = await open(c => c.route("**/p5.min.js", r => r.abort()));
    assert.match(await p.locator("body").innerText(), /圖樣載入失敗/);
  },
  手機寬度不會左右捲動: async open => {
    const p = await open(null, { width: 375, height: 667 });
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  },
};

server.listen(0, async () => {
  const url = `http://localhost:${server.address().port}/`,
    b = await chromium.launch();
  let bad = 0;
  for (const [name, f] of Object.entries(CASES)) {
    const errs = [];
    const c = await b.newContext();
    try {
      await f(async (prep, viewport = { width: 1280, height: 800 }) => {
        if (prep) await prep(c);
        const p = await c.newPage();
        await p.setViewportSize(viewport);
        p.on("pageerror", e => errs.push(e.message));
        await p.goto(url);
        return p;
      });
      assert.deepEqual(errs, []);
      console.log("PASS", name);
    } catch (e) {
      bad++;
      console.log("FAIL", name, e.message.split("\n")[0], errs);
    }
    await c.close();
  }
  await b.close();
  server.close();
  process.exitCode = bad ? 1 : 0;
});
