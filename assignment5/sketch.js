let table;
let font;
let memes = [];
let mode = 1;
let thumbs = {}; // 불러온 썸네일 이미지 저장
let hovered = null; // 마우스를 올린 밈

let years = [2023, 2024, 2025, 2026];
let days = ['월', '화', '수', '목', '금', '토', '일'];
// 제목 아래 탭 (x = 글자 시작 위치)
let tabs = [
  { name: '연도', x: 40 },
  { name: '요일', x: 95 },
  { name: '시간', x: 150 },
];
let tabY = 112;
let clockX = 450; // 시계 중심
let clockY = 410;
let clockR = 100; // 시계 안쪽 원 반지름 (여기서부터 바깥으로 쌓임)
let gap = 10;     // 점 사이 간격
let base = 520;   // 막대 기준선(0장) 높이. 라벨·대표 사진도 이 값 기준으로 따라 움직임

// 그룹별 밈 개수
let yearCount = {};
let dayCount = {};
let hourCount = {};

// 막대 밑에 넣을 대표 밈 이미지
let yearImages = {};
let dayImages = {};
// 직접 고른 대표 밈 (없는 막대는 그 그룹에서 가장 먼저 저장한 밈)
let yearPicks = {
  2023: 'cat_011.jpg', // 2023-04-23 일 3시
  2024: 'cat_463.jpg', // 2024-10-07 월 19시
  2025: 'cat_534.jpg', // 2025-12-06 토 8시
  2026: 'cat_550.jpg', // 2026-02-09 월 5시
};
// 요일: 0 = 월 ... 6 = 일
let dayPicks = {
  0: 'cat_234.jpg', // 월 · 2024-02-12 18시
  3: 'cat_439.jpg', // 목 · 2024-08-15 4시
  4: 'cat_541.jpg', // 금 · 2026-01-02 10시
  5: 'cat_422.jpg', // 토 · 2024-07-06 18시
  6: 'cat_216.jpg', // 일 · 2023-12-31 15시
};

// 1. 데이터 불러오기
function preload() {
  table = loadTable('data/cats.csv', 'csv', 'header');
  font = loadFont('fonts/BMKkubulim.otf'); // 손글씨 느낌 폰트 (배민 꾸불림체)
}

// 2. 데이터 처리하기
function setup() {
  createCanvas(900, 700);
  textFont(font);

  for (let i = 0; i < table.getRowCount(); i++) {
    // 2022년 밈은 1장뿐이라 제외
    if (table.getNum(i, 'year') < 2023) continue;
    memes.push({
      file: table.getString(i, 'file'),
      date: table.getString(i, 'date'),
      year: table.getNum(i, 'year'),
      weekday: table.getNum(i, 'weekday'), // 0 = 월요일
      hour: table.getNum(i, 'hour'),
      x: width / 2,
      y: height / 2,
      doodle: makeDoodle(),
    });
  }

  // 같은 그룹 안에서 몇 번째 점인지 세기 (점을 쌓는 위치로 사용)
  // 다 세고 나면 yearCount 등에 그룹별 밈 개수가 남음 (막대 위 숫자로 사용)
  for (let m of memes) {
    m.yearIndex = yearCount[m.year] || 0;
    yearCount[m.year] = m.yearIndex + 1;
    m.dayIndex = dayCount[m.weekday] || 0;
    dayCount[m.weekday] = m.dayIndex + 1;
    m.hourIndex = hourCount[m.hour] || 0;
    hourCount[m.hour] = m.hourIndex + 1;
  }

  // 막대 밑 대표 밈: 일단 각 그룹에서 가장 먼저 저장한 밈 하나씩
  for (let m of memes) {
    if (m.yearIndex === 0) yearImages[m.year] = loadImage('thumbs/' + m.file);
    if (m.dayIndex === 0) dayImages[m.weekday] = loadImage('thumbs/' + m.file);
  }

  for (let m of memes) {
    let t = getTarget(m);
    m.x = t.x;
    m.y = t.y;
    m.rot = t.rot;
  }

  // 직접 고른 대표 밈이 있으면 그걸로 바꿈
  for (let y in yearPicks) yearImages[y] = loadImage('thumbs/' + yearPicks[y]);
  for (let d in dayPicks) dayImages[d] = loadImage('thumbs/' + dayPicks[d]);
}

// 3. 시각화하기
function draw() {
  background(255);

  for (let m of memes) {
    let target = getTarget(m);
    m.x = lerp(m.x, target.x, 0.1);
    m.y = lerp(m.y, target.y, 0.1);
    m.rot = lerp(m.rot || 0, target.rot, 0.1);
  }

  hovered = findHovered();
  for (let m of memes) {
    drawDoodle(m);
  }

  drawLabels();
  drawThumbnail();
}

