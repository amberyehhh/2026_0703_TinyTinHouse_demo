# TinyTinHouse

用 p5.js 產生的鐵皮拼接圖樣。畫面由大小不一的色塊排成，每塊由數千個小圓點組成，每次重新整理排列都不同。

**[打開看](https://amberyehhh.github.io/2026_0703_TinyTinHouse_demo/)**，按 S 可存成圖片。

![圖樣預覽](preview.png)

## 怎麼畫出來的

```mermaid
flowchart LR
  A["隨機決定鐵皮寬度"] --> B["從配色挑一個顏色"]
  B --> C["排滿小圓點<br>越往下越稀疏"]
  C --> D{"這一排滿了嗎"}
  D -- "還沒" --> A
  D -- "滿了" --> E["換下一排，隨機決定高度"]
  E --> F{"超出畫布了嗎"}
  F -- "還沒" --> A
  F -- "超出" --> G["停止"]
```

亮紋由正弦函數決定，約每 90 個點有一個會多畫一朵雪花，讓表面看起來粗糙。

## 做過的取捨

- **一格畫一片，不一次畫完。** 原本整張一次畫完，Lighthouse 模擬的手機會卡住約 0.7 秒，還多畫了看不到的部分。改成一格畫一片、超出畫布就停。代價是剛打開時會看到鐵皮一片片出現。
- **按 S 才存圖。** 原本畫完就自動下載，訪客一打開網頁就會收到檔案。
- **p5.js 放在專案裡，不連外部網址。** 別人的主機停了，這張圖還在。

配色有 10 組，目前用「檸檬奶油」。要換就改 `sketch.js` 的 `PALETTE`。

## 在自己的電腦執行

不用安裝，也沒有環境變數。

```bash
python3 -m http.server 8000
```

打開 http://localhost:8000 。跑檢查和測試：

```bash
npm install
npx playwright install chromium
npm run lint && npm test
```

每次推上 GitHub 會先跑這兩項，沒過就不會部署。

## 授權

程式用 [MIT](LICENSE)。[p5.js](https://p5js.org) 1.10.0 是 LGPL 2.1。
