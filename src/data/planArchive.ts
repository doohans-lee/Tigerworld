export interface DecisionOption {
  code: string;
  label: string;
}

export interface DecisionItem {
  id: string;
  number: string;
  title: string;
  recommended: string;
  options: DecisionOption[];
}

export interface RoadmapStep {
  step: string;
  title: string;
  status: '완료' | '진행 중' | '대기';
  summary: string;
}

export interface CoreCharacter {
  id: string;
  code: string;
  group: '핵심 5인' | '소시민 가족';
  name: string;
  role: string;
  image?: string;
  video?: string;
  ageGen?: string;
  genTraits?: string;
  traits: string;
  desire: string;
  flaw: string;
  appearance: string;
  outfit: string;
  speech: string;
  habit: string;
  relation: string;
  guardrail: string;
}

export interface PilotCut {
  cut: number;
  time: string;
  location: string;
  speaker: string;
  dialogue: string;
  direction: string;
}

export interface RepoDocEntry {
  path: string;
  category: '루트' | '기획 문서' | '캐릭터' | '에피소드' | '템플릿·프롬프트';
  summary: string;
}

export const KICKOFF_DECISIONS: DecisionItem[] = [
  {
    id: 'genre',
    number: '12.1',
    title: '애니메이션 성격',
    recommended: 'D',
    options: [
      { code: 'A', label: '현실 정치·경제·사회 풍자' },
      { code: 'B', label: '현실 인물 중심의 코미디' },
      { code: 'C', label: '판타지 세계관 속 현실 이슈 반영' },
      { code: 'D', label: '위 세 가지 혼합' },
    ],
  },
  {
    id: 'representation',
    number: '12.2',
    title: '캐릭터 표현 방식',
    recommended: 'B',
    options: [
      { code: 'A', label: '모든 인물을 호랑이로 표현' },
      { code: 'B', label: '호랑이를 중심으로 다양한 동물 활용' },
      { code: 'C', label: '호랑이는 주인공, 모티브 인물은 다른 동물' },
    ],
  },
  {
    id: 'style',
    number: '12.3',
    title: '그래픽 스타일',
    recommended: 'B',
    options: [
      { code: 'A', label: '고품질 시네마틱 3D 애니메이션' },
      { code: 'B', label: '귀엽고 아기자기한 3D 캐릭터' },
      { code: 'C', label: '단순하고 과장된 풍자 애니메이션' },
      { code: 'D', label: '실사에 가까운 시네마틱 3D' },
    ],
  },
  {
    id: 'length',
    number: '12.4',
    title: '콘텐츠 길이',
    recommended: 'A',
    options: [
      { code: 'A', label: '30초~1분 쇼츠 중심' },
      { code: 'B', label: '3~5분 에피소드 중심' },
      { code: 'C', label: '10분 이상 장편 애니메이션' },
      { code: 'D', label: '쇼츠와 장편 혼합' },
    ],
  },
  {
    id: 'realism',
    number: '12.5',
    title: '실제 인물 반영 수준',
    recommended: 'B',
    options: [
      { code: 'A', label: '실존 인물을 알아볼 수 있게 풍자' },
      { code: 'B', label: '특징을 참고하되 가상 캐릭터로 재창작' },
      { code: 'C', label: '실존 인물은 제외하고 사건과 상황만 반영' },
    ],
  },
];

export const DEFAULT_DECISIONS: Record<string, string> = Object.fromEntries(
  KICKOFF_DECISIONS.map((item) => [item.id, item.recommended]),
);

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    step: 'STEP 1',
    title: '착수 결정 및 포맷 3분리 확정',
    status: '완료',
    summary: '12장 5항목(D/B/B/A/B), 따뜻한 3D 화풍 및 3포맷 운영 원칙 확정',
  },
  {
    step: 'STEP 2',
    title: '세계관 및 권력·견제 5대 규칙',
    status: '완료',
    summary: 'MVP 배경 3종 고정 및 태왕·설호·금강·바론·시민 5대 권력 규칙 명문화',
  },
  {
    step: 'STEP 3',
    title: '핵심 5인 입체화 + 가족 4인 역할 분리',
    status: '완료',
    summary: 'TIGER-001~005 입체화 및 민수 vs 박대호 가족 역할 분리(총 9인) 확정',
  },
  {
    step: 'STEP 4',
    title: '캐릭터 디자인 규격 & 시트',
    status: '진행 중',
    summary: '핵심 5인 6종 시트 30장 완료(Git LFS) · 가족 중 박서아(011) 3D 정면 및 시트 대기',
  },
  {
    step: 'STEP 5',
    title: '시즌 1 스토리 바이블 및 S01E01 v2 대본',
    status: '완료',
    summary: '「황금 왕국의 숨겨진 거래」 8화 연결 설계 및 40~45초 6컷 v2 리부트 대본 확정',
  },
  {
    step: 'STEP 6',
    title: '파일럿 제작 및 리부트 전환',
    status: '진행 중',
    summary: '1차 시범 파일럿(v1/v2 MP4) 아카이브 완료 · S01E01 v2 대본 리부트 영상 제작 대기',
  },
];