// 마우스와 가장 가까운 점 찾기 (6픽셀 안에 있는 점만)
function findHovered() {
  let found = null;
  let closest = 6;
  for (let m of memes) {
    let d = dist(mouseX, mouseY, m.x, m.y);
    if (d < closest) {
      closest = d;
      found = m;
    }
  }
  return found;
}

// 손으로 그린 듯한 네모: 꼭짓점을 조금씩 흔들고, 살짝 기울이고, 끝을 덜 닫음
function makeDoodle() {
  let s = 3; // 네모 반쪽 크기
  let corners = [[-s, -s], [s, -s], [s, s], [-s, s]];
  let points = [];
  for (let c of corners) {
    points.push([c[0] + random(-0.8, 0.8), c[1] + random(-0.8, 0.8)]);
  }
  // 마지막 선은 시작점에 딱 맞지 않고 조금 지나가거나 모자라게
  points.push([points[0][0] + random(-0.6, 1.2), points[0][1] + random(-0.6, 0.6)]);
  return { points: points, angle: random(-0.25, 0.25) };
}

function drawDoodle(m) {
  push();
  translate(m.x, m.y);
  rotate(m.rot + m.doodle.angle);
  if (m === hovered) {
    fill(0, 0, 255);   // 마우스를 올린 네모는 파랗게 채움
    stroke(0, 0, 255);
  } else {
    noFill();
    stroke(0);
  }
  strokeWeight(1.3);
  strokeJoin(ROUND);
  beginShape();
  for (let p of m.doodle.points) {
    vertex(p[0], p[1]);
  }
  endShape();
  pop();
}

// 마우스를 올린 점의 밈 이미지 보여주기
function drawThumbnail() {
  if (hovered === null) return;

  // 이미지는 처음 마우스를 올렸을 때 한 번만 불러옴
  if (!thumbs[hovered.file]) {
    thumbs[hovered.file] = loadImage('thumbs/' + hovered.file);
  }
  let img = thumbs[hovered.file];

  let w = 150;
  let h = img.width > 1 ? w * img.height / img.width : w;
  let x = mouseX + 15;
  let y = mouseY - h / 2;
  if (x + w > width) x = mouseX - w - 15; // 화면 오른쪽을 넘지 않게
  y = constrain(y, 0, height - h - 25);


  noStroke();
  fill(255);
  rect(x, y, w, h + 25);
  if (img.width > 1) image(img, x, y, w, h);
  noFill();
  stroke(0, 0, 255);
  strokeWeight(1.5);
  rect(x, y, w, h + 25);
  noStroke();
  fill(0, 0, 255);
  textSize(12);
  textAlign(LEFT, CENTER);
  text(hovered.date + ' ' + days[hovered.weekday] + ' ' + hovered.hour + '시', x + 5, y + h + 12);
}

// 모드에 따라 점이 가야 할 위치 계산
function getTarget(m) {
  let perRow = 10; // 한 줄에 놓는 점 개수

  if (mode === 1) {
    let cx = map(years.indexOf(m.year), 0, years.length - 1, 150, width - 150);
    return {
      x: cx + ((m.yearIndex % perRow) - perRow / 2) * gap,
      y: base - floor(m.yearIndex / perRow) * gap,
      rot: 0,
    };
  }

  if (mode === 2) {
    perRow = 8; // 요일은 칸이 7개라 좁게
    let cx = map(m.weekday, 0, 6, 120, width - 120);
    return {
      x: cx + ((m.dayIndex % perRow) - perRow / 2) * gap,
      y: base - floor(m.dayIndex / perRow) * gap,
      rot: 0,
    };
  }

  // mode 3: 24시간 시계. 0시가 위, 시계 방향
  let angle = map(m.hour + 0.5, 0, 24, 0, TWO_PI) - HALF_PI;
  let r = clockR + floor(m.hourIndex / 3) * 8.5;
  let side = ((m.hourIndex % 3) - 1) * 8.5; // 한 시간 칸 안에 3줄로 쌓기
  return {
    x: clockX + cos(angle) * r + cos(angle + HALF_PI) * side,
    y: clockY + sin(angle) * r + sin(angle + HALF_PI) * side,
    rot: angle, // 네모도 시계 바늘 방향으로 돌려서 겹치지 않게
  };
}

