// 配色：colors 是鐵皮的顏色，base 是背景色。想換一組就改 PALETTE 的名字
const PALETTES = {
  海鹽汽水: { colors: ["#8FD4E8", "#B8ECED", "#E0F7F5", "#4FB8D4", "#FFFFFF", "#A0E8D0"], base: ["#F0FBFA", "#E4F6F5"] },
  青檸蘇打: { colors: ["#B4E88C", "#E6F5A0", "#D4F0D8", "#8FD98F", "#FCFCE8", "#F5E96B"], base: ["#F4FBE8", "#EAF6DD"] },
  薄荷: { colors: ["#FC9F5B", "#FBD1A2", "#ECE4B7", "#7DCFB6", "#33CA7F"], base: ["#f4fbf1", "#dbefea"] },
  大地: { colors: ["#F5D987", "#B5BDB9", "#B59E8C", "#B57F6E", "#7A5B51"], base: ["#bac9d8", "#e5d5b5", "#d1dac6"] },
  墨綠: { colors: ["#EFF1ED", "#373D20", "#717744", "#BCBD8B", "#766153", "#DFDCD2"], base: ["#cad3dc", "#EFF1ED"] },
  水族箱: { colors: ["#6FD4CE", "#A0E8DC", "#D0F5EC", "#3DAAA8", "#F0FFFC", "#7FE8C0"], base: ["#EAF7F3", "#D8F0EA"] },
  晴空海岸: { colors: ["#9AD4F0", "#C4EAF5", "#E4F5FC", "#6BB8E0", "#FFFFFF", "#B0E4E8"], base: ["#F0F9FD", "#DEEFF7"] },
  薄荷糖: { colors: ["#B8E6D9", "#D4F0E8", "#A0DECD", "#7FCFBA", "#F0FFF9", "#FFD5C2"], base: ["#EEFAF5", "#DFF3EC"] },
  蜜桃汽水: { colors: ["#FFB5A7", "#FCD5CE", "#FFE5D9", "#F8AD9D", "#FFF0E6", "#FEC89A"], base: ["#FFF4EE", "#FFEBE0"] },
  檸檬奶油: { colors: ["#FDE68A", "#FEF3C7", "#FCEFB4", "#F9DC5C", "#FFFBEB", "#A0E8D0"], base: ["#FFFDF0", "#FEF8DD"] },
};
const PALETTE = PALETTES.檸檬奶油;

function setup() {
  createCanvas(2000, 1400); // 畫布大小：width, height

  background(random(PALETTE.base)); // 背景顏色
  colorMode(HSB);

  // 大小不一的鐵皮
  let xsum = 0; // 紀錄當前x座標，初始值0
  let ysum = 0; // 紀錄當前y座標，初始值0
  let yCount = 58; // y方向點點牌數，預設58

  for (let i = 0; i < 50; i++) {
    // 暴力的畫50個矩形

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
  let mainClr = random(PALETTE.colors); // 隨機選一個顏色
  let fade_scale = random(); // 0-1

  let mainHue = hue(mainClr);
  let mainSat = saturation(mainClr);
  let mainBri = brightness(mainClr);

  let lightClr = color(mainHue, mainSat - 80, mainBri + 70); // 當前顏色調亮

  // 繪製點點矩陣
  for (let i = 0; i < _xCount; i++) {
    let px = i * _xSpan + _x; // 計算 x 座標

    for (let j = 0; j < _yCount; j++) {
      let py = j * _ySpan + _y; // 計算 y 座標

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

        noStroke(); // 不要外框線
        let r = _R * random(0.1, 1.5);
        circle(0, 0, r); //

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

        pop(); // 回復至畫布先前狀態
      }
    }
  }
}