export const MVP_LOCATIONS = [
  { code: 'LOC-01', name: '호랑이 왕궁', tone: '진홍 · 금색', use: '권력, 칙령 발표, 보고 라인' },
  { code: 'LOC-02', name: '황금 거래소', tone: '딥그린 · 금색', use: '왕실 채권, 물가, 기업 계약' },
  { code: 'LOC-03', name: '동물 미디어센터', tone: '슬레이트 블루 · 화이트', use: '독립 언론, 탐사 특종, 여론전' },
];

export const CORE_CHARACTERS: CoreCharacter[] = [
  {
    id: 'TIGER-001',
    code: 'EMPEROR',
    group: '핵심 5인',
    name: '태왕',
    role: '황제 호랑이 · 입체적 군주',
    image: '/src/assets/images/tiger_001_emperor_3d_1798518854893.jpg',
    traits: '권위적 · 카리스마 · 책임감과 체면 공존',
    desire: '왕국을 번영시키고 역사에 명군으로 이름을 남기는 것',
    flaw: '잘못된 보고·체면 때문에 판단이 어긋남(의회 예산·여론 제약, 설호 보고 의존)',
    appearance: '넓은 어깨, 진한 황금빛 털, 선명한 이마 왕(王) 자 무늬',
    outfit: '진홍빛 왕실 정장 외투, 황금 단추, 금테 인장 반지',
    speech: '느리고 낮은 단문 ("짐이 보기에…", "숫자는 내게 가져오라.")',
    habit: '곤란하면 턱수염을 쓸어내리며 헛기침함',
    relation: '설호 보고에 의존하나 점차 의심, 바론 질문을 가장 불편해함',
    guardrail: '무능한 왕으로 소비 금지, 이마 왕(王) 자·진홍 외투 유지, 실존 지도자 모사 금지',
  },
  {
    id: 'TIGER-002',
    code: 'POLITICIAN',
    group: '핵심 5인',
    name: '설호',
    role: '정치 호랑이 · 의회 실세 (최우선 육성)',
    image: '/src/assets/images/tiger_002_politician_3d_1798518855401.jpg',
    traits: '능변 · 치밀한 전략가 · 시즌 1 중심축',
    desire: '예산·보고 라인·자본을 조율해 왕국의 실질적 주도권을 장악하는 것',
    flaw: '양쪽을 다 잡으려다 스스로 만든 말·메모·증거에 발목이 잡힘',
    appearance: '슬림한 체형, 밝은 주황빛 털, 날렵한 눈매',
    outfit: '네이비 더블 수트, 황금 넥타이 핀, 접이식 태블릿',
    speech: '공손한 우회 설득 화법 ("검토 중입니다만…", "서로 윈윈이지요.")',
    habit: '웃으며 안경을 밀어 올리거나 태블릿 각도를 돌려 메모를 숨김',
    relation: '태왕에게 충성하는 척 보고를 설계하며 금강과 비밀 협상 추진',
    guardrail: '단순 악역 소비 금지(전략적 설득력 유지), 네이비 수트·태블릿 유지',
  },
  {
    id: 'TIGER-003',
    code: 'TYCOON',
    group: '핵심 5인',
    name: '금강',
    role: '재벌 호랑이 · 거래소 큰손',
    image: '/src/assets/images/tiger_003_tycoon_3d_1798518856492.jpg',
    traits: '합리적 승부사 · 경영 철학 · 효율·데이터 중심',
    desire: '왕실 채권·유통망 독점 계약으로 시장을 효율화·통합하는 것',
    flaw: '효율·데이터 논리에 매몰되어 여론·규제와 민심 반발에 취약함',
    appearance: '단단한 체형, 짙은 황갈색 털, 사각 턱, 짧은 콧등 흉터',
    outfit: '차콜 그레이 쓰리피스 수트, 짙은 녹색 넥타이, 스마트워치',
    speech: '짧고 건조한 경영 논리 ("가격은 그대로, 용량만 최적화했습니다.")',
    habit: '말이 길어지면 시계를 보며 책상을 두드림',
    relation: '설호와 비밀 거래 관계, 민수의 지갑을 시장 데이터로만 해석',
    guardrail: '단순 탐욕 재벌 금지(경영 철학 유지), 차콜 수트·스마트워치 유지',
  },
  {
    id: 'TIGER-004',
    code: 'REPORTER',
    group: '핵심 5인',
    name: '바론',
    role: '기자 호랑이 · 독립 미디어센터',
    image: '/src/assets/images/tiger_004_reporter_3d_1798518855688.jpg',
    traits: '집요함 · 탐사 본능 · 정의감과 특종 욕심 공존',
    desire: '모두가 쉬쉬하는 왕국의 숨겨진 거래를 가장 먼저 특종 보도하는 것',
    flaw: '특종 욕심에 성급히 실수하고 광고·출입권 압박을 겪지만 스스로 책임짐',
    appearance: '보통 체형, 오렌지-크림 대비 털, 큰 눈, 뻗친 귀 끝 털',
    outfit: '베이지 트렌치코트, 기자증 목걸이, 빨간 마이크, 수첩',
    speech: '빠른 직설 질문형 ("잠깐만요, 공식 입장입니까?")',
    habit: '마이크를 턱 밑까지 들이밀고 수첩을 한 손으로 넘김',
    relation: '설호·금강의 비밀 거래 추적, 민수에게서 생활 현장 단서 확보',
    guardrail: '항상 무결한 정의 기자 금지(실수와 책임 성장 유지), 코트·기자증·마이크 고정',
  },
  {
    id: 'TIGER-005',
    code: 'CITIZEN',
    group: '핵심 5인',
    name: '민수',
    role: '시민 호랑이 · 왕국 전체 사회·경제 풍자 대표',
    image: '/src/assets/images/tiger_005_citizen_3d_1798518856599.jpg',
    traits: '솔직함 · 현실 통찰력 · 담백한 블랙유머',
    desire: '월급과 생활비가 예측 가능하게 유지되고 조용히 퇴근하는 것',
    flaw: '정보 비대칭으로 정책 피해를 늘 뒤늦게 체감하지만 현실을 가장 정확히 꿰뚫어 봄',
    appearance: '아담하고 둥근 체형, 연황색 털, 반쯤 감긴 피곤한 눈',
    outfit: '그레이 후드집업, 사원증, 아이스 커피 컵',
    speech: '정곡을 찌르는 일상 구어체 ("제 월급도 같이 다이어트 중인가요?")',
    habit: '한숨 쉬며 초미니 커피 컵의 얼음만 달그락거림',
    relation: '모든 거대 담론의 최종 청구서를 받는 왕국 대표 직장인, 시청자 대입점',
    guardrail: '절대 바보화 금지(현실 통찰력 유지), 생활감 있는 후드·커피 실루엣 유지',
  },
  {
    id: 'TIGER-008',
    code: 'CITIZEN_DAD',
    group: '소시민 가족',
    name: '박대호',
    role: '중년 가장 · 직장·노후·대출 (선별 출연)',
    video: '/assets/aistudio/gemini_generated_video_119ed150_12396c1a.mp4',
    ageGen: '51세 · X세대',
    genTraits: '정년·연금·실손보험·대출 금리 관심, 숏폼 건강 영상 공유, 아침 산책·러닝, 라떼 발언 참기',
    traits: '책임감 · 친근함 · 자기관리 관심',
    desire: '대출 원금 줄이고 건강하게 가족 옆을 지키는 든든한 아빠로 남는 것',
    flaw: '신기술·유행어를 어설프게 따라 쓰다 놀림받고 브랜드 신뢰 고집',
    appearance: '부드러운 오렌지-골드 줄무늬 털(3D), 크림색 볼·가슴, 다정한 눈매',
    outfit: '민트·네이비 컬러블록 바람막이, 흰 티셔츠, 네이비 반바지, 굵은 갈색 뿔테 안경, 민트 손목밴드, 민트 러닝화',
    speech: '다정한 아버지 어조 ("자, 나가볼까?", "건강이 최고다, 진짜로.")',
    habit: '현관 벤치에 앉아 운동화 끈을 묶고 활짝 웃으며 손바닥으로 바깥을 가리킴',
    relation: '김미영에게 가계 주도권 위임, 직장·노후·대출 주제에 맞춰 선별 출연',
    guardrail: '권위적인 꼰대 일변도 소비 금지, 가족 매회 전원 출연 금지',
  },
  {
    id: 'TIGER-009',
    code: 'CITIZEN_MOM',
    group: '소시민 가족',
    name: '김미영',
    role: '가계 경제 책임자 · 생활 전략가 · 물가·소비 (선별 출연)',
    video: '/assets/aistudio/gemini_generated_video_e3cb6b75_9da8631d.mp4',
    ageGen: '47세 · X/M세대',
    genTraits: '장바구니 물가·단위 가격·쿠폰·파킹통장 금리 즉각 비교, 동네 정보력, 교육비·자기 건강 동시 관리',
    traits: '가장 판단 빠름 · 실속파 · 정보력 최강',
    desire: '가계를 탄탄히 지키면서도 주말에 나만의 작은 여유를 확보하는 것',
    flaw: '특가 알림에 계획보다 조금 더 담거나 가족 걱정으로 잔소리가 빨라짐',
    appearance: '아담하고 포근한 체형(3D), 연황색 줄무늬 털, 어깨 길이 갈색 단발 헤어, 맑은 갈색 눈과 붉은 볼',
    outfit: '코랄 핑크 케이블 니트 버튼 가디건, 아이보리 A라인 원피스, 브라운 로퍼',
    speech: '따뜻하고 정확한 숫자 중심 ("흠~ 오늘 날씨 좋다!", "어제보다 300냥 올랐어.")',
    habit: '현관문을 열고 기분 좋은 눈웃음을 지은 뒤 두 손을 공손히 모아 잡음',
    relation: '가계 경제 사령관, 물가·소비 주제에 맞춰 선별 출연',
    guardrail: '희생만 하는 어머니상 고정 금지(빠른 전략 판단력 유지), 가족 매회 전원 출연 금지',
  },
  {
    id: 'TIGER-010',
    code: 'CITIZEN_SON',
    group: '소시민 가족',
    name: '박지훈',
    role: '청년 · 취업·AI·주거 (선별 출연)',
    image: '/src/assets/images/tiger_010_son_3d_1798518857744.jpg',
    ageGen: '23세 · Z세대',
    genTraits: '메시지 선호, 배달비·구독료·주거비 절약과 중고거래, AI/디지털 도구로 취업·과제 최적화, 워라밸 중시',
    traits: '쿨함 · 솔직함 · 효율 중시',
    desire: '영혼 갈지 않고 먹고살 정상적인 첫 직장과 안정된 주거',
    flaw: '비교적 빨리 체념하거나 냉소에 빠질 때가 있음',
    appearance: '부드러운 오렌지-베이지 줄무늬 털(3D), 짧은 앞머리 털, 담백하고 따뜻한 눈매',
    outfit: '세이지 그레이 오버핏 맨투맨, 다크 올리브 카고팬츠, 매트 블랙 헤드폰, 캔버스 백팩, 크림 스니커즈',
    speech: '짧고 덤덤한 구어체 ("그건 좀 아닌데요?", "배달비 아까워서 포장할게요.")',
    habit: '아빠 설명을 듣다 핵심 한 줄로 요약해 버림',
    relation: '취업·AI·주거 주제에 맞춰 선별 출연, 서아와 밈 공유',
    guardrail: '무기력한 게으름뱅이로 왜곡 금지, 가족 매회 전원 출연 금지',
  },
  {
    id: 'TIGER-011',
    code: 'CITIZEN_DAUGHTER',
    group: '소시민 가족',
    name: '박서아',
    role: '10대 트렌드 분석가 · 학교·SNS·유행 (선별 출연)',
    ageGen: '16세 · 알파/Z세대',
    genTraits: '숏폼·AI 요약 네이티브, 15초 내 핵심 없으면 스와이프, 키링·신상 가심비 소비, 학교·SNS 유행 해석',
    traits: '발랄함 · 직설적 · 트렌드 감각 최강',
    desire: '취향이 존중받고 입시 압박 속에서도 친구들과 웃을 시간 지키기',
    flaw: '집중 시간이 짧아 지루한 설명을 끊고 유행 소품에 용돈 탕진',
    appearance: '아담한 체형, 화사한 연금빛 털, 큰 눈, 귀 옆 머리핀 포인트 (3D 정면 이미지 대기)',
    outfit: '교복 조끼/크롭 가디건, 키링 가득한 백팩, 그립톡 폰, 이어버드',
    speech: '리듬감 있고 솔직함 ("아, 진짜요?", "완전 옛날 밈인데.", "요약 좀요!")',
    habit: '가족 말에 즉각 반응해 5초 만에 반박 숏폼을 찾아 보여줌',
    relation: '학교·SNS·유행 주제에 맞춰 선별 출연, 집안 최강 트렌드 해설가',
    guardrail: '성인화된 의상·연출 절대 금지, 가족 매회 전원 출연 금지',
  },
];

