
let img1, img2;

// 图片动画
let currentFrame = 0;
let lastFrameTime = 0;
const frameDuration = 1000 / 6; // 6 FPS

// 图片显示区域
let imgX, imgY, imgW, imgH;

// 烟花粒子
let particles = [];

function preload() {
  img1 = loadImage("c1.jpg");
  img2 = loadImage("c2.jpg");
}

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);

  // 保证手机触屏可以操作
  canvas.elt.style.touchAction = "none";

  // 烟花保持流畅
  frameRate(60);

  imageMode(CORNER);

  // 监听鼠标和手指点击
  canvas.elt.addEventListener("pointerdown", function(event) {
    event.preventDefault();

    let rect = canvas.elt.getBoundingClientRect();

    let x = (event.clientX - rect.left) * width / rect.width;
    let y = (event.clientY - rect.top) * height / rect.height;

    createFireworks(x, y);
  });
}

function draw() {
  background(15, 15, 30);

  // 计算图片尺寸，保持原比例
  let img = img1;
  let s = min(width / img.width, height / img.height);

  imgW = img.width * s;
  imgH = img.height * s;

  imgX = (width - imgW) / 2;
  imgY = (height - imgH) / 2;

  // 每隔约167毫秒切换一次图片
  if (millis() - lastFrameTime >= frameDuration) {
    currentFrame = 1 - currentFrame;
    lastFrameTime = millis();
  }

  // 播放两张图片
  if (currentFrame === 0) {
    image(img1, imgX, imgY, imgW, imgH);
  } else {
    image(img2, imgX, imgY, imgW, imgH);
  }

  // 绘制烟花粒子
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];

    p.x += p.vx;
    p.y += p.vy;

    p.vx *= 0.98;
    p.vy *= 0.98;
    p.vy += 0.035;

    p.life -= 2.5;

    let alpha = map(p.life, 0, 255, 0, 255);

    noStroke();

    // 粒子发光效果
    fill(p.r, p.g, p.b, alpha * 0.25);
    circle(p.x, p.y, p.size * 3);

    fill(p.r, p.g, p.b, alpha);
    circle(p.x, p.y, p.size);

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }
}

// 生成彩色烟花
function createFireworks(x, y) {

  // 只允许点击图片上半部分
  if (
    x < imgX ||
    x > imgX + imgW ||
    y < imgY ||
    y > imgY + imgH / 2
  ) {
    return;
  }

  // 随机选择一种烟花颜色
  let colors = [
    [255, 70, 90],    // 红色
    [255, 190, 50],   // 金色
    [80, 180, 255],   // 蓝色
    [190, 100, 255],  // 紫色
    [255, 120, 200],  // 粉色
    [100, 255, 180],  // 绿色
    [255, 255, 255]   // 白色
  ];

  let c = random(colors);

  // 每次爆炸产生45个粒子
  for (let i = 0; i < 45; i++) {

    let angle = random(TWO_PI);
    let speed = random(1.5, 5);

    particles.push({
      x: x,
      y: y,

      vx: cos(angle) * speed,
      vy: sin(angle) * speed,

      r: c[0],
      g: c[1],
      b: c[2],

      size: random(2, 5),
      life: random(180, 255)
    });
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
