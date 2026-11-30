# 🌱 커밋고치 (CommitGotchi)

> GitHub 커밋과 To-do로 키우는 개발자용 다마고치

코딩 공부를 꾸준히 하기 어렵다는 고민에서 시작했어요.
커밋하거나 할 일을 끝낼 때마다 **내 펫이 경험치(EXP)를 받아 성장**하고, 쉬면 펫이 배고파져요.
처음 고른 언어(C · C++ · Java · Python · HTML)에 따라 펫 모습, 공부 팁, 퀴즈 문제가 달라져요.

---

## 실행 방법

[Node.js](https://nodejs.org/) LTS 버전이 필요해요.

```bash
git clone <저장소 주소>
cd commit-gotchi
npm install
npm start
```

브라우저에서 **http://localhost:3000** 이 열려요.
처음 들어가면 온보딩(GitHub 아이디 연결 → 알 고르기 → 이름 짓기 → 첫 To-do → 부화)부터 시작해요.

> 서버 없이 동작해요. 모든 데이터는 브라우저 `localStorage`(`commitgotchi_*`)에 저장되고,
> **설정 → 데이터 초기화**로 처음 상태로 돌아갈 수 있어요.

### 테스트

EXP 계산, 날짜, GitHub 데이터 변환 같은 순수 함수는 Node 내장 테스트 러너로 확인해요.

```bash
node --test tests/github/*.mjs tests/pet/*.mjs
```

---

## 주요 기능

| 화면 | 기능 |
|---|---|
| **HOME** | GitHub 커밋 캘린더 · 연속 활동일(스트릭), 날짜에 마우스를 올리면 그날 커밋 · To-do · EXP |
| | 캘린더에서 날짜를 누르면 그날의 To-do 보기 (지난 날은 기록만 보기) |
| | To-do 추가 · 수정 · 삭제 · 완료, 미래 날짜로 미리 등록 · D-day |
| | 펫 카드 (레벨 · EXP · HP · 기분, 언어별 팁 말풍선, FEED) |
| | 펫 카드 옆 책갈피 탭: **정보**(통계) · **진화**(성장 기록) 팝업 |
| | 최종 진화(Lv.10)를 하면 "새 펫 키우기 / 계속 키우기" 선택 팝업 |
| **ACHIEVEMENTS** | 업적 9종과 진행도, 일부 업적은 아직 없는 언어의 알을 랜덤으로 보상 |
| **QUIZ** | 내 펫 언어의 코드 추적 퀴즈 (쉬움 · 보통 · 어려움), 하루 3문제, 다 풀면 내 답 · 정답 · 해설 다시 보기 |
| **RANKING** | 주간 · 월간 순위, 내 EXP를 예시 사용자 사이에 넣어 순위대로 정렬 |
| **설정** | GitHub 계정, 펫 이름, 소리, 데이터 초기화 · 상단 SUBSCRIBE 구독 안내 |

### 성장 규칙

| 활동 | EXP |
|---|---|
| 오늘 GitHub 커밋 (하루 1번) | +20 |
| To-do 하나 완료 | +10 |
| 오늘 To-do 전부 완료 보너스 | +10 |
| 퀴즈 정답 (쉬움 · 보통 · 어려움) | +2 · +5 · +10 |

- 100 EXP마다 레벨업, **Lv.3 아기 · Lv.6 성장기 · Lv.10 최종 진화**로 진화해요.
- 완료한 To-do는 되돌리거나 지울 수 없어요 (EXP 중복 방지).
- 활동하지 않은 날이 이어지면 펫의 HP와 기분이 떨어져요.

---

## 기술 스택

- React 19 · Create React App · CSS Modules · 디자인 토큰(`tokens.css`)
- react-icons · Web Audio 8비트 사운드
- GitHub REST API (로그인 없이 시간당 60회 제한 → 10분 캐시)
- localStorage (펫 · To-do · 업적 · 퀴즈 · 캐시)

## 폴더 구조

```
src/
├── App.js                탭 전환 · 온보딩 분기
├── pages/                Home · Achievements · Quiz · Ranking · Settings · Onboarding
├── shared/
│   ├── components/       Header · Button · Input · SoundToggle · tokens.css
│   └── lib/              storage.js (저장) · date.js (날짜) · sound.js
└── features/             기능별 폴더, 다른 폴더에서는 각 index.js로만 가져와요
    ├── github/           GitHub API · 커밋 캘린더 · 통계 · 캐시
    ├── pet/              EXP · 레벨 · 진화 · 온보딩 · 펫 카드 · 펫 탭
    ├── todo/             To-do · 활동 기록 · 데이터 초기화
    ├── achievement/      업적 · 알 보상 · D-day · 최종 진화 팝업
    ├── quiz/             언어별 퀴즈 · 난이도
    └── subscribe/        구독 안내 창
tests/                    순수 함수 단위 테스트 (node --test)
```

## 앞으로 할 것

- 서버를 붙여 실제 사용자끼리 랭킹 비교
- 최종 진화 후 모은 알로 새 펫 키우기 (지난 펫 기록은 보관)
- 퀴즈 코드를 직접 실행해서 출력으로 채점
- 커밋 알림

## 팀

| 이름 | 담당 |
|---|---|
| 정원준 | 랭킹 · 설정 · 레이아웃 · 공통 컴포넌트 |
| 한주성 | GitHub API · 커밋 캘린더 · 통계 |
| 문세연 | 펫 성장 · 부화 · 진화 · 사운드 |
| 이윤경 | To-do · 업적 · D-day · 퀴즈 · 구독 |
