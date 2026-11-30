// 펫 픽셀아트 격자. 글자 하나 = 한 칸. A 몸통 · B 그림자 · D 알 무늬 · K 눈/입 · C 왕관, 그 외 투명
// 피그마 이미지로 바꿀 때는 PetSprite만 고치면 된다.

export const SHAPES = {
  // 부화 전 알 (O-02 · O-05)
  shell: [
    '....AAAA....',
    '...AAAAAA...',
    '..AAAAAAAA..',
    '..ADDAAAAA..',
    '.AADAAAAAAA.',
    '.AAAAAAADAA.',
    '.AAAAAAAAAA.',
    '.BBBBBBBBBB.',
    '..BBBBBBBB..',
    '...BBBBBB...',
  ],
  // Lv.1~2 막 깨어난 꼬마
  egg: [
    '............',
    '............',
    '....AAAA....',
    '...AAAAAA...',
    '..AAAAAAAA..',
    '..AKAAAAKA..',
    '..AAAAAAAA..',
    '..AAAKKAAA..',
    '...BBBBBB...',
    '............',
  ],
  // Lv.3~5 아기
  baby: [
    '............',
    '....AAAA....',
    '..AAAAAAAA..',
    '.AAAAAAAAAA.',
    '.AAKKAAKKAA.',
    'AAAKKAAKKAAA',
    'AAAAAAAAAAAA',
    'AAAAAKKAAAAA',
    '.AAAAAAAAAA.',
    '..BB....BB..',
  ],
  // Lv.6~9 성장기
  growth: [
    '............',
    '..A......A..',
    '...A....A...',
    '..AAAAAAAA..',
    '.AAKAAAAKAA.',
    'AAAAAAAAAAAA',
    'A.AAAAAAAA.A',
    'A.A......A.A',
    '...BB..BB...',
    '............',
  ],
  // Lv.10 최종 진화
  legend: [
    '..C..CC..C..',
    '..CCCCCCCC..',
    '..AAAAAAAA..',
    '.AAKAAAAKAA.',
    'AAAAAAAAAAAA',
    'AAAAKKKKAAAA',
    'A.AAAAAAAA.A',
    'A.A......A.A',
    '...BB..BB...',
    '............',
  ],
}

// 종류별 성장기 · 최종 진화 모양 (없으면 SHAPES 공통 모양 = C)
export const TYPE_SHAPES = {
  // 머리에 + 두 개 · 가슴에 ++
  cpp: {
    growth: [
      '..A......A..',
      '.AAA....AAA.',
      '..A......A..',
      '..AAAAAAAA..',
      '.AAKKAAKKAA.',
      'AAAKKAAKKAAA',
      'AAAAAAAAAAAA',
      '.AAAKKKKAAA.',
      '..AAAAAAAA..',
      '..BB....BB..',
    ],
    legend: [
      '..C..CC..C..',
      '..CCCCCCCC..',
      '.AAAAAAAAAA.',
      'AAKKAAAAKKAA',
      'AAKKAAAAKKAA',
      'AAAAAAAAAAAA',
      'AADAAAAADAAA',
      'ADDDAAADDDAA',
      'AADAAAAADAAA',
      '.BB......BB.',
    ],
  },
  // 김 나는 머그잔
  java: {
    growth: [
      '...D..D.....',
      '..D..D......',
      '...D..D.....',
      '.BBBBBBBB...',
      '.AAAAAAAAAA.',
      '.AKAAAAKA.A.',
      '.AAAAAAAA.A.',
      '.AAAKKAAAAA.',
      '..AAAAAA....',
      '..BB..BB....',
    ],
    legend: [
      '..C.CC.C....',
      '..CCCCCC....',
      '.AAAAAAAAAA.',
      '.AKKAAKKA.A.',
      '.AKKAAKKA.A.',
      '.AAAAAAAA.A.',
      '.AAKKKKAAAA.',
      '.AAAAAAAA...',
      'BBBBBBBBBBBB',
      '.B........B.',
    ],
  },
  // S자로 꿈틀대는 뱀
  python: {
    growth: [
      '............',
      '.......AAA..',
      '......AKAKA.',
      '.......AAA..',
      '...AAAAAAA..',
      '..AADA......',
      '..AAAAAAAA..',
      '.......DAA..',
      '..AAAAAAAA..',
      '..BBB.......',
    ],
    legend: [
      '......C.C.C.',
      '......CCCCC.',
      '......AKAKA.',
      '......AAAAA.',
      '..AAAAAAAAA.',
      '.AADAADA....',
      '.AAAAAAAAAA.',
      '.......ADAA.',
      '.AAAAAAAAAA.',
      '.BBBBBBBBB..',
    ],
  },
  // < > 괄호 · HTML5 방패
  html: {
    growth: [
      '............',
      '....AAAA....',
      '...AAAAAA...',
      '.D.AKAAKA.D.',
      'D..AKAAKA..D',
      '.D.AAAAAA.D.',
      '...AAKKAA...',
      '...AAAAAA...',
      '...AAAAAA...',
      '...BB..BB...',
    ],
    legend: [
      '..C..CC..C..',
      '..CCCCCCCC..',
      'AAAAAABBBBBB',
      'AAKKAABBKKBB',
      'AAKKAABBKKBB',
      'AAAAAABBBBBB',
      '.AAAKKKKBBB.',
      '.AAAAABBBBB.',
      '..AAAABBBB..',
      '....AABB....',
    ],
  },
}

