// let color_palette = ["#F5D987", "#B5BDB9", "#B59E8C", "#B57F6E", "#7A5B51"];
// let basePalette = ["#9DADBE", "#e5d5b5", "#d1dac6"];
let color_palette;
let basePalette;
let padding = 300;

async function setup() {
  createCanvas(2000, 1400); // 畫布大小：width, height

  // 呼叫自己建立的函式
  // RJ_rect(100, 200, 10, 50, 10, 20, 5);
  // let color_random = random();

  // 想看哪組,就把下面數字改成該組的值(改一個數字就好)
  let color_random = 0.95;

  //  0.05 夏①海鹽汽水   0.55 夏③水族箱      0.75 油畫·莫內
  //  0.15 夏②青檸蘇打   0.65 夏④晴空海岸     0.85 油畫·梵谷
  //  0.25 原③薄荷讚     0.35 原④大地讚       0.45 原⑤墨綠讚
  //  0.95 日系⑤霧霞讚

  if (color_random < 0.1) {
    // 夏① 海鹽汽水(更透+氣泡跳色)
    color_palette = ["#8FD4E8", "#B8ECED", "#E0F7F5", "#4FB8D4", "#FFFFFF", "#A0E8D0"];
    basePalette = ["#F0FBFA", "#E4F6F5"];
  } else if (color_random < 0.2) {
    // 夏② 青檸蘇打(更透+檸黃氣泡)
    color_palette = ["#B4E88C", "#E6F5A0", "#D4F0D8", "#8FD98F", "#FCFCE8", "#F5E96B"];
    basePalette = ["#F4FBE8", "#EAF6DD"];
  } else if (color_random < 0.3) { //讚
    color_palette = ["#FC9F5B", "#FBD1A2", "#ECE4B7", "#7DCFB6", "#33CA7F"];
    basePalette = ["#f4fbf1", "#dbefea"];
  } else if (color_random < 0.4) { //讚
    color_palette = ["#F5D987", "#B5BDB9", "#B59E8C", "#B57F6E", "#7A5B51"];
    basePalette = ["#bac9d8", "#e5d5b5", "#d1dac6"];
  } else if (color_random < 0.5) { //讚
    color_palette = ["#EFF1ED", "#373D20", "#717744", "#BCBD8B", "#766153", "#DFDCD2"];
    basePalette = ["#cad3dc", "#EFF1ED"];
  } else if (color_random < 0.6) {
    // 夏③ 水族箱(更透+青碧氣泡)
    color_palette = ["#6FD4CE", "#A0E8DC", "#D0F5EC", "#3DAAA8", "#F0FFFC", "#7FE8C0"];
    basePalette = ["#EAF7F3", "#D8F0EA"];
  } else if (color_random < 0.7) {
    // 夏④ 晴空海岸(更透+天藍氣泡)
    color_palette = ["#9AD4F0", "#C4EAF5", "#E4F5FC", "#6BB8E0", "#FFFFFF", "#B0E4E8"];
    basePalette = ["#F0F9FD", "#DEEFF7"];
  } else if (color_random < 0.8) {
    // 薄荷糖(牆用)
    color_palette = ["#B8E6D9", "#D4F0E8", "#A0DECD", "#7FCFBA", "#F0FFF9", "#FFD5C2"];
    basePalette = ["#EEFAF5", "#DFF3EC"];
  } else if (color_random < 0.9) {
    // 蜜桃汽水(牆用)
    color_palette = ["#FFB5A7", "#FCD5CE", "#FFE5D9", "#F8AD9D", "#FFF0E6", "#FEC89A"];
    basePalette = ["#FFF4EE", "#FFEBE0"];
  } else  {
    // 檸檬奶油(門窗用)
    color_palette = ["#FDE68A", "#FEF3C7", "#FCEFB4", "#F9DC5C", "#FFFBEB", "#A0E8D0"];
    basePalette = ["#FFFDF0", "#FEF8DD"];
  } 
  

  background(random(basePalette)); // 背景顏色
  colorMode(HSB);

  // // 使用迴圈重複繪製
  // for (let i = 0; i < 250; i++) {
  //   let x = random(-padding, width);
  //   let y = random(-padding, height);
  //   let xCount = int(random(5, 20));
  //   let yCount = int(random(20, 200));
  //   let R = 4;
  //   let xSpan = R + random(2, 5);
  //   let ySpan = R + random(3);
  //   RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);
  //   await sleep(10);
  // }

  // // 使用迴圈重複繪製 - 中間層
  // for (let i = 0; i < 350; i++) {
  //   let x = random(-padding, width);
  //   let y = random(-padding, height);
  //   let xCount = int(random(5, 20));
  //   let yCount = int(random(20, 200));
  //   let R = 4;
  //   let xSpan = R + random(2, 5);
  //   let ySpan = R + random(3);
  //   RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);
  //   await sleep(10);
  // }

  // 大小不一的鐵皮
  let xsum = 0; // 紀錄當前x座標，初始值0
  let ysum = 0; // 紀錄當前y座標，初始值0
  let yCount = 58; // y方向點點牌數，預設58

  for (let i = 0; i < 50; i++) {
    // 暴力的畫40個矩形

    let R = 4;
    let xSpan = R + 2;
    let ySpan = R + 2;
    let xCount = int(random(38, 60)); // 隨機每個矩形寬度
    let x = xsum;
    let y = ysum;

    RJ_rect(x, y, xCount, yCount, xSpan, ySpan, R);

    xsum = xsum + xCount * xSpan; // 更新矩形x座標，新座標=上一個座標+排數*間距

    if (xsum > width) {
      // 如果新的x座標已經超出畫面
      ysum = ysum + yCount * ySpan; // 換下一排，更新y座標
      yCount = int(random(28, 100)); // 隨機下一排的y排數
      xsum = 0; // 歸零x座標，到畫布最左邊
    }
  }
  // 只畫一次
  noLoop();
}

