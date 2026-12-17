let ufoClicked = false;
let catProgress = 0;
let ufoMoveX = 0;

function setup() {
  createCanvas(650, 850);
}

function draw() {
  background(0, 0, 255);

  push();
  translate(ufoMoveX, 0);
  drawCatFace();
  pop();

  drawUfoBody();

  if (ufoClicked && catProgress < 1) {
    catProgress += 0.005;

    if (catProgress > 1) {
      catProgress = 1;
    }
  }

  if (catProgress >= 1 && ufoMoveX < 510) {
    ufoMoveX += 10;

    if (ufoMoveX > 510) {
      ufoMoveX = 510;
    }
  }

  if (catProgress < 1 && (isHoveringUfo() || ufoClicked)) {
    let catScale = 1 - catProgress;
    let catY = lerp(750, 201.75, catProgress);

    if (catScale > 0) {
      push();
      translate(325, catY);
      scale(catScale);
      translate(-325, -750);

      drawCatBody();

      push();
      translate(0, 637.5);
      drawCatFace();
      pop();

      pop();
    }

    drawLightBeam();
  }
}

function mousePressed() {
  if (isHoveringUfo()) {
    ufoClicked = true;
  }
}

function keyPressed() {
  if (keyCode === ESCAPE) {
    ufoClicked = false;
    catProgress = 0;
    ufoMoveX = 0;
  }

    if (key === "s" || key === "S") {
    saveCanvas("ufo-cat", "png");
  }
}

function isHoveringUfo() {
  let hoveringBody =
    mouseX > 150 &&
    mouseX < 500 &&
    mouseY > 137 &&
    mouseY < 239;

  let hoveringGlass =
    mouseX > 220 &&
    mouseX < 430 &&
    mouseY > 51 &&
    mouseY < 165;

  return hoveringBody || hoveringGlass;
}

function drawLightBeam() {
  let ctx = drawingContext;
  let gradient = ctx.createLinearGradient(0, 214, 0, 850);

  if (ufoClicked) {
    gradient.addColorStop(0, "rgba(9, 187, 200, 0.8)");
    gradient.addColorStop(1, "rgba(9, 187, 200, 0)");
  } else {
    gradient.addColorStop(0, "rgba(217, 252, 237, 0.8)");
    gradient.addColorStop(1, "rgba(217, 252, 237, 0)");
  }

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(276, 214);
  ctx.lineTo(374, 214);
  ctx.lineTo(460, 850);
  ctx.lineTo(190, 850);
  ctx.closePath();
  ctx.fill();
}

function drawUfoBody() {
  push();
  translate(ufoMoveX, 0);

  // UFO 유리
  stroke(9, 187, 200);
  strokeWeight(3);
  fill(9, 187, 200, 80);
  arc(325, 165, 210, 227.5, PI, TWO_PI);

  // UFO 상단
  noStroke();
  fill(209, 199, 217);
  arc(325, 200, 350, 126, PI, TWO_PI);

  // UFO 밑면
  stroke(209, 199, 217);
  strokeWeight(3);
  fill(172, 172, 228);
  ellipse(325, 200, 347, 77);

  // UFO 구멍
  noStroke();
  fill(209, 199, 217);
  ellipse(325, 214, 112, 30);

  if (catProgress >= 1) {
    fill(172, 172, 228);
  } else if (ufoClicked) {
    fill(9, 187, 200);
  } else if (isHoveringUfo()) {
    fill(217, 252, 237);
  } else {
    fill(172, 172, 228);
  }

  ellipse(325, 214, 98, 24);

  // 라이트
  if (catProgress >= 1) {
    fill(229, 144, 61);
  } else if (ufoClicked) {
    if (frameCount % 20 < 10) {
      fill(9, 187, 200);
    } else {
      fill(229, 144, 61);
    }
  } else if (isHoveringUfo()) {
    fill(0, 0, 255);
  } else {
    fill(229, 144, 61);
  }
  stroke(172, 172, 228);
  strokeWeight(3);
  ellipse(325, 149.6, 11, 11);
  ellipse(395, 154.5, 11, 11);
  ellipse(255, 154.5, 11, 11);
  ellipse(195, 167, 11, 11);
  ellipse(455, 167, 11, 11);

  pop();
}

function drawCatFace() {
  noStroke();
  fill(211);

  // 얼굴과 귀
  triangle(269.875, 73.125, 298.75, 76.625, 278.1, 103.75);
  triangle(379.25, 74.35, 353, 76.625, 372.4, 103.75);
  ellipse(325, 112.5, 109.375, 87.5);

  // 귀 안쪽
  fill(0);
  triangle(270.05, 73.475, 285.625, 81.875, 277.75, 93.25);
  triangle(379.075, 74.7, 364.375, 82.75, 372.25, 93.25);

  // 눈 위의 곡선
  noFill();
  stroke(0);
  strokeWeight(1.05);
  bezier(284.75, 90.625, 290.875, 84.5, 302.775, 84.5, 307.5, 93.25);
  bezier(342.5, 93.25, 347.225, 84.5, 358.625, 84.5, 365.25, 90.625);

  // 둥근 눈
  noStroke();
  fill(0);
  ellipse(297.35, 92.2, 12.6, 11.9);
  ellipse(351.25, 92.2, 12.6, 11.9);

  // 코 옆의 짧은 선
  noFill();
  stroke(0);
  strokeWeight(1.05);
  bezier(314.5, 98.5, 312.05, 102, 310.125, 105.85, 309.075, 108.65);
  bezier(335.5, 98.5, 337.95, 102, 339.875, 105.85, 341.925, 108.65);

  // 코
  noStroke();
  fill(0);
  beginShape();
  vertex(308.725, 108.65);
  bezierVertex(314.15, 103.75, 318.875, 101.825, 325, 101.825);
  bezierVertex(331.125, 101.825, 335.5, 103.75, 341.275, 108.65);
  bezierVertex(337.775, 114.775, 332.175, 120.55, 325, 121.775);
  bezierVertex(317.825, 120.55, 312.225, 114.775, 308.725, 108.65);
  endShape(CLOSE);

  // 긴 수염
  stroke(0);
  strokeWeight(0.875);
  line(305.925, 109.875, 255, 96.75);
  line(302.25, 118.1, 255, 122.125);
  line(344.075, 109.875, 395, 96.75);
  line(347.75, 118.1, 395, 122.125);

  // 입
  stroke(0);
  strokeWeight(0.875);
  line(325, 121.25, 325, 126);
  noFill();
  line(318, 133.5, 332, 133.5);

  // 입 아래 작은 타원
  noStroke();
  fill(0);
  ellipse(325, 138.225, 7, 4.2);
}

function drawCatBody() {
  // 몸통
  noStroke();
  fill(211);
  rect(270, 750, 109.375, 450);

  // 왼쪽으로 뻗은 팔
  strokeCap(ROUND);
  stroke(211);
  strokeWeight(30);
  line(280, 800, 240, 800);

  // 오른쪽으로 뻗은 팔
  line(370, 800, 410, 800);

  // 다리
  line(285, 1200, 285, 1240);
  line(364.5, 1200, 364.5, 1240);
}