function drawLabels() {
  fill(0);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(34);
  text('밈 줍는 시간', 40, 28); // 작품 제목
  textSize(20);
  let titles = ['', '연도별 저장한 밈 수', '요일별 저장한 밈 수', '시간대별 저장한 밈 수 (24시간)'];
  text(titles[mode], 40, 80);
  textSize(13);
  textAlign(RIGHT, TOP);
  text('점 하나 = 밈 한 장 (총 ' + memes.length + '장)', width - 40, tabY + 3); // 탭과 같은 줄

  drawTabs();

  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(14);

  if (mode === 1) {
    for (let i = 0; i < years.length; i++) {
      let cx = map(i, 0, years.length - 1, 150, width - 150);
      drawBaseLine(cx, 10);
      textSize(20);
      text(years[i], cx - 4, base + 28);
      drawCount(yearCount[years[i]], cx - 4, 10);
      drawYearImage(yearImages[years[i]], cx);
    }
  }

  if (mode === 2) {
    for (let i = 0; i < days.length; i++) {
      let cx = map(i, 0, 6, 120, width - 120);
      drawBaseLine(cx, 8);
      textSize(20);
      text(days[i], cx - 4, base + 28);
      drawCount(dayCount[i], cx - 4, 8);
      drawRepImage(dayImages[i], cx - 4);
    }
  }

  if (mode === 3) {
    for (let h = 0; h < 24; h += 3) {
      let angle = map(h, 0, 24, 0, TWO_PI) - HALF_PI;
      text(h, clockX + cos(angle) * (clockR - 20), clockY + sin(angle) * (clockR - 20));
    }
    // 시계는 칸이 좁아서 막대 끝에 장 수만
    textSize(10);
    for (let h = 0; h < 24; h++) {
      let n = hourCount[h] || 0;
      if (n === 0) continue;
      let angle = map(h + 0.5, 0, 24, 0, TWO_PI) - HALF_PI;
      let r = clockR + (ceil(n / 3) - 1) * 8.5 + 16;
      text(n, clockX + cos(angle) * r, clockY + sin(angle) * r);
    }
  }
}

// 막대 밑, 라벨 위 가로선 (막대 폭과 같은 길이)
function drawBaseLine(cx, perRow) {
  let left = cx - (perRow / 2) * gap - 3;      // 맨 왼쪽 네모의 왼쪽 끝
  let right = cx + (perRow / 2 - 1) * gap + 3; // 맨 오른쪽 네모의 오른쪽 끝
  stroke(0);
  strokeWeight(1.5);
  line(left, base + 11, right, base + 11);
  noStroke();
}

// 연도 대표 밈: 가로 폭을 막대(네모 10개) 폭과 똑같이, 세로는 비율대로
function drawYearImage(img, cx) {
  if (!img || img.width <= 1) return; // 아직 불러오는 중
  let left = cx - 5 * gap - 3;  // 맨 왼쪽 네모의 왼쪽 끝
  let right = cx + 4 * gap + 3; // 맨 오른쪽 네모의 오른쪽 끝
  let w = right - left;
  let h = w * img.height / img.width;
  image(img, left, base + 47, w, h);
}

// 요일 대표 밈 (80x80 칸 안에 비율 유지해서)
function drawRepImage(img, cx) {
  if (!img || img.width <= 1) return; // 아직 불러오는 중
  let box = 80;
  let s = min(box / img.width, box / img.height);
  let w = img.width * s;
  let h = img.height * s;
  image(img, cx - w / 2, base + 47 + (box - h) / 2, w, h);
}

// 막대 위에 장 수(위)와 비율(아래)
function drawCount(n, cx, perRow) {
  let rows = ceil(n / perRow);
  let top = base - (rows - 1) * gap - gap / 2; // 맨 윗줄 네모의 윗변
  let percent = n / memes.length * 100;
  percent = percent < 1 ? nf(percent, 1, 1) : round(percent);
  textSize(13);
  text(n, cx, top - 30);
  textSize(11);
  text(percent + '%', cx, top - 14);
  textSize(14);
}

// 탭: 지금 보고 있는 탭은 검정 + 밑줄, 나머지는 회색
function drawTabs() {
  textSize(16);
  textAlign(LEFT, TOP);
  for (let i = 0; i < tabs.length; i++) {
    let t = tabs[i];
    t.w = textWidth(t.name);
    noStroke();
    fill(mode === i + 1 || overTab(t) ? 0 : 160);
    text(t.name, t.x, tabY);
    if (mode === i + 1) {
      stroke(0);
      strokeWeight(1.5);
      line(t.x, tabY + 21, t.x + t.w, tabY + 21);
    }
  }
}

// 마우스가 탭 글자 위에 있는지
function overTab(t) {
  return mouseX > t.x && mouseX < t.x + t.w && mouseY > tabY - 4 && mouseY < tabY + 22;
}

function mousePressed() {
  for (let i = 0; i < tabs.length; i++) {
    if (overTab(tabs[i])) mode = i + 1;
  }
}

function keyPressed() {
  if (key === '1') mode = 1;
  if (key === '2') mode = 2;
  if (key === '3') mode = 3;
}