function draw() { }

// 按 S 才存圖。原本畫完就自動存，訪客一打開網頁就會被下載檔案
function keyPressed() {
  if (key === 's' || key === 'S') saveCanvas('tiny-tin-house', 'png');
}

// _x: 起始x座標, _y: 起始y座標, _xCount: x方向點點排數, _yCount: y方向點點排數, _xSpan: x方向間距, _ySpan: y方向間距, _R: 點點大小
function RJ_rect(_x, _y, _xCount, _yCount, _xSpan, _ySpan, _R) {
  //let offsetX = (_xCount - 1) * _xSpan / 2;
  //let offsetY = (_yCount - 1) * _ySpan / 2;

  let mainClr = random(color_palette); // 隨機選一個顏色
  let fade_scale = random(); // 0-1

  let mainHue = hue(mainClr);
  let mainSat = saturation(mainClr);
  let mainBri = brightness(mainClr);

  let lightClr = color(mainHue, mainSat - 80, mainBri + 70); // 當前顏色調亮

  // // 設定 noise 生鏽參數 -----------------------------------------------
  // let noiseStep = 0.002; // 波型取樣距離，小->波型變化小；大->波型變化大
  // let sharpness = 0.1; // 銳利取樣範圍，大->比較不銳利；銳利畫取樣範圍，小-> 邊緣銳利
  // let noiseRnd = random();

  // 繪製點點矩陣
  for (let i = 0; i < _xCount; i++) {
    let px = i * _xSpan + _x; // 計算 x 座標
    //let px = i * _xSpan + _x - offsetX;  // 有減 offsetX

    for (let j = 0; j < _yCount; j++) {
      let py = j * _ySpan + _y; // 計算 y 座標
      //let py = j * _ySpan + _y - offsetY;  // 有減 offsetY

      let fade_rate = j / _yCount; // 0-1
      fade_rate = map(fade_rate, 0, 1, 0, fade_scale);

      if (random() > fade_rate) {
        push(); // 儲存畫布目前狀態
        translate(px, py); // 移動畫布原點

        if (random() > 0.3) {
          fill(abs(sin(px / 10)) < 0.4 ? lightClr : mainClr); // 畫出亮色線條
        }
        else {
          fill(abs(sin(py / 10)) < 0.4 ? lightClr : mainClr); // 畫出亮色線條
        }

        // // 繪製 noise 生鏽 -----------------------------------------------
        // if (noiseRnd < 0.5) {
        //   let off = noise(px * noiseStep, py * noiseStep);
        //   let valley = abs(sin(px / 20));
        //   let offStroke = constrain(map(off, 0.5 - sharpness, 0.5 + sharpness, 0, 1) * _R * 3, 0, _R * 3) * valley * 0.7;
        //   stroke("#f6dc88");
        //   noFill();
        //   strokeWeight(2);
        //   circle(0, 0, offStroke);
        // }





        // fill(mainClr); // 填色
        noStroke(); // 不要外框線
        let r = _R * random(0.1, 1.5);
        circle(0, 0, r); //

        // // 用線條繪製 XX 材質
        // if (random() < 0.05) {
        //   noFill();
        //   stroke(mainClr);
        //   strokeWeight(2);
        //   line(-r, -r, r, r);
        //   line(-r, r, r, -r);
        // }

        // 繪製 正方形 材質
        // if (random() < 0.1) {
        //   noFill();
        //   stroke(mainClr);
        //   strokeWeight(2);
        //   square(-r, -r, r);
        //   // line(-r, r, r, -r);
        // }

        // 用繪製 雪花 材質
        if (random() < 0.011) {
          noFill();
          stroke(mainClr);
          strokeWeight(2);
          for (let a = 0; a < TWO_PI; a += PI / 4) {
            // 每 45 度一條,共 8 方向
            line(0, 0, cos(a) * r * 1.2, sin(a) * r * 1.2);
          }
        }

        // // 用弧線繪製毛茸茸材質
        // if (random() < 0.01) {
        //   noFill();
        //   stroke(random(color_palette)); // 隨機跳色
        //   strokeWeight(2);
        //   push();
        //   rotate(random(TWO_PI));
        //   let arcW = r * 2 * random(0.8, 2);
        //   let arcH = r * 2 * random(0.8, 2);
        //   arc(-random(r), random(r), arcW, arcH, 0, PI * 1.5);
        //   pop();
        // }

        pop(); // 回復至畫布先前狀態
      }
    }
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
