---
title: 권나연의 과제 아카이브
permalink: /README.html
---

# 권나연의 과제 아카이브

2026-2 정보문화기술입문 p5.js 개인 과제 모음

- 홈페이지: https://skykwon740.github.io/iict-archive/
- 보고서 페이지: https://skykwon740.github.io/iict-archive/README.html

| 번호 | 과제 | 제목 | 실행 |
|---|---|---|---|
| 1 | Photo | 침대 위의 인형들 | [열기](https://skykwon740.github.io/iict-archive/assignment1/) |
| 2 | Random | 미생물 페트리 접시 | [열기](https://skykwon740.github.io/iict-archive/assignment2/) |
| 3 | Button | 동족 납치 UFO | [열기](https://skykwon740.github.io/iict-archive/assignment3/) |
| 5 | Visualization | 밈 줍는 시간 | [열기](https://skykwon740.github.io/iict-archive/assignment5/) |

---

## Assignment 1. Photo — 침대 위의 인형들

[스케치 실행하기](https://skykwon740.github.io/iict-archive/assignment1/) · [코드](assignment1/sketch.js)

### 과제 설명

침대 위의 상어 인형, 검은 고양이 인형, 도넛 쿠션을 기본 도형으로 단순화해 표현했다.

- 촬영 일자: 2026.9.16. 11:10PM

| 촬영한 사진 | 스케치 |
|---|---|
| ![촬영한 사진](images/hw1-photo.jpg) | ![스케치 스크린샷](images/hw1-sketch.png) |

---

## Assignment 2. Random — 미생물 페트리 접시

[스케치 실행하기](https://skykwon740.github.io/iict-archive/assignment2/) · [코드](assignment2/sketch.js)

페트리 접시 안을 스포이드로 클릭하면 랜덤한 모습의 미생물이 생성되는 모습을 표현했다.
미묘하게 고양이와 닮은 이 미생물은 원들로 만든 몸, 여러 개의 눈과 다리로 구성했다. 클릭할 때마다 각 요소가 달라져 매번 새로운 미생물이 나타난다.

<img src="images/hw2-sketch.png" alt="미생물 페트리 접시 스크린샷" width="480">

### 기획 의도

페트리 접시에 스포이드로 물질을 떨어뜨려 미생물을 배양하는 실험 과정을 배경으로 삼았다.
페트리 접시 위에서 자라는 미생물은 어떤 형태가 될지 예상할 수 없다는 점에서, 마우스 커서를 스포이드로 바꾸고 이를 이용해 세포처럼 생긴 캐릭터를 랜덤하게 생성하는 설정으로 적절하다고 생각했다. 고양이 귀와 꼬리는 공통 요소로 활용했다. 고양이는 귀엽기 때문이다.

### 조작 방법

- 페트리 접시 안을 흰색 스포이드(마우스 커서)로 클릭하면 클릭한 위치에 랜덤 미생물이 생성된다.
- `Esc` 키를 누르면 생성된 미생물이 지워지고 페트리 접시만 남는다.

### 랜덤 요소와 변수

- `size: random(38, 58)`: 미생물의 크기
- `angle: random(TWO_PI)`: 미생물의 회전 방향
- `bodyColor: color(random(...))`: 몸 색상
- `eyeCount: int(random(1, 5))`: 눈 개수(1~4개)
- `legCount: int(random(0, 7))`: 다리 개수(0~6개)
- `tailLength`, `tailCurl`: 꼬리 길이와 휘는 정도
- `partCount: int(random(3, 5))`: 몸을 이루는 원의 개수

### 구현 방법

`mousePressed()`에서 클릭 위치인 `mouseX`, `mouseY`를 미생물의 생성 위치로 저장했다. 이때 `random()`으로 미생물의 크기, 회전 각도, 몸 색상, 눈과 다리의 개수, 꼬리의 길이와 휘는 정도를 정했다.
`drawMicrobe()`에서는 `translate()`와 `rotate()`를 사용해 몸, 귀, 꼬리, 다리가 함께 회전하도록 했다. 몸체는 `for` 반복문 안에서 위치와 크기가 랜덤한 타원 3~4개를 겹쳐 그렸고, 눈도 반복문과 `random()`으로 몸 안의 서로 다른 위치에 생성했다.

---

## Assignment 3. Button — 동족 납치 UFO

[스케치 실행하기](https://skykwon740.github.io/iict-archive/assignment3/) · [코드](assignment3/sketch.js)

고양이가 타고 있는 UFO에 마우스를 올리면 빛기둥과 빛에 비친 고양이가 나타나고, UFO를 클릭하면 고양이가 빨려 올라간 뒤 UFO가 화면 밖으로 이동한다.

| Normal | Mouseover | Click |
|---|---|---|
| ![Normal](images/hw3-normal.png) | ![Mouseover](images/hw3-mouseover.png) | ![Click](images/hw3-click.png) |

- **Normal**: 파란 배경에 고양이가 타고 있는 UFO가 보인다.
- **Mouseover**: UFO에 마우스를 올리면 빛기둥과 고양이 몸, 아래쪽의 고양이가 나타난다.
- **Click**: 빛기둥 색이 바뀌고 UFO의 라이트가 깜빡인다. 고양이는 위로 올라가며 점점 작아지고, 사라진 뒤 UFO가 캔버스 밖으로 이동한다.
- **Reset**: `ESC`를 누르면 처음 상태로 돌아간다.

<img src="images/hw3-leave.png" alt="UFO가 화면 밖으로 이동하는 장면" width="240">

### 기획 의도

UFO를 하나의 버튼으로 설정해, 마우스를 올리면 빛기둥이 켜지고 보이지 않던 고양이가 드러나도록 했다. 클릭하면 고양이가 UFO 안으로 빨려 올라가고 UFO가 화면 밖으로 사라진다.
호버는 UFO가 고양이를 발견한 순간, 클릭은 납치가 시작되는 순간을 표현한다. 버튼의 normal·mouseover·click 상태가 하나의 짧은 이야기로 이어지도록 기획했다.

### 구현

- `if` 문으로 호버와 클릭 상태에 따라 다른 그림을 표시

  ```js
  if (catProgress < 1 && (isHoveringUfo() || ufoClicked)) {
    drawCatBody();
    drawLightBeam();
  }
  ```

- `mousePressed()`에서 UFO 클릭 여부를 확인하고 애니메이션을 시작

  ```js
  function mousePressed() {
    if (isHoveringUfo()) {
      ufoClicked = true;
    }
  }
  ```

---

## Assignment 5. Visualization — 밈 줍는 시간

[스케치 실행하기](https://skykwon740.github.io/iict-archive/assignment5/) · [코드](assignment5/sketch.js)

3년 동안 휴대폰 앨범에 모아 둔 고양이 밈 581장을 언제 저장했는지 시각화했다. 밈 한 장을 손으로 그린 듯한 네모 하나로 나타내고, 연도·요일·시간 탭을 누르면 같은 네모들이 세 가지 그래프로 재배치된다.

- **연도**: 2023~2026년 연도별로 모은 밈 수에 따라 네모를 쌓은 막대그래프. 막대 위에는 장 수와 비율, 아래에는 그 해의 대표 밈을 넣었다.
- **요일**: 월요일부터 일요일까지 요일별 막대그래프. 월요일이 137장(24%)으로 가장 많다.
- **시간**: 24시간 시계로 각 시간대에 저장한 밈이 바깥쪽으로 쌓이고, 끝에 장 수를 적었다.
- **Mouseover**: 각 칸에 마우스를 올리면 네모가 파랗게 채워지고, 그 밈의 썸네일과 저장한 날짜·요일·시각이 나타난다.

| 연도 | 요일 |
|---|---|
| ![연도별](images/hw5-year.png) | ![요일별](images/hw5-weekday.png) |

| 시간 | Mouseover |
|---|---|
| ![시간대별](images/hw5-hour.png) | ![마우스오버](images/hw5-mouseover.png) |

### 기획 의도

나의 사진 앨범을 넘기다 보면 유난히 고양이 밈이 많다. 적절한 대화 타이밍에 사용하기 위해 웃긴 밈을 보면 습관처럼 저장하기 때문이다. 이 저장 기록에는 내가 언제 밈을 찾는지에 대한 정보가 남아 있다고 생각했다.
그래서 어떤 밈을 언제 주웠는지에 집중해 연도, 요일, 하루 중 시간의 세 관점으로 볼 수 있게 했다. 길에서 하나씩 줍듯 모은 밈이라는 뜻으로 제목을 '밈 줍는 시간'이라 지었고, 밈의 가볍고 장난스러운 분위기에 맞춰 손으로 그린 듯한 네모와 손글씨 폰트(배민 꾸불림체)를 사용했다.

### 데이터

- **출처**: 내 사진 앨범에 따로 모아 둔 밈들. 대부분 고양이 밈이고, 일부 다른 동물이나 캐릭터 밈이 섞여 있다. 밈의 특성상 원본 출처는 불분명하다.
- **개수와 기간**: 전체 581장으로, 2023년 2월 2일부터 2026년 9월 8일까지 저장한 밈이다.
- **추출 방법**: 파이썬 스크립트로 각 사진 파일의 생성 일시를 읽어, 한국 시간 기준 연도·월·요일·시를 계산했다. 사진은 저장한 순서대로 `cat_001.jpg` 형식으로 이름을 바꾸고 200px 썸네일로 줄였다.
- **파일 형식**: `data/cats.csv`. 시각화에는 `file`, `date`, `year`, `weekday`(0 = 월요일), `hour` 열을 사용했다.
- **한계**: 날짜는 사진 파일이 만들어진 시각이라, 웹에서 저장한 밈은 저장한 순간이지만 일부는 원본 이미지가 만들어진 시각일 수 있다.

### 표현 방법

- **밈 한 장 = 네모 하나**: 막대를 하나의 사각형으로 그리지 않고 네모를 한 장씩 쌓아, 하나씩 모았다는 느낌이 들도록 했다.
- **원형 시계**: 23시 다음에 0시가 이어지도록 하루를 원으로 표현했다. 저녁부터 새벽까지가 끊기지 않고 한 덩어리로 보인다.
- **숫자와 대표 밈**: 막대 위에 장 수와 비율(%)을 작게 적어 정확한 값을 읽을 수 있게 했고, 막대 밑에는 그 연도·요일에서 직접 고른 대표 밈을 넣었다.
- **장식 최소화**: 색은 검정과 강조용 파랑(`rgb(0, 0, 255)`) 두 가지만 쓰고, 배경 장식이나 격자처럼 데이터와 상관없는 요소는 넣지 않았다.

### 조작 방법

왼쪽 위의 연도·요일·시간 탭을 클릭하거나 키보드 `1`, `2`, `3`을 누르면 네모들이 해당 그래프 자리로 이동한다. 네모에 마우스를 올리면 그 밈의 이미지와 저장 날짜를 볼 수 있다.

### 구현

- `preload()`에서 CSV 데이터와 폰트를 불러옴

  ```js
  table = loadTable('data/cats.csv', 'csv', 'header');
  font = loadFont('fonts/BMKkubulim.otf');
  ```

- `setup()`에서 행마다 밈 객체를 만들고, 같은 연도·요일·시간 안에서 몇 번째 밈인지 세어 네모를 쌓을 위치로 사용
- `getTarget()`에서 mode에 따라 목표 위치를 계산하고 `map()`으로 연도·요일 순서를 x좌표로, 시각을 각도로 바꿈

  ```js
  let angle = map(m.hour + 0.5, 0, 24, 0, TWO_PI) - HALF_PI;
  ```

- `draw()`에서 `lerp()`로 현재 위치를 목표 위치 쪽으로 조금씩 옮겨, 탭을 바꿀 때 네모가 이동하는 애니메이션을 만듦

  ```js
  m.x = lerp(m.x, target.x, 0.1);
  m.y = lerp(m.y, target.y, 0.1);
  ```

- `mousePressed()`에서 탭 글자를 클릭했는지 확인해 mode를 바꿈

### 알게 된 점

- 2024년에 248장(43%)으로 가장 많이 저장했고, 2025년부터 크게 줄었다.
- 월요일에 저장한 밈이 137장(24%)으로, 다른 요일(60~88장)보다 확연히 많다.
- 저녁 6시부터 새벽 2시 전까지 8시간 동안 저장한 밈이 327장(56%)으로 절반이 넘는다. 하루가 끝나고 쉬는 시간에 밈을 가장 많이 줍는다.