export const PILOT_CUTS: PilotCut[] = [
  {
    cut: 1,
    time: '00–06s',
    location: 'LOC-05 호랑이 광장 카페 앞',
    speaker: '민수 (TIGER-005)',
    dialogue: '"어… 사장님, 이거 5천 원짜리 맞아요? 에스프레소 잔 아니에요?"',
    direction: '[3초 사건 훅] 초미니 5천 원 커피 컵을 어이없게 들어 올림. 상단 배너 없음',
  },
  {
    cut: 2,
    time: '06–14s',
    location: '카페 TV (LOC-01 호랑이 왕궁)',
    speaker: '태왕 (TIGER-001)',
    dialogue: '"짐이 선언하노니, 왕국은 물가 동결, 역대 최고 대호황이다!"',
    direction: '카페 벽면 TV 줌인. 황금 단상에서 자신만만하게 대호황 선언',
  },
  {
    cut: 3,
    time: '14–24s',
    location: '카페 TV 뉴스 (LOC-02 황금 거래소)',
    speaker: '금강 (TIGER-003)',
    dialogue: '"가격은 단 1냥도 안 올렸습니다. 효율을 위해 용량만 최적화했을 뿐입니다."',
    direction: '딥그린 거래소 전광판. 커피 컵 그래픽이 퍽! 효과음과 함께 축소',
  },
  {
    cut: 4,
    time: '24–31s',
    location: 'LOC-05 호랑이 광장 카페 앞',
    speaker: '민수 (TIGER-005)',
    dialogue: '(빨대 소리) "쪽, 쪽… 달그락, 달그락."',
    direction: '두 모금 만에 바닥난 초미니 컵에서 얼음만 요란하게 달그락거림',
  },
  {
    cut: 5,
    time: '31–38s',
    location: 'LOC-05 호랑이 광장 카페 앞',
    speaker: '민수 (TIGER-005)',
    dialogue: '"…가격은 그대로고 컵만 줄었대요. 제 월급도 같이 다이어트 중인가요?"',
    direction: '[현타 엔딩 클로즈업] 빈 컵을 두 손으로 쥔 담백한 현실 통찰 한마디',
  },
  {
    cut: 6,
    time: '38–44s',
    location: 'LOC-01 왕궁 복도 / 엔딩 카드',
    speaker: '엔딩 훅 (설호 메모 · 자막)',
    dialogue: '다음 화: 설호의 비밀 메모 — 황금 거래소 비밀 협상',
    direction: '설호 태블릿 뒷면 비밀 메모 스치듯 노출 + 창작 풍자 고정 고지',
  },
];

