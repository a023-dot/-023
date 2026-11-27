export type TrackId = 'math1' | 'math2' | 'geometry';

export interface LearningStage {
  id: string;
  label: string;
  heading: string;
  body: string;
  formula?: string;
  tip: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MathUnit {
  id: string;
  track: TrackId;
  trackLabel: string;
  unitNumber: string;
  gradeHint: string;
  title: string;
  subtitle: string;
  intuition: string;
  engineeringAnalogy: string;
  keyFormulas: Array<{label: string; math: string}>;
  stages: LearningStage[];
  quizzes: QuizQuestion[];
}

export const TRACK_INFO: Record<
  TrackId,
  {title: string; subtitle: string; description: string}
> = {
  math1: {
    title: '수학 I',
    subtitle: '2026 고2 핵심 대수·함수',
    description:
      '지수·로그함수, 삼각함수, 수열까지 고2에서 처음 만나는 비선형 함수와 규칙의 언어를 다룹니다.',
  },
  math2: {
    title: '수학 II',
    subtitle: '2026 고2~고3 미적분의 뼈대',
    description:
      '함수의 극한과 연속, 미분계수, 정적분을 통해 "순간적인 변화"와 "누적된 양"을 연결합니다.',
  },
  geometry: {
    title: '기하 정복',
    subtitle: '도형이 막막할 때 보는 직관 노트',
    description:
      '사인·코사인법칙부터 이차곡선, 평면벡터까지 공식 암기 대신 눈으로 보며 도형 감각을 깨웁니다.',
  },
};

export const MATH_UNITS: MathUnit[] = [
  {
    id: 'exp-log',
    track: 'math1',
    trackLabel: '수학 I',
    unitNumber: '01',
    gradeHint: '고2 1학기 핵심',
    title: '지수함수와 로그함수',
    subtitle: '거듭제곱의 속도와 그 반대 방향의 자(Ruler)',
    intuition:
      '지수가 "몇 배씩 불어나는가"를 보여준다면, 로그는 "이 숫자를 만들려면 밑을 몇 번 곱해야 하나"를 거꾸로 재는 자예요.',
    engineeringAnalogy:
      '공대에서는 소리의 크기(데시벨)나 데이터 탐색 횟수($\\log_2 N$)처럼 너무 커지는 숫자를 다룰 때 로그를 써서 눈금을 압축합니다.',
    keyFormulas: [
      {label: '지수·로그 변환', math: 'a^x = N \\iff x = \\log_a N \\quad (a>0, a\\neq 1, N>0)'},
      {label: '역함수 대칭', math: 'y = a^x \\text{ 와 } y = \\log_a x \\text{ 는 } y = x \\text{ 에 대칭}'},
      {label: '밑 변환 공식', math: '\\log_a b = \\frac{\\log_c b}{\\log_c a}'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '밑 $a$가 $1$보다 크면 폭발하고, $0$과 $1$ 사이면 0으로 수렴합니다',
        body: '그래프에서 밑 $a$ 슬라이더를 $1$보다 크게 움직여 보세요. $x$가 $1$씩 커질 때마다 함숫값이 $a$배씩 곱해지기 때문에 오른쪽으로 갈수록 가파르게 치솟습니다. 반대로 $0 < a < 1$이면 $0.5$씩 곱해지는 셈이라 $x$가 커질수록 $0$에 한없이 가까워져요.',
        formula: 'y = a^x \\quad (\\text{항상 } (0, 1) \\text{ 을 지나고 } y > 0)',
        tip: '어떤 수든 $0$제곱은 $1$이므로, 지수함수는 밑이 무엇이든 항상 $(0, 1)$을 지납니다.',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '로그함수는 지수함수를 $y=x$ 직선에 거울처럼 반사한 그래프',
        body: '입력 $x$와 출력 $y$의 역할을 서로 맞바꾼 것이 역함수입니다. 지수함수가 $(x_0, a^{x_0})$을 지난다면, 로그함수 $y = \\log_a x$는 정확히 좌표가 뒤집힌 $(a^{x_0}, x_0)$을 지나죠. 그래서 그래프 위의 점 $(0, 1)$도 $(1, 0)$으로 건너갑니다.',
        formula: '(x_0,\\, a^{x_0}) \\xrightarrow{y=x\\text{ 대칭}} (a^{x_0},\\, x_0)',
        tip: '점근선도 같이 대칭됩니다! 지수함수의 점근선 $y=0$($x$축)이 로그함수에서는 $x=0$($y$축)이 됩니다.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '진수 조건($>0$)과 밑 $a$의 범위를 먼저 체크하세요',
        body: '방정식이나 부등식을 풀 때 $\\log_a f(x)$가 보이면 식을 변형하기 전에 무조건 진수 $f(x) > 0$부터 적고 시작해야 합니다. 또한 밑이 $0 < a < 1$일 때는 로그를 떼어낼 때 부등호 방향이 반대로 뒤집힌다는 점을 놓치기 쉽습니다.',
        formula: '\\log_a A > \\log_a B \\implies \\begin{cases} A > B & (a > 1) \\\\ 0 < A < B & (0 < a < 1) \\end{cases}',
        tip: '고2 내신에서 오답률 1위가 바로 "진수 조건 빼먹기"와 "밑이 $1/2$일 때 부등호 안 뒤집기"입니다.',
      },
    ],
    quizzes: [
      {
        id: 'exp-log-q1',
        question: '함수 $y = \\log_{0.5}(x - 2)$에 대한 설명으로 옳은 것은?',
        options: [
          '$x$가 커질수록 함숫값 $y$도 커진다.',
          '그래프의 점근선은 직선 $x = 2$이다.',
          '반드시 점 $(2, 0)$을 지난다.',
          '정의역은 $x > 0$인 모든 실수이다.',
        ],
        correctIndex: 1,
        explanation:
          '진수 조건 $x - 2 > 0$에서 정의역은 $x > 2$이고 점근선은 $x = 2$입니다. 밑이 $0.5$로 $1$보다 작으므로 감소함수이며, 진수가 $1$이 되는 $x=3$일 때 $(3, 0)$을 지납니다.',
      },
      {
        id: 'exp-log-q2',
        question: '부등식 $\\log_{\\frac{1}{3}}(x - 1) \\ge -1$을 만족하는 정수 $x$의 개수는?',
        options: ['1개', '2개', '3개', '4개'],
        correctIndex: 2,
        explanation:
          '진수 조건 $x - 1 > 0 \\implies x > 1$입니다. 밑이 $\\frac{1}{3}$이므로 부등호를 뒤집으면 $x - 1 \\le (\\frac{1}{3})^{-1} = 3$, 즉 $x \\le 4$입니다. 따라서 $1 < x \\le 4$인 정수는 $2, 3, 4$로 총 3개입니다.',
      },
    ],
  },
  {
    id: 'trig-graph',
    track: 'math1',
    trackLabel: '수학 I',
    unitNumber: '02',
    gradeHint: '고2 1학기 핵심',
    title: '삼각함수의 그래프와 호도법',
    subtitle: '단위원 위 회전 운동의 세로·가로 그림자',
    intuition:
      '사인($\\sin$)은 원 위를 도는 점의 "높이"고, 코사인($\\cos$)은 "가로 위치"입니다. 삼각함수 그래프는 그 높이를 시간에 따라 펼쳐 그린 그림이에요.',
    engineeringAnalogy:
      '전기 교류 신호, 스피커의 음파, 로봇 관절의 회전 각도를 계산할 때 원운동을 시간에 따른 파동으로 바꾸는 핵심 도구입니다.',
    keyFormulas: [
      {label: '호도법 변환', math: '180^\\circ = \\pi\\text{ rad}, \\quad l = r\\theta, \\quad S = \\frac{1}{2}r^2\\theta'},
      {label: '사인·코사인 항등식', math: '\\sin^2\\theta + \\cos^2\\theta = 1, \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}'},
      {label: '주기·진폭 변환', math: 'y = A\\sin(Bx) \\implies \\text{최대 } |A|,\\; \\text{주기 } \\frac{2\\pi}{|B|}'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '단위원 위의 점을 돌리면 사인 파동이 저절로 그려집니다',
        body: '왼쪽 반지름이 $1$인 원 위에서 각도 $\\theta$를 돌려보세요. 점 $P$의 $y$좌표(세로 높이)가 그대로 오른쪽 파란 점의 높이가 됩니다. 각도가 $90^\\circ(\\frac{\\pi}{2})$일 때 높이가 가장 높은 $1$이 되고, $180^\\circ(\\pi)$에서 다시 $0$으로 내려옵니다.',
        formula: 'P(\\cos\\theta,\\, \\sin\\theta) \\quad (\\text{반지름 } r=1\\text{인 단위원}) ',
        tip: '특수각 $30^\\circ(\\frac{\\pi}{6}),\\; 45^\\circ(\\frac{\\pi}{4}),\\; 60^\\circ(\\frac{\\pi}{3})$ 버튼을 눌러 높이 변화를 확인해 보세요.',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '진폭 $A$는 위아래로 늘리고, 계수 $B$는 속도를 조절합니다',
        body: '$y = A\\sin(Bx)$에서 $A$는 파도의 높이(진폭)를 결정합니다. $B$는 각도가 얼마나 빠르게 도는지를 뜻해요. $B=2$이면 회전 속도가 $2$배 빨라지므로 한 바퀴 도는 데 걸리는 시간(주기)은 반으로 줄어 $\\frac{2\\pi}{2} = \\pi$가 됩니다.',
        formula: '\\text{주기 } T = \\frac{2\\pi}{|B|}, \\quad -|A| \\le A\\sin(Bx) \\le |A|',
        tip: '$B$가 커질수록 주기가 짧아져서 그래프가 촘촘해진다는 점! 거꾸로 반비례 관계입니다.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '각 변환 공식은 외우지 말고 "부호 + 90도 기준"으로 판단하세요',
        body: '$\\sin(\\frac{\\pi}{2} + \\theta)$ 같은 식을 10개씩 외울 필요 없습니다. 기준 각이 $\\frac{n\\pi}{2}$에서 $n$이 홀수면 $\\sin \\leftrightarrow \\cos$로 바꾸고, 짝수면 그대로 둡니다. 그다음 원래 각이 어느 사분면에 있는지 보고 부호(얼싸안코: 1사분면 모두 $+$, 2사분면 $\\sin$만 $+$, 3사분면 $\\tan$만 $+$, 4사분면 $\\cos$만 $+$)만 붙이면 끝입니다.',
        formula: '\\sin\\!\\left(\\frac{\\pi}{2} + \\theta\\right) = +\\cos\\theta \\quad (\\text{2사분면 } \\sin\\text{은 양수})',
        tip: '항상 $\\theta$를 예각으로 취급해서 사분면 부호를 먼저 체크하면 절대 헷갈리지 않습니다.',
      },
    ],
    quizzes: [
      {
        id: 'trig-q1',
        question: '함수 $y = 3\\sin(2x) - 1$의 최댓값과 주기를 바르게 짝지은 것은?',
        options: [
          '최댓값 $3$, 주기 $2\\pi$',
          '최댓값 $2$, 주기 $\\pi$',
          '최댓값 $2$, 주기 $4\\pi$',
          '최댓값 $4$, 주기 $\\pi$',
        ],
        correctIndex: 1,
        explanation:
          '$\\sin(2x)$의 최댓값은 $1$이므로 $3(1)-1 = 2$가 최댓값입니다. 주기는 $\\frac{2\\pi}{2} = \\pi$입니다.',
      },
      {
        id: 'trig-q2',
        question: '$\\cos(\\pi + \\theta) + \\sin(\\frac{\\pi}{2} - \\theta)$를 간단히 하면?',
        options: ['$-2\\cos\\theta$', '$0$', '$2\\cos\\theta$', '$2\\sin\\theta$'],
        correctIndex: 1,
        explanation:
          '$\\pi + \\theta$는 3사분면이므로 $\\cos(\\pi + \\theta) = -\\cos\\theta$입니다. $\\frac{\\pi}{2} - \\theta$는 1사분면이고 $\\frac{\\pi}{2}$가 홀수 배이므로 $\\sin(\\frac{\\pi}{2} - \\theta) = \\cos\\theta$입니다. 둘을 더하면 $0$입니다.',
      },
    ],
  },
  {
    id: 'sequences',
    track: 'math1',
    trackLabel: '수학 I',
    unitNumber: '03',
    gradeHint: '고2 1학기 핵심',
    title: '등차수열과 등비수열의 합',
    subtitle: '일정한 차이의 계단과 일정한 비율의 확장',
    intuition:
      '등차수열의 합은 "계단을 뒤집어 붙여서 직사각형 넓이 구하기"이고, 등비수열의 합은 "공비 $r$을 곱해서 엇갈려 지우기"예요.',
    engineeringAnalogy:
      '매달 일정 금액을 저축하면 등차적 누적, 매달 이자가 원금에 붙는 복리나 바이러스 확산은 등비수열로 계산합니다.',
    keyFormulas: [
      {label: '등차수열 일반항과 합', math: 'a_n = a_1 + (n-1)d, \\quad S_n = \\frac{n(a_1 + a_n)}{2}'},
      {label: '등비수열 일반항과 합', math: 'a_n = a_1 r^{n-1}, \\quad S_n = \\frac{a_1(r^n - 1)}{r - 1}\\;(r\\neq 1)'},
      {label: '합 $S_n$과 일반항 $a_n$', math: 'a_1 = S_1, \\quad a_n = S_n - S_{n-1}\\;(n \\ge 2)'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '등차수열 합 공식은 왜 $(첫항 + 끝항) \\times 항수 \\div 2$ 일까?',
        body: '블록 시뮬레이션에서 등차수열을 선택해 보세요. $a_1$부터 $a_n$까지 계단처럼 쌓인 블록을 똑같이 하나 복사해서 거꾸로 뒤집어 위에 얹으면, 모든 세로줄의 높이가 $(a_1 + a_n)$으로 똑같은 거대한 직사각형이 됩니다! 직사각형 넓이를 구한 뒤 반($\\div 2$)으로 나누면 끝이죠.',
        formula: 'S_n = \\frac{\\text{가로}(n) \\times \\text{세로}(a_1 + a_n)}{2}',
        tip: '공차 $d$를 몰라도 "첫째항과 마지막항의 평균 $\\times$ 개수"로 기억하면 훨씬 빠르게 풀립니다.',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '등비수열의 합은 $r S_n - S_n$ 으로 중간 항을 통째로 날립니다',
        body: '등비수열 모드로 바꾸고 공비 $r$을 키워 보세요. 각 항이 이전 항의 $r$배가 되므로, 합 $S_n$ 전체에 $r$을 곱하면 항들이 오른쪽으로 한 칸씩 밀립니다. 위아래를 빼면 가운데 항이 전부 상쇄되고 맨 앞 $a_1$과 맨 뒤 $a_1 r^n$만 남아요.',
        formula: '(r - 1)S_n = a_1 r^n - a_1 \\implies S_n = \\frac{a_1(r^n - 1)}{r - 1}',
        tip: '만약 공비 $r = 1$이면 모든 항이 $a_1$으로 같으므로 그냥 $S_n = n a_1$이 됩니다.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '$S_n - S_{n-1}$ 은 반드시 $n \\ge 2$ 부터만 성립합니다',
        body: '수열의 합 $S_n$이 주어졌을 때 $a_n = S_n - S_{n-1}$을 구했는데, 막상 $n=1$을 대입한 값이 $S_1$과 다를 때가 있습니다. $S_n$에 상수항이 붙어 있는 경우($S_n = n^2 + 2n + 1$ 등)에는 첫째항 $a_1$만 혼자 규칙에서 벗어나므로 꼭 $a_1 = S_1$을 따로 확인하세요.',
        formula: 'a_n = S_n - S_{n-1} \\;\\;(\\text{단, } n \\ge 2), \\quad a_1 = S_1',
        tip: '등차수열의 합 $S_n$은 상수항 없는 $n$에 대한 이차식($An^2 + Bn$) 모양일 때만 첫째항부터 등차수열을 이룹니다.',
      },
    ],
    quizzes: [
      {
        id: 'seq-q1',
        question: '첫째항이 $3$, 공차가 $4$인 등차수열의 첫째항부터 제10항까지의 합 $S_{10}$은?',
        options: ['190', '210', '230', '390'],
        correctIndex: 1,
        explanation:
          '제10항은 $a_{10} = 3 + 9 \\times 4 = 39$입니다. 첫항과 끝항의 합이 $3 + 39 = 42$이므로 $S_{10} = \\frac{10 \\times 42}{2} = 210$입니다.',
      },
      {
        id: 'seq-q2',
        question: '수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합이 $S_n = n^2 + 3n + 1$일 때, $a_1 + a_3$의 값은?',
        options: ['11', '12', '13', '14'],
        correctIndex: 2,
        explanation:
          '$a_1 = S_1 = 1 + 3 + 1 = 5$입니다. $n \\ge 2$일 때 $a_n = S_n - S_{n-1} = 2n + 2$이므로 $a_3 = 2(3) + 2 = 8$입니다. 따라서 $a_1 + a_3 = 5 + 8 = 13$입니다.',
      },
    ],
  },
  {
    id: 'limits',
    track: 'math2',
    trackLabel: '수학 II',
    unitNumber: '04',
    gradeHint: '고2 2학기 핵심',
    title: '함수의 극한과 연속',
    subtitle: '목표 지점에 다다르는 방향(좌·우극한)과 구멍 메우기',
    intuition:
      '극한은 "그 점에 실제로 서 있는 값"이 아니라, "왼쪽과 오른쪽에서 다가가며 바라보는 목적지"입니다. 그 목적지와 실제 발 디딘 곳이 같아야 연속이에요.',
    engineeringAnalogy:
      '회로 스위치나 센서 신호가 끊김 없이 매끄럽게 이어지는지(연속), 아니면 갑자기 점프하거나 0으로 나누는 오류(불연속)가 나는지 판별하는 기준입니다.',
    keyFormulas: [
      {label: '극한의 존재 조건', math: '\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L'},
      {label: '연속의 3박자 조건', math: '\\text{1) } f(a)\\text{ 정의} \\quad \\text{2) } \\lim_{x \\to a} f(x)\\text{ 존재} \\quad \\text{3) } \\lim_{x \\to a} f(x) = f(a)'},
      {label: '0/0 꼴 극한', math: '\\text{분모}\\to 0\\text{ 이고 극한 수렴} \\implies \\text{분자}\\to 0\\text{ (인수분해/유리화)}'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '왼쪽에서 오는 길과 오른쪽에서 오는 길이 같은 곳을 가리켜야 합니다',
        body: '시뮬레이터에서 $x=2$ 주위의 슬라이더를 좌우로 움직여 보세요. "구멍 뚫린 함수" 모드에서는 $x=2$에 구멍이 뚫려 있어도 왼쪽과 오른쪽 화살표가 같은 높이($3$)를 가리키므로 극한값은 존재합니다! 반면 "단차(점프) 함수"에서는 왼쪽은 $2$, 오른쪽은 $4$를 가리키므로 극한값 자체가 존재하지 않아요.',
        formula: '\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) \\quad (\\text{일치해야 극한 존재})',
        tip: '극한값 $\\lim_{x \\to a} f(x)$를 구할 때는 $x=a$에서의 실제 함숫값 $f(a)$는 전혀 상관없습니다.',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '연속은 "극한 목적지 = 실제 함숫값"으로 구멍까지 완벽히 채운 상태',
        body: '구멍 뚫린 그래프에서 빨간 점 $f(2)$의 높이를 구멍 높이($3$)와 똑같이 맞춰 주면 비로소 연필을 떼지 않고 그릴 수 있는 "연속"이 됩니다. 시험에 나오는 연속 판별 문제는 항상 좌극한, 우극한, 함숫값 이 세 개가 모두 같은지만 확인하면 100% 풀립니다.',
        formula: '\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)',
        tip: '곱함수 $f(x)g(x)$가 불연속점을 덮어 연속이 되려면, 연속인 쪽 함수가 불연속 지점에서 $0$이 되어 차이를 지워주면 됩니다!',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '$\\frac{0}{0}$ 꼴 극한에서 분모가 $0$으로 간다고 무조건 발산하는 게 아닙니다',
        body: '$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$처럼 분모가 $0$으로 가더라도 분자도 함께 $0$으로 가면 $(x-2)$ 인수가 약분되어 유한한 극한값 $4$를 가집니다. 반대로 극한값이 유한하게 존재하는데 분모가 $0$으로 간다면, 분자도 반드시 $0$으로 가야 한다는 미정계수 결정 문제로 바로 이어집니다.',
        formula: '\\lim_{x \\to a} \\frac{f(x)}{g(x)} = L \\text{ 이고 } \\lim_{x \\to a} g(x) = 0 \\implies \\lim_{x \\to a} f(x) = 0',
        tip: '다항식 나눗셈이나 근호($\\sqrt{\\;}$)가 들어있으면 각각 인수분해와 켤레식 유리화로 $0$이 되는 인수를 약분하세요.',
      },
    ],
    quizzes: [
      {
        id: 'lim-q1',
        question: '함수 $f(x)$에 대해 $\\lim_{x \\to 1^-} f(x) = 3$, $\\lim_{x \\to 1^+} f(x) = 3$, $f(1) = 5$일 때 옳은 것은?',
        options: [
          '$x=1$에서 극한값이 존재하지 않는다.',
          '$x=1$에서 극한값은 $3$이고 연속이다.',
          '$x=1$에서 극한값은 $3$이지만 불연속이다.',
          '$x=1$에서 극한값은 $5$이다.',
        ],
        correctIndex: 2,
        explanation:
          '좌극한과 우극한이 모두 $3$으로 같으므로 극한값은 $3$으로 존재합니다. 하지만 극한값($3$)과 함숫값($5$)이 다르므로 $x=1$에서 불연속입니다.',
      },
      {
        id: 'lim-q2',
        question: '$\\lim_{x \\to 2} \\frac{x^2 + ax - 6}{x - 2} = b$가 성립할 때, 상수 $a, b$의 합 $a+b$는?',
        options: ['4', '5', '6', '7'],
        correctIndex: 2,
        explanation:
          '$x \\to 2$일 때 분모가 $0$이므로 분자도 $0$이어야 합니다. $4 + 2a - 6 = 0 \\implies a = 1$. 식을 인수분해하면 $\\frac{(x-2)(x+3)}{x-2}$이므로 약분 후 $x=2$를 대입하면 $b = 5$입니다. 따라서 $a+b = 6$입니다.',
      },
    ],
  },
  {
    id: 'derivative',
    track: 'math2',
    trackLabel: '수학 II',
    unitNumber: '05',
    gradeHint: '고2 2학기 핵심',
    title: '미분계수와 접선의 기울기',
    subtitle: '두 점을 잇는 직선(평균변화율)을 한 점으로 좁혀 만든 순간 기울기',
    intuition:
      '평균속도는 "서울에서 부산까지 걸린 평균"이고, 미분계수는 "지금 이 순간 내 차 계기판에 찍힌 속도", 즉 곡선 위 한 점에서의 접선 기울기예요.',
    engineeringAnalogy:
      '자동차의 순간 속도, 인공지능이 오차를 줄이며 내려가는 경사하강법(기울기 계산), 구조물의 응력 집중을 찾을 때 모두 미분을 씁니다.',
    keyFormulas: [
      {label: '미분계수의 정의', math: "f'(a) = \\lim_{\\Delta x \\to 0} \\frac{f(a+\\Delta x) - f(a)}{\\Delta x} = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}"},
      {label: '다항함수 도함수', math: '(x^n)\' = n x^{n-1} \\quad (\\text{상수}\' = 0)'},
      {label: '접선의 방정식', math: "y - f(a) = f'(a)(x - a)"},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '간격 $\\Delta x$가 $0$으로 줄어들면 할선이 접선으로 변신합니다',
        body: '시뮬레이터에서 "자동 축소 재생" 버튼을 눌러 보세요. 두 점 $P$와 $Q$를 잇는 주황색 직선(평균변화율)이 $\\Delta x \\to 0$이 되면서 점 $P$에 딱 스치는 파란색 접선으로 달라붙는 모습을 볼 수 있습니다. 바로 그 파란 직선의 기울기가 $f\'(x_0)$입니다.',
        formula: '\\text{평균변화율 } \\frac{\\Delta y}{\\Delta x} \\xrightarrow{\\Delta x \\to 0} \\text{순간변화율(접선 기울기) } f\'(x_0)',
        tip: '기울기가 양수($+$)면 함수가 올라가는 중(증가), 음수($-$)면 내려가는 중(감소), $0$이면 꼭대기나 바닥(극값 후보)입니다.',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '다항식 미분은 "지수 앞으로 내리고 차수 $1$ 빼기"',
        body: '매번 극한을 계산하지 않고도 $x^n$을 미분하면 $nx^{n-1}$이 된다는 공식으로 도함수 $f\'(x)$를 순식간에 구합니다. 도함수는 $x$값만 넣으면 그 위치에서의 접선 기울기를 바로 뱉어주는 기울기 자판기입니다.',
        formula: 'f(x) = x^3 - 3x \\implies f\'(x) = 3x^2 - 3',
        tip: '접선의 방정식은 두 가지 정보만 있으면 됩니다: 접점 $(a, f(a))$와 기울기 $f\'(a)$.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '모양 맞추기: 분모와 분자의 $h$ 계수 비율을 꼭 맞추세요',
        body: '$\\lim_{h \\to 0} \\frac{f(a+3h) - f(a-2h)}{h}$ 같은 식이 나오면 괄호 안의 차이 $(a+3h) - (a-2h) = 5h$가 분모에도 있어야 $f\'(a)$로 바꿀 수 있습니다. 따라서 분모와 분자의 차이 비율만큼 $5 f\'(a)$가 됩니다.',
        formula: '\\lim_{h \\to 0} \\frac{f(a + ph) - f(a + qh)}{rh} = \\frac{p - q}{r} f\'(a)',
        tip: '또한 "미분가능하면 연속"이지만, 절댓값 그래프 $y=|x|$처럼 "연속이어도 뾰족한 점에서는 미분불가능"입니다!',
      },
    ],
    quizzes: [
      {
        id: 'der-q1',
        question: '곡선 $y = x^3 - 2x + 1$ 위의 점 $(1, 0)$에서의 접선의 기울기는?',
        options: ['0', '1', '2', '3'],
        correctIndex: 1,
        explanation:
          "도함수를 구하면 $y' = 3x^2 - 2$입니다. 접점의 $x$좌표 $1$을 대입하면 기울기는 $3(1)^2 - 2 = 1$입니다.",
      },
      {
        id: 'der-q2',
        question: "다항함수 $f(x)$에 대하여 $f'(2) = 3$일 때, $\\lim_{h \\to 0} \\frac{f(2+3h) - f(2-h)}{2h}$의 값은?",
        options: ['3', '4.5', '6', '12'],
        correctIndex: 2,
        explanation:
          "괄호 안의 차가 $(2+3h) - (2-h) = 4h$이고 분모는 $2h$이므로 $\\frac{4}{2} f'(2) = 2 \\times 3 = 6$입니다.",
      },
    ],
  },
  {
    id: 'integral',
    track: 'math2',
    trackLabel: '수학 II',
    unitNumber: '06',
    gradeHint: '고2 2학기 핵심',
    title: '정적분과 넓이',
    subtitle: '미분의 반대 길이자, 얇은 직사각형을 모아 구한 곡선 아래 넓이',
    intuition:
      '직사각형 폭을 한없이 얇게 썰어서 더한 것이 정적분이고, 놀랍게도 그 계산은 미분을 거꾸로 한 부정적분 끝값의 차이 $F(b) - F(a)$와 완벽히 같습니다.',
    engineeringAnalogy:
      '속도 그래프 아래의 넓이를 적분하면 총 이동 거리가 나오고, 전류 그래프를 적분하면 배터리에 쌓인 총 충전량이 나옵니다.',
    keyFormulas: [
      {label: '미적분의 기본정리', math: "\\int_a^b f(x)\\,dx = \\Big[ F(x) \\Big]_a^b = F(b) - F(a) \\quad (F'(x) = f(x))"},
      {label: '다항식 부정적분', math: '\\int x^n\\,dx = \\frac{1}{n+1}x^{n+1} + C'},
      {label: '정적분과 넓이의 차이', math: 'S = \\int_a^b |f(x)|\\,dx \\quad (x\\text{축 아래는 음수로 계산됨})'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '직사각형 개수 $n$을 늘릴수록 계단 오차가 사라집니다',
        body: '시뮬레이터에서 분할 수 $n$ 슬라이더를 $4$에서 $60$까지 오른쪽으로 밀어 보세요. 처음에는 삐죽삐죽 튀어나오던 직사각형들이, 개수가 많아지고 얇아질수록 곡선 아래 실제 넓이와 거의 0.01 오차 이내로 똑같아집니다. 이것이 적분의 본질인 "잘게 쪼개서 더하기($\\int$)"입니다.',
        formula: '\\sum_{k=1}^{n} f(x_k)\\Delta x \\xrightarrow{n \\to \\infty} \\int_a^b f(x)\\,dx',
        tip: '적분 기호 $\\int$는 합(Sum)을 뜻하는 알파벳 S를 위아래로 길게 늘려 쓴 기호입니다.',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '넓이를 구하기 위해 매번 직사각형을 더하지 않고 부정적분을 씁니다',
        body: '위치의 미분이 속도라면, 속도를 적분하면 다시 위치 변화량이 됩니다. 따라서 $f(x)$의 원시함수 $F(x)$를 하나 구한 뒤, 끝점 $b$에서의 값에서 시작점 $a$에서의 값을 빼면($F(b)-F(a)$) 무한히 많은 직사각형을 더한 결과가 한 번에 나옵니다.',
        formula: '\\int_a^b x^2\\,dx = \\left[\\frac{1}{3}x^3\\right]_a^b = \\frac{b^3 - a^3}{3}',
        tip: '정적분 계산에서는 적분상수 $+C$가 $F(b)+C - (F(a)+C)$ 과정에서 지워지므로 쓰지 않아도 됩니다.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '"정적분 값"과 "넓이"는 $x$축 아래 구간에서 부호가 반대입니다',
        body: '그래프가 $x$축 아래($f(x) < 0$)로 내려가면 세로 길이가 음수가 되어 정적분 결과도 음수로 나옵니다. 문제에서 "도형의 넓이"를 물어봤다면 $x$축 아래 부분은 마이너스($-$)를 붙여 양수로 뒤집어 더해야 합니다.',
        formula: '\\int_{-a}^{a} (\\text{기함수})\\,dx = 0, \\quad \\int_{-a}^{a} (\\text{우함수})\\,dx = 2\\int_0^a (\\text{우함수})\\,dx',
        tip: '적분 구간이 $[-a, a]$로 대칭일 때 홀수 차수항($x, x^3$)은 좌우 넓이가 상쇄되어 바로 $0$으로 지울 수 있습니다!',
      },
    ],
    quizzes: [
      {
        id: 'int-q1',
        question: '정적분 $\\int_{-2}^{2} (3x^2 + 5x - 1)\\,dx$의 값은?',
        options: ['8', '10', '12', '16'],
        correctIndex: 2,
        explanation:
          '적분 구간이 $[-2, 2]$로 대칭이므로 홀수 차수인 $5x$는 정적분 값이 $0$입니다. 짝수 차수와 상수항만 $2\\int_0^2 (3x^2 - 1)\\,dx = 2[x^3 - x]_0^2 = 2(8 - 2) = 12$로 계산합니다.',
      },
      {
        id: 'int-q2',
        question: '곡선 $y = x^2 - 4$와 $x$축으로 둘러싸인 도형의 넓이는?',
        options: ['$-\\frac{32}{3}$', '$\\frac{16}{3}$', '$\\frac{32}{3}$', '$16$'],
        correctIndex: 2,
        explanation:
          '$x^2 - 4 = 0$의 교점은 $x = -2, 2$이며 이 구간에서 곡선은 $x$축 아래에 있습니다. 따라서 넓이는 $-\\int_{-2}^{2}(x^2-4)\\,dx = -2[\\frac{1}{3}x^3 - 4x]_0^2 = -2(\\frac{8}{3} - 8) = \\frac{32}{3}$입니다.',
      },
    ],
  },
  {
    id: 'law-sin-cos',
    track: 'geometry',
    trackLabel: '기하 정복',
    unitNumber: '07',
    gradeHint: '기하 핵심 · 수능 빈출 1순위',
    title: '사인법칙과 코사인법칙',
    subtitle: '어려운 도형 문제를 단 두 개의 삼각형 공식으로 푸는 열쇠',
    intuition:
      '도형이 막막할 때는 삼각형 하나만 떼어 보세요. 마주 보는 변·각과 외접원이 보이면 사인법칙, 두 변과 끼인각(또는 세 변)이 주어지면 코사인법칙을 꺼내면 됩니다.',
    engineeringAnalogy:
      'GPS 위성 거리 측정이나 로봇 팔 관절 각도(역기구학)를 계산할 때 좌표와 거리로부터 각도를 역산하는 기본 공식입니다.',
    keyFormulas: [
      {label: '사인법칙 (외접원)', math: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R'},
      {label: '코사인법칙 (변 길이)', math: 'c^2 = a^2 + b^2 - 2ab\\cos C'},
      {label: '삼각형 넓이', math: 'S = \\frac{1}{2}ab\\sin C'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '삼각형의 꼭짓점을 원 위에서 움직여 보세요: $\\frac{a}{\\sin A}$는 절대 변하지 않습니다',
        body: '왼쪽 원 위의 꼭짓점 $A, B, C$를 마우스로 직접 끌어보세요! 꼭짓점 $A$를 원 위에서 옮겨도 마주 보는 변 $BC$(길이 $a$)가 고정돼 있으면 원주각 $\\angle A$의 크기도 같아집니다. 지름을 지나는 직각삼각형으로 옮겨 보면 $\\sin A = \\frac{a}{2R}$, 즉 $\\frac{a}{\\sin A} = 2R$이 눈으로 바로 증명됩니다.',
        formula: '\\sin A = \\frac{a}{2R} \\implies \\frac{a}{\\sin A} = 2R',
        tip: '문제에서 "외접원의 반지름 $R$"이라는 단어가 나오면 99% 사인법칙을 쓰는 신호입니다.',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '코사인법칙은 직각이 아닌 삼각형에도 쓰는 확장판 피타고라스 정리',
        body: '시뮬레이터에서 $\\angle C$가 $90^\\circ$가 되도록 꼭짓점을 움직여 보세요. $\\cos 90^\\circ = 0$이므로 뒤의 $-2ab\\cos C$가 사라져 우리가 잘 아는 $c^2 = a^2 + b^2$이 됩니다! 각이 $90^\\circ$보다 작으면(예각) 조금 빼주고, 크면(둔각) $\\cos C$가 음수라 오히려 더해집니다.',
        formula: '\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} \\quad (\\text{세 변을 알 때 각도 구하기})',
        tip: '세 변의 길이가 모두 나왔거나, 두 변과 끼인각이 보이면 고민 없이 코사인법칙을 적으세요.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '내접 사각형 마주 보는 각의 합 $180^\\circ$와 $\\sin(\\pi - \\theta) = \\sin\\theta$',
        body: '기하 문제를 어렵게 만드는 주범은 원 안에 삼각형 두 개가 붙어 있을 때입니다. 원에 내접하는 사각형에서 마주 보는 두 각 $A$와 $C$의 합은 $180^\\circ(\\pi)$입니다. 이때 $\\cos(\\pi - \\theta) = -\\cos\\theta$로 부호가 반대가 되고, $\\sin(\\pi - \\theta) = \\sin\\theta$로 같다는 성질을 연결하면 공통 변 길이를 통해 연립이 풀립니다.',
        formula: 'A + C = \\pi \\implies \\cos C = -\\cos A,\\;\\; \\sin C = \\sin A',
        tip: '보조선을 그을 때는 항상 "원의 중심에서 현에 내린 수선"이나 "원 위의 두 점을 이은 공통 현"을 먼저 그어보세요.',
      },
    ],
    quizzes: [
      {
        id: 'geo1-q1',
        question: '반지름의 길이가 $5$인 원에 내접하는 $\\triangle ABC$에서 $\\angle A = 30^\\circ$일 때, 변 $BC$의 길이는?',
        options: ['2.5', '5', '$5\\sqrt{2}$', '10'],
        correctIndex: 1,
        explanation:
          '사인법칙에 의해 $\\frac{a}{\\sin 30^\\circ} = 2R = 2 \\times 5 = 10$입니다. 따라서 $a = 10 \\times \\frac{1}{2} = 5$입니다.',
      },
      {
        id: 'geo1-q2',
        question: '$\\triangle ABC$에서 $a=3, b=5, c=7$일 때, $\\angle C$의 크기는?',
        options: ['$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$150^\\circ$'],
        correctIndex: 2,
        explanation:
          '코사인법칙 변형 공식으로 $\\cos C = \\frac{3^2 + 5^2 - 7^2}{2 \\cdot 3 \\cdot 5} = \\frac{9 + 25 - 49}{30} = -\\frac{15}{30} = -\\frac{1}{2}$입니다. 따라서 $\\angle C = 120^\\circ$입니다.',
      },
    ],
  },
  {
    id: 'conics',
    track: 'geometry',
    trackLabel: '기하 정복',
    unitNumber: '08',
    gradeHint: '고3 기하 · 이차곡선 핵심',
    title: '이차곡선: 포물선 · 타원 · 쌍곡선',
    subtitle: '방정식 외우기 전에 "거리의 약속"부터 눈으로 보기',
    intuition:
      '이차곡선 단원이 어려운 이유는 식부터 외우기 때문이에요. 세 곡선 모두 "특정 점(초점)까지의 거리가 만드는 단순한 규칙 하나"만 기억하면 모든 도형 문제가 풀립니다.',
    engineeringAnalogy:
      '포물선은 빛을 한 초점으로 모으는 위성 안테나·헤드라이트에, 타원은 행성의 공전 궤도에, 쌍곡선은 전파 항법 위치 추적에 쓰입니다.',
    keyFormulas: [
      {label: '포물선 정의', math: '\\overline{PF} = \\overline{PH}, \\quad y^2 = 4px\\;\\;(\\text{초점 } (p,0),\\; \\text{준선 } x=-p)'},
      {label: '타원 정의', math: '\\overline{PF} + \\overline{PF\'} = 2a, \\quad \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\;\\;(c^2 = a^2 - b^2)'},
      {label: '쌍곡선 정의', math: '|\\overline{PF} - \\overline{PF\'}| = 2a, \\quad \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1\\;\\;(c^2 = a^2 + b^2)'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '곡선 위의 점 $P$를 움직여 거리 막대가 어떻게 유지되는지 확인하세요',
        body: '시뮬레이터 상단에서 포물선 · 타원 · 쌍곡선 버튼을 번갈아 눌러보고 점 $P$를 움직여 보세요. 포물선은 초점까지 거리와 준선 수직 길이가 항상 똑같고, 타원은 두 실의 길이 합이 일정하며, 쌍곡선은 두 거리의 차이가 항상 주축의 길이 $2a$로 고정됩니다.',
        formula: '\\text{포물선: } \\overline{PF}=\\overline{PH} \\quad | \\quad \\text{타원: } \\overline{PF}+\\overline{PF\'}=2a \\quad | \\quad \\text{쌍곡선: } |\\overline{PF}-\\overline{PF\'}|=2a',
        tip: '기하 문제에서 포물선·타원·쌍곡선 위 한 점이 주어지면, 무조건 초점과 준선(또는 다른 초점)으로 선분부터 이어야 문제가 풀립니다!',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '타원의 $c^2 = a^2 - b^2$ 과 쌍곡선의 $c^2 = a^2 + b^2$ 헷갈리지 않는 법',
        body: '타원은 두 초점이 타원 **안쪽**에 있으므로 초점 거리 $c$가 긴 반지름 $a$보다 작습니다($c < a$). 그래서 작은 쪽 $c^2 = a^2 - b^2$입니다. 반대로 쌍곡선은 초점이 곡선 바깥쪽 안쪽에 깊이 들어가 있어서 $c$가 꼭짓점 거리 $a$보다 큽니다($c > a$). 그래서 $c^2 = a^2 + b^2$입니다.',
        formula: '\\text{타원 } (c < a): c^2 = a^2 - b^2 \\qquad \\text{쌍곡선 } (c > a): c^2 = a^2 + b^2',
        tip: '쌍곡선은 그래프가 무한히 뻗어나갈 때 다가가는 직선인 점근선 $y = \\pm \\frac{b}{a}x$도 꼭 같이 그려 두세요.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '둘레나 선분 길이 문제는 식 계산이 아니라 "정의 치환 + 피타고라스"',
        body: '타원이나 쌍곡선에서 삼각형 $\\triangle PFF\'$의 둘레를 묻거나 특정 각도가 $90^\\circ$라고 하면, 좌표 $(x, y)$를 대입해 연립하지 마세요! $\\overline{PF} = m,\\; \\overline{PF\'} = n$으로 두고 $m+n=2a$(타원) 또는 $|m-n|=2a$(쌍곡선) 식과 피타고라스($m^2+n^2=(2c)^2$)를 연립하면 10초 만에 풀립니다.',
        formula: '\\text{직각삼각형 } \\triangle PFF\' \\implies \\overline{PF}^2 + \\overline{PF\'}^2 = (2c)^2',
        tip: '포물선 $y^2 = 4px$에서 초점을 지나는 직선이 주어지면 수선의 발을 준선에 내려 직각사다리꼴을 만드는 게 정석입니다.',
      },
    ],
    quizzes: [
      {
        id: 'conic-q1',
        question: '포물선 $y^2 = 12x$ 위의 점 $P(x_1, y_1)$에서 초점 $F$까지의 거리가 $8$일 때, $x_1$의 값은?',
        options: ['3', '4', '5', '6'],
        correctIndex: 2,
        explanation:
          '$4p = 12$이므로 $p = 3$, 준선은 $x = -3$입니다. 포물선 정의에 의해 초점까지 거리 $\\overline{PF}$는 준선까지 수직 거리 $x_1 - (-3) = x_1 + 3$과 같습니다. $x_1 + 3 = 8 \\implies x_1 = 5$입니다.',
      },
      {
        id: 'conic-q2',
        question: '타원 $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$의 두 초점을 $F, F\'$라 할 때, 타원 위의 점 $P$에 대하여 $\\triangle PFF\'$의 둘레의 길이는?',
        options: ['14', '16', '18', '20'],
        correctIndex: 2,
        explanation:
          '$a=5, b=3$이므로 $c = \\sqrt{25-9} = 4$입니다. 타원 정의로 $\\overline{PF} + \\overline{PF\'} = 2a = 10$이고, 두 초점 사이 거리 $\\overline{FF\'} = 2c = 8$이므로 둘레는 $10 + 8 = 18$입니다.',
      },
    ],
  },
  {
    id: 'vectors',
    track: 'geometry',
    trackLabel: '기하 정복',
    unitNumber: '09',
    gradeHint: '고3 기하 · 벡터 핵심',
    title: '평면벡터와 내적',
    subtitle: '크기와 방향을 가진 화살표, 그리고 "같은 방향 성분의 곱"',
    intuition:
      '벡터는 위치가 아니라 "얼마나, 어느 쪽으로 이동했는가"를 나타내는 화살표예요. 내적($\\vec{a} \\cdot \\vec{b}$)은 두 화살표가 얼마나 같은 편(같은 방향)으로 힘을 합치고 있는지 재는 점수입니다.',
    engineeringAnalogy:
      '물리학에서 비스듬히 끈을 당길 때 물체가 앞으로 움직이는 데 기여한 실제 일(Work $= F d \\cos\\theta$)이 바로 벡터의 내적입니다.',
    keyFormulas: [
      {label: '위치벡터와 덧셈', math: '\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}, \\quad \\vec{a} + \\vec{b} = (a_1+b_1,\\, a_2+b_2)'},
      {label: '내적의 기하적 정의', math: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta \\quad (\\text{정사영 길이 } \\times \\text{ 기준 길이})'},
      {label: '내적의 성분 계산', math: '\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 \\quad (\\text{수직} \\iff \\vec{a}\\cdot\\vec{b}=0)'},
    ],
    stages: [
      {
        id: 'stage-1',
        label: '1단계 · 직관 잡기',
        heading: '화살표 끝점을 돌려보며 정사영(그림자)과 내적 부호를 확인하세요',
        body: '시뮬레이터에서 파란 화살표 $\\vec{a}$와 주황 화살표 $\\vec{b}$의 끝점을 드래그해 보세요. $\\vec{a}$를 $\\vec{b}$ 위로 수직으로 비춘 그림자(정사영)가 같은 방향이면 내적이 양수($+$), 두 벡터가 정확히 $90^\\circ$ 수직이면 그림자 길이가 $0$이 되어 내적도 $0$, 둔각으로 반대편을 향하면 내적이 음수($-$)가 됩니다.',
        formula: '\\vec{a} \\cdot \\vec{b} = \\text{(그림자 길이)} \\times |\\vec{b}|',
        tip: '평행이동해도 방향과 길이만 같으면 똑같은 벡터라는 점을 잊지 마세요!',
      },
      {
        id: 'stage-2',
        label: '2단계 · 공식 연결',
        heading: '그림으로 각도 재기 어렵다면 좌표 $(x, y)$로 바꿔 곱하고 더하면 끝',
        body: '화살표를 좌표평면 원점에 맞추면 성분 $(a_1, a_2)$와 $(b_1, b_2)$로 쓸 수 있습니다. 이때 복잡한 $\\cos\\theta$를 구할 필요 없이 $x$성분끼리 곱하고 $y$성분끼리 곱해서 더하면($a_1 b_1 + a_2 b_2$) 내적이 한 번에 튀어나옵니다. 반대로 이 성질을 이용해 두 벡터 사이의 각 $\\cos\\theta$를 역으로 구할 수 있죠.',
        formula: '\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|} = \\frac{a_1 b_1 + a_2 b_2}{\\sqrt{a_1^2+a_2^2}\\sqrt{b_1^2+b_2^2}}',
        tip: '두 벡터가 수직($\\perp$)이라는 말이 나오면 망설이지 말고 $\\vec{a} \\cdot \\vec{b} = 0$을 적으세요.',
      },
      {
        id: 'stage-3',
        label: '3단계 · 자주 틀리는 함정',
        heading: '$\\overrightarrow{AB}$ 는 항상 "(뒤 점 $B$) $-$ (앞 점 $A$)" 순서입니다',
        body: '벡터를 뺄셈으로 쪼갤 때 방향을 반대로 쓰는 실수가 가장 많습니다. $\\overrightarrow{AB}$는 $A$에서 출발해 $B$로 가는 화살표이므로 원점 $O$를 기준으로 $\\overrightarrow{OB} - \\overrightarrow{OA}$(종점 $-$ 시점)입니다. 또한 벡터의 내적 결과는 화살표(벡터)가 아니라 그냥 숫자(스칼라) 하나라는 것도 기억하세요.',
        formula: '|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2(\\vec{a}\\cdot\\vec{b}) + |\\vec{b}|^2',
        tip: '크기 $|\\vec{a} + \\vec{b}|$를 물어보면 그냥 제곱해서 내적 전개식을 쓰는 것이 가장 빠른 해법입니다.',
      },
    ],
    quizzes: [
      {
        id: 'vec-q1',
        question: '두 평면벡터 $\\vec{a} = (2, -1)$, $\\vec{b} = (k, 4)$가 서로 수직일 때, 실수 $k$의 값은?',
        options: ['$-2$', '$1$', '$2$', '$4$'],
        correctIndex: 2,
        explanation:
          '두 벡터가 수직이면 내적이 $0$입니다. $\\vec{a} \\cdot \\vec{b} = 2k + (-1)(4) = 2k - 4 = 0$이므로 $k = 2$입니다.',
      },
      {
        id: 'vec-q2',
        question: '$|\\vec{a}| = 3$, $|\\vec{b}| = 2$이고 두 벡터가 이루는 각이 $60^\\circ$일 때, $|\\vec{a} - \\vec{b}|$의 값은?',
        options: ['$\\sqrt{5}$', '$\\sqrt{7}$', '$3$', '$\\sqrt{13}$'],
        correctIndex: 1,
        explanation:
          '내적 $\\vec{a}\\cdot\\vec{b} = 3 \\times 2 \\times \\cos 60^\\circ = 3$입니다. $|\\vec{a}-\\vec{b}|^2 = |\\vec{a}|^2 - 2(\\vec{a}\\cdot\\vec{b}) + |\\vec{b}|^2 = 9 - 6 + 4 = 7$이므로 구하는 길이는 $\\sqrt{7}$입니다.',
      },
    ],
  },
];