// 종류별 색 (A 몸통, B 그림자, D 알 무늬)
export const TYPE_COLORS = {
  c: { A: '#39ff72', B: '#26c959', D: '#b6ffc9' },
  cpp: { A: '#b07bff', B: '#8656d6', D: '#e2ccff' },
  java: { A: '#ff9a3b', B: '#d9741c', D: '#ffd6ad' },
  python: { A: '#4d9bff', B: '#2f74d1', D: '#bcd8ff' },
  html: { A: '#ff6b8a', B: '#d94a69', D: '#ffc4d1' },
}
export const EYE = '#0b0f0d'
export const CROWN = '#ffd23b'

// 종류별 이름 · 팁 (O-02 카드 · 도감 · 펫 카드)
// tip  : 대표 팁 한 줄 (O-02 알 고르기 카드 · 도감)
// tips : HOME 펫 카드 말풍선 팁 목록 (30분마다 랜덤, 말풍선 누르면 다음 팁)
export const TYPE_INFO = {
  c: {
    label: 'C',
    tip: '포인터는 주소를 담는 변수예요.',
    tips: [
      '포인터는 주소를 담는 변수예요.',
      "문자열 끝에는 '\\0'(널 문자)가 들어가요.",
      '배열 이름은 첫 번째 원소의 주소처럼 쓰여요.',
      'malloc으로 잡은 메모리는 free로 꼭 돌려주세요.',
      'scanf로 숫자를 받을 땐 변수 앞에 &를 붙여요.',
      '정수끼리 나누면 소수점은 버려져요. 5 / 2 는 2!',
    ],
  },
  cpp: {
    label: 'C++',
    tip: '클래스는 데이터와 함수를 한데 묶어요.',
    tips: [
      '클래스는 데이터와 함수를 한데 묶어요.',
      'vector는 크기가 자동으로 늘어나는 배열이에요.',
      '참조(&)로 넘기면 복사 없이 원본을 쓸 수 있어요.',
      '입출력이 느리면 ios::sync_with_stdio(false); 를 써 보세요.',
      'auto를 쓰면 타입을 컴파일러가 정해줘요.',
      'sort(v.begin(), v.end()) 한 줄로 정렬 끝!',
    ],
  },
  java: {
    label: 'JAVA',
    tip: '객체는 new로 만들어요.',
    tips: [
      '객체는 new로 만들어요.',
      '문자열 비교는 == 말고 equals()를 써요.',
      '문자열을 많이 이어 붙일 땐 StringBuilder가 빨라요.',
      '배열 길이는 length, 문자열 길이는 length()예요.',
      'int 범위를 넘을 것 같으면 long을 써요.',
      '입력이 많으면 Scanner보다 BufferedReader가 빨라요.',
    ],
  },
  python: {
    label: 'PYTHON',
    tip: '파이썬은 들여쓰기로 블록을 나눠요.',
    tips: [
      '파이썬은 들여쓰기로 블록을 나눠요.',
      '리스트 컴프리헨션: [x * 2 for x in nums]',
      '입력이 많으면 sys.stdin.readline이 빨라요.',
      's[::-1] 한 줄로 문자열을 뒤집을 수 있어요.',
      'f"{name}님 안녕" 처럼 f-string으로 값을 넣어요.',
      'dict.get(key, 기본값)으로 KeyError를 피할 수 있어요.',
    ],
  },
  html: {
    label: 'HTML',
    tip: '여는 태그가 있으면 닫는 태그도!',
    tips: [
      '여는 태그가 있으면 닫는 태그도!',
      'header, main, footer 같은 시맨틱 태그로 구조를 잡아요.',
      'img 태그에는 alt를 꼭 넣어 주세요.',
      '한 페이지에 h1은 보통 하나만 써요.',
      'label의 for와 input의 id를 맞추면 글자를 눌러도 선택돼요.',
      'display: flex 하나면 가로 정렬이 쉬워져요.',
    ],
  },
}