export const REPO_DOCS: RepoDocEntry[] = [
  { path: 'README.md', category: '루트', summary: 'v0.7 저장소 구조, 자산 현황, 결정 요약 및 실행 단계' },
  { path: 'CHANGELOG.md', category: '루트', summary: 'v0.1 → v0.7 기획·자산 변경 이력' },
  { path: 'docs/01_PROJECT_OVERVIEW.md', category: '기획 문서', summary: 'v0.7 확정 결정, 타깃 시청자, MVP 범위 및 제작 현황' },
  { path: 'docs/02_WORLD_SETTING.md', category: '기획 문서', summary: 'v0.7 세계관 권력·견제 5대 규칙 및 MVP 배경 3종' },
  { path: 'docs/03_CHARACTER_BIBLE.md', category: '기획 문서', summary: 'v0.7 핵심 5인 입체화 + 민수·가족 역할 분리표' },
  { path: 'docs/04_STORY_PLAN.md', category: '기획 문서', summary: 'v0.7 포맷 3분리 및 시즌 1 8화 연결 구조' },
  { path: 'docs/05_ANIMATION_GUIDE.md', category: '기획 문서', summary: 'v0.7 핵심 5인 30장 시트 현황 및 AI 제작 파이프라인' },
  { path: 'docs/06_CONTENT_OPERATION.md', category: '기획 문서', summary: 'v0.7 포맷 3분리 운영, 격주 1편 주기, KPI, 로드맵' },
  { path: 'docs/REVIEW_NOTES_v0.1.md', category: '기획 문서', summary: '초안 검토 의견 및 5대 보완 권고 (v0.1)' },
  { path: 'docs/REVIEW_NOTES_v0.7.md', category: '기획 문서', summary: '투자 검토 리뷰 노트 (8.0/10 · 5대 보완 반영 내역)' },
  { path: 'characters/README.md', category: '캐릭터', summary: '캐릭터 폴더 및 파일명 규칙' },
  { path: 'characters/TIGER-001_EMPEROR/CHARACTER_BIBLE.md', category: '캐릭터', summary: '태왕(황제 호랑이) v0.7 입체화 바이블 + 6종 시트 완료' },
  { path: 'characters/TIGER-002_POLITICIAN/CHARACTER_BIBLE.md', category: '캐릭터', summary: '설호(정치 호랑이·최우선 육성) v0.7 바이블 + 6종 시트 완료' },
  { path: 'characters/TIGER-003_TYCOON/CHARACTER_BIBLE.md', category: '캐릭터', summary: '금강(재벌 호랑이) v0.7 입체화 바이블 + 6종 시트 완료' },
  { path: 'characters/TIGER-004_REPORTER/CHARACTER_BIBLE.md', category: '캐릭터', summary: '바론(기자 호랑이) v0.7 입체화 바이블 + 6종 시트 완료' },
  { path: 'characters/TIGER-005_CITIZEN/CHARACTER_BIBLE.md', category: '캐릭터', summary: '민수(시민 호랑이·왕국 풍자 대표) v0.7 바이블 + 6종 시트 완료' },
  { path: 'characters/TIGER-008_CITIZEN_DAD/CHARACTER_BIBLE.md', category: '캐릭터', summary: '박대호(중년 가장·직장/노후/대출) v0.7 바이블' },
  { path: 'characters/TIGER-009_CITIZEN_MOM/CHARACTER_BIBLE.md', category: '캐릭터', summary: '김미영(가계 전략가·물가/소비) v0.7 바이블' },
  { path: 'characters/TIGER-010_CITIZEN_SON/CHARACTER_BIBLE.md', category: '캐릭터', summary: '박지훈(청년·취업/AI/주거) v0.7 바이블' },
  { path: 'characters/TIGER-011_CITIZEN_DAUGHTER/CHARACTER_BIBLE.md', category: '캐릭터', summary: '박서아(10대 트렌드 분석가·학교/SNS/유행) v0.7 바이블' },
  { path: 'episodes/README.md', category: '에피소드', summary: 'v0.7 시즌 1 스토리 바이블, 대본, 아카이브 관리 규칙' },
  { path: 'episodes/season-01/SEASON1_STORY_BIBLE.md', category: '에피소드', summary: 'v0.7 시즌 1 「황금 왕국의 숨겨진 거래」 8화 스토리 바이블' },
  { path: 'episodes/season-01/S01E01_PILOT.md', category: '에피소드', summary: 'v0.7 S01E01 40~45초 6컷 리부트 대본 + 1차 시범 아카이브 기록' },
  { path: 'production/prompts/SHEET_STYLE_GUIDE_v1.md', category: '템플릿·프롬프트', summary: '파일럿 6종 시트 공통 스타일·프롬프트 템플릿' },
  { path: 'production/templates/CHARACTER_BIBLE_TEMPLATE.md', category: '템플릿·프롬프트', summary: '캐릭터 바이블 13항목 템플릿' },
  { path: 'production/templates/EPISODE_TEMPLATE.md', category: '템플릿·프롬프트', summary: '에피소드 작성 13항목 템플릿' },
  { path: 'production/qa-checklists/PRE_PUBLISH_CHECKLIST.md', category: '템플릿·프롬프트', summary: '사실 확인, 연속성, AI 라이선스 기록표' },
];

export const buildDecisionSummaryMarkdown = (
  selections: Record<string, string>,
): string => {
  const lines = [
    '# TIGER WORLD 착수 결정 기록 (v0.7)',
    '',
    '> 12장 착수 시 결정해야 할 사항 선택 결과',
    '',
  ];
  for (const item of KICKOFF_DECISIONS) {
    const picked = selections[item.id];
    lines.push(`## ${item.number} ${item.title}`);
    for (const opt of item.options) {
      const mark = picked === opt.code ? 'x' : ' ';
      lines.push(`- [${mark}] ${opt.code}. ${opt.label}`);
    }
    lines.push('');
  }
  return lines.join('\n');
};
