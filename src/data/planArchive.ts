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
    title: '착수 결정 및 타깃 확정',
    status: '완료',
    summary: '12장 5항목 기본안(D/B/B/A/B) 및 20~30대 쇼츠 타깃 확정',
  },
  {
    step: 'STEP 2',
    title: '세계관 및 MVP 배경 3종',
    status: '완료',
    summary: '호랑이 왕궁 · 황금 거래소 · 동물 미디어센터 선정 및 색 톤 고정',
  },
  {
    step: 'STEP 3',
    title: '핵심 캐릭터 5인 + 소시민 가족 4인',
    status: '완료',
    summary: 'TIGER-001~005 및 TIGER-008~011(총 9인) 바이블 작성 완료',
  },
  {
    step: 'STEP 4',
    title: '캐릭터 디자인 규격 & 시트',
    status: '진행 중',
    summary: '핵심 5인·아들 3D 정면 이미지 + 엄마·아빠 3D 영상 완료 · 딸 이미지 1건 대기',
  },
  {
    step: 'STEP 5',
    title: '시즌 1 구성 및 파일럿 대본',
    status: '완료',
    summary: '8화 구성안 및 약 60초 S01E01 7컷 대본 작성 완료',
  },
  {
    step: 'STEP 6',
    title: '파일럿 영상 제작',
    status: '대기',
    summary: 'AI 도구 확정 및 상업 이용 약관 확인 후 약 1분 영상 제작',
  },
];

export const MVP_LOCATIONS = [
  { code: 'LOC-01', name: '호랑이 왕궁', tone: '진홍 · 금색', use: '권력, 공식 발표, 정책 논쟁' },
  { code: 'LOC-02', name: '황금 거래소', tone: '딥그린 · 금색', use: '주식, 물가, 기업 이슈' },
  { code: 'LOC-03', name: '동물 미디어센터', tone: '슬레이트 블루 · 화이트', use: '속보, 인터뷰, 여론전' },
];

export const CORE_CHARACTERS: CoreCharacter[] = [
  {
    id: 'TIGER-001',
    code: 'EMPEROR',
    group: '핵심 5인',
    name: '태왕',
    role: '황제 호랑이 · 최고 권력자',
    image: '/src/assets/images/tiger_001_emperor_3d_1798518854893.jpg',
    traits: '권위적 · 카리스마 · 체면 중시',
    desire: '왕국의 위엄을 지키고 역사에 이름을 남기는 것',
    flaw: '아부에 약하고 민심의 작은 변화를 과소평가함',
    appearance: '넓은 어깨, 진한 황금빛 털, 선명한 이마 왕(王) 자 무늬',
    outfit: '진홍빛 왕실 정장 외투, 황금 단추, 금테 인장 반지',
    speech: '느리고 낮은 단문 ("짐이 보기에…", "숫자는 내게 가져오라.")',
    habit: '곤란하면 턱수염을 쓸어내리며 헛기침함',
    relation: '설호 보고에 의존하나 경계, 바론 질문을 가장 불편해함',
    guardrail: '이마 왕(王) 자·진홍 외투 유지, 실존 특정 지도자 직접 모사 금지',
  },
  {
    id: 'TIGER-002',
    code: 'POLITICIAN',
    group: '핵심 5인',
    name: '설호',
    role: '정치 호랑이 · 의회 대표',
    image: '/src/assets/images/tiger_002_politician_3d_1798518855401.jpg',
    traits: '능변 · 계산적 · 협상가',
    desire: '어떤 정권에서도 핵심 실세 자리를 유지하는 것',
    flaw: '양쪽을 다 잡으려다 스스로 만든 말에 걸려듦',
    appearance: '슬림한 체형, 밝은 주황빛 털, 날렵한 눈매',
    outfit: '네이비 더블 수트, 황금 넥타이 핀, 접이식 태블릿',
    speech: '공손한 우회 화법 ("검토 중입니다만…", "서로 윈윈이지요.")',
    habit: '웃으며 안경을 밀어 올리고 불리하면 시선 회피',
    relation: '태왕과 금강 사이에서 줄타기함',
    guardrail: '네이비 수트·태블릿 유지, 특정 정당 로고·상징 복제 금지',
  },
  {
    id: 'TIGER-003',
    code: 'TYCOON',
    group: '핵심 5인',
    name: '금강',
    role: '재벌 호랑이 · 거래소 큰손',
    image: '/src/assets/images/tiger_003_tycoon_3d_1798518856492.jpg',
    traits: '승부사 · 성과 집착 · 냉정',
    desire: '왕국의 모든 거래와 데이터를 자기 플랫폼에 통합하는 것',
    flaw: '숫자로 계산되지 않는 민심과 감정을 이해 못 함',
    appearance: '단단한 체형, 짙은 황갈색 털, 사각 턱, 짧은 콧등 흉터',
    outfit: '차콜 그레이 쓰리피스 수트, 짙은 녹색 넥타이, 스마트워치',
    speech: '짧고 건조한 효율 화법 ("그래서 마진이 몇 퍼센트지?")',
    habit: '말이 길어지면 시계를 보며 책상을 두드림',
    relation: '설호와 거래 관계, 민수의 지갑을 시장 데이터로만 봄',
    guardrail: '차콜 수트·스마트워치 유지, 실존 기업 상표·로고 사용 금지',
  },
  {
    id: 'TIGER-004',
    code: 'REPORTER',
    group: '핵심 5인',
    name: '바론',
    role: '기자 호랑이 · 미디어센터',
    image: '/src/assets/images/tiger_004_reporter_3d_1798518855688.jpg',
    traits: '집요함 · 호기심 · 속보 본능',
    desire: '모두가 쉬쉬하는 왕국의 핵심 사실을 가장 먼저 보도',
    flaw: '속보를 서두르다 가끔 성급한 결론을 내림',
    appearance: '보통 체형, 오렌지-크림 대비 털, 큰 눈, 뻗친 귀 끝 털',
    outfit: '베이지 트렌치코트, 기자증 목걸이, 빨간 마이크, 수첩',
    speech: '빠른 직설 질문형 ("잠깐만요, 공식 입장입니까?")',
    habit: '마이크를 턱 밑까지 들이밀고 수첩을 한 손으로 넘김',
    relation: '태왕·설호의 천적, 민수에게서 현장 제보를 얻음',
    guardrail: '코트·기자증·마이크 고정, 실존 언론사 명칭·로고 사용 금지',
  },
  {
    id: 'TIGER-005',
    code: 'CITIZEN',
    group: '핵심 5인',
    name: '민수',
    role: '시민 호랑이 · 평범한 직장인',
    image: '/src/assets/images/tiger_005_citizen_3d_1798518856599.jpg',
    traits: '솔직함 · 현실적 · 공감 담당',
    desire: '월급과 생활비가 예측 가능하게 유지되고 조용히 퇴근',
    flaw: '뉴스에 놀라면서도 다음 날 커피 한 잔 들고 다시 버팀',
    appearance: '아담하고 둥근 체형, 연황색 털, 반쯤 감긴 피곤한 눈',
    outfit: '그레이 후드집업, 사원증, 아이스 커피 컵',
    speech: '일상 구어체 ("그러니까 내 월급은요?", "또 올랐어요?")',
    habit: '한숨 쉬며 스마트폰을 보거나 커피 컵을 두 손으로 쥠',
    relation: '모든 거대 담론의 최종 청구서를 받는 시청자 대입점',
    guardrail: '과장된 바보 캐릭터화 금지, 생활감 있는 실루엣 유지',
  },
  {
    id: 'TIGER-008',
    code: 'CITIZEN_DAD',
    group: '소시민 가족',
    name: '박대호',
    role: '소시민 아빠 · 만년 부장',
    video: '/assets/aistudio/gemini_generated_video_119ed150_12396c1a.mp4',
    ageGen: '51세 · X세대',
    genTraits: '정년·연금·실손보험 관심, 숏폼 건강 영상 공유, 회식 대신 아침 산책·러닝·캠핑, 젊은 직원 눈치 보며 라떼 발언 참기',
    traits: '책임감 · 친근함 · 자기관리 관심',
    desire: '대출 원금 줄이고 건강하게 가족 옆을 지키는 든든한 아빠로 남는 것',
    flaw: '신기술·유행어를 어설프게 따라 쓰다 놀림받고 브랜드 신뢰 고집',
    appearance: '부드러운 오렌지-골드 줄무늬 털(3D), 크림색 볼·가슴, 다정한 눈매',
    outfit: '민트·네이비 컬러블록 바람막이, 흰 티셔츠, 네이비 반바지, 굵은 갈색 뿔테 안경, 민트 손목밴드, 민트 러닝화',
    speech: '다정한 아버지 어조 ("자, 나가볼까?", "건강이 최고다, 진짜로.")',
    habit: '현관 벤치에 앉아 운동화 끈을 묶고 활짝 웃으며 손바닥으로 바깥을 가리킴',
    relation: '김미영에게 생활비 주도권 위임, 지훈·서아와 세대 차 개그 형성',
    guardrail: '권위적인 꼰대 일변도 소비 금지(따뜻한 생활 애환 유지)',
  },
  {
    id: 'TIGER-009',
    code: 'CITIZEN_MOM',
    group: '소시민 가족',
    name: '김미영',
    role: '소시민 엄마 · 워킹맘·살림 전략가',
    video: '/assets/aistudio/gemini_generated_video_e3cb6b75_9da8631d.mp4',
    ageGen: '47세 · X/M세대',
    genTraits: '물가·쿠폰·파킹통장 금리 즉각 비교, 동네 커뮤니티 정보력, 교육비·자기 건강(필라테스·영양제) 동시 관리',
    traits: '다정함 · 실속파 · 정보력 최강',
    desire: '가계를 지키면서도 주말에 나만의 작은 여유를 확보하는 것',
    flaw: '특가 알림에 계획보다 조금 더 담거나 잔소리가 빨라짐',
    appearance: '아담하고 포근한 체형(3D), 연황색 줄무늬 털, 어깨 길이 갈색 단발 헤어, 맑은 갈색 눈과 붉은 볼',
    outfit: '코랄 핑크 케이블 니트 버튼 가디건, 아이보리 A라인 원피스, 브라운 로퍼',
    speech: '따뜻하고 정확한 숫자 중심 ("흠~ 오늘 날씨 좋다!", "어제보다 300냥 올랐어.")',
    habit: '현관문을 열고 기분 좋은 눈웃음을 지은 뒤 두 손을 공손히 모아 잡음',
    relation: '박대호 충동 소비 제지, 자녀에게 생활 경제 팩트 체크 담당',
    guardrail: '희생만 하는 전형적 어머니상 고정 금지(자기 커리어·취향 보유)',
  },
  {
    id: 'TIGER-010',
    code: 'CITIZEN_SON',
    group: '소시민 가족',
    name: '박지훈',
    role: '소시민 아들 · 대학생·취준생',
    image: '/src/assets/images/tiger_010_son_3d_1798518857744.jpg',
    ageGen: '23세 · Z세대',
    genTraits: '전화보다 메시지 선호, 배달비·구독료 절약과 중고거래, AI/디지털 도구로 과제 최적화, 워라밸·시간 가성비 중시',
    traits: '쿨함 · 솔직함 · 효율 중시',
    desire: '영혼 갈지 않고 먹고살 정상적인 첫 직장과 소소한 취미',
    flaw: '비교적 빨리 체념하거나 냉소에 빠질 때가 있음',
    appearance: '부드러운 오렌지-베이지 줄무늬 털(3D), 짧은 앞머리 털, 담백하고 따뜻한 눈매',
    outfit: '세이지 그레이 오버핏 맨투맨, 다크 올리브 카고팬츠, 매트 블랙 헤드폰, 캔버스 백팩, 크림 스니커즈',
    speech: '짧고 덤덤한 구어체 ("그건 좀 아닌데요?", "배달비 아까워서 포장할게요.")',
    habit: '아빠 설명을 듣다 핵심 한 줄로 요약해 버림',
    relation: '박대호 라떼 발언 팩트 폭격, 서아와 디저트·밈 정보 공유',
    guardrail: '무기력한 게으름뱅이로 왜곡 금지, 과도한 은어 남발 자제',
  },
  {
    id: 'TIGER-011',
    code: 'CITIZEN_DAUGHTER',
    group: '소시민 가족',
    name: '박서아',
    role: '소시민 딸 · 고등학생',
    ageGen: '16세 · 알파/Z세대',
    genTraits: '숏폼·AI 요약 네이티브, 15초 내 핵심 없으면 스와이프, 키링·편의점 신상 취향 소비, 환경·공정성 이슈 관심',
    traits: '발랄함 · 직설적 · 감각 빠름',
    desire: '취향이 존중받고 입시 압박 속에서도 친구들과 웃을 시간 지키기',
    flaw: '집중 시간이 짧아 지루한 설명을 끊고 유행 소품에 용돈 탕진',
    appearance: '아담한 체형, 화사한 연금빛 털, 큰 눈, 귀 옆 머리핀 포인트',
    outfit: '교복 조끼/크롭 가디건, 키링 가득한 백팩, 그립톡 폰, 이어버드',
    speech: '리듬감 있고 솔직함 ("아, 진짜요?", "완전 옛날 밈인데.", "요약 좀요!")',
    habit: '가족 말에 즉각 반응해 5초 만에 반박 숏폼을 찾아 보여줌',
    relation: '집안 최강 트렌드 해설가, 지훈과 밈 공유, 엄마와 신상 카페 공유',
    guardrail: '성인화된 의상·연출 절대 금지(건강한 10대 학생 이미지 유지)',
  },
];

export const PILOT_CUTS: PilotCut[] = [
  {
    cut: 1,
    time: '00–07s',
    location: 'LOC-01 호랑이 왕궁',
    speaker: '태왕 (TIGER-001)',
    dialogue: '"짐이 선언하노니, 오늘부터 왕국은 대호황이다."',
    direction: '진홍 기둥 앞 황금 단상. 하단 자막: [속보] 왕국, 공식 대호황 선언',
  },
  {
    cut: 2,
    time: '07–14s',
    location: 'LOC-01 호랑이 왕궁',
    speaker: '바론 (TIGER-004)',
    dialogue: '"잠깐만요, 폐하! 체감 물가는 왜 안 내려갑니까?"',
    direction: '오른쪽에서 마이크가 쑥 등장. 태왕이 헛기침하며 턱수염을 쓸어내림',
  },
  {
    cut: 3,
    time: '14–24s',
    location: 'LOC-01 호랑이 왕궁',
    speaker: '설호 (TIGER-002)',
    dialogue: '"그건 내려간 게 아니라… 올라가는 속도가 잠시 숨을 고르는 겁니다. 윈윈이지요."',
    direction: '태블릿 그래프를 거꾸로 들고 있음. 뒷면 메모 노출(2화 복선)',
  },
  {
    cut: 4,
    time: '24–36s',
    location: 'LOC-02 황금 거래소',
    speaker: '금강 (TIGER-003)',
    dialogue: '"가격은 그대로 뒀습니다. 효율을 위해 용량만 20% 최적화했을 뿐."',
    direction: '딥그린 전광판 앞. 거대한 커피 컵이 작아지는 과장 애니메이션',
  },
  {
    cut: 5,
    time: '36–46s',
    location: 'LOC-03 동물 미디어센터',
    speaker: '바론 (TIGER-004)',
    dialogue: '"정리하면 가격은 동결, 컵은 다이어트, 시민만 말라간다는 뜻입니까?"',
    direction: '뉴스 데스크 클로즈업. 자막: 요약: 컵만 슬림해짐',
  },
  {
    cut: 6,
    time: '46–55s',
    location: 'LOC-03 화면 분할',
    speaker: '민수 (TIGER-005)',
    dialogue: '"…그러니까 제 월급도 같이 숨 고르는 중인가요?"',
    direction: '아이스 커피를 두 손으로 쥔 피곤한 클로즈업. 얼음 달그락 효과음',
  },
  {
    cut: 7,
    time: '55–60s',
    location: 'LOC-01 / 엔딩',
    speaker: '내레이션 (자막)',
    dialogue: '"다음 화: 설호의 태블릿엔 대체 뭐가 들었을까?"',
    direction: '로고 카드 + 창작 풍자 고지 문구 고정 표시',
  },
];

export const REPO_DOCS: RepoDocEntry[] = [
  { path: 'README.md', category: '루트', summary: 'v0.2 저장소 구조, 결정 요약, 다음 실행 단계' },
  { path: 'CHANGELOG.md', category: '루트', summary: 'v0.1 → v0.2 기획 변경 이력' },
  { path: 'docs/01_PROJECT_OVERVIEW.md', category: '기획 문서', summary: 'v0.2 확정 결정, 타깃 시청자, MVP 범위' },
  { path: 'docs/02_WORLD_SETTING.md', category: '기획 문서', summary: 'v0.2 세계관 규칙 및 MVP 고정 배경 3종' },
  { path: 'docs/03_CHARACTER_BIBLE.md', category: '기획 문서', summary: 'v0.2 핵심 5인 인덱스 및 확장 후보' },
  { path: 'docs/04_STORY_PLAN.md', category: '기획 문서', summary: 'v0.2 이중 스토리 및 시즌 1 8화 구성' },
  { path: 'docs/05_ANIMATION_GUIDE.md', category: '기획 문서', summary: 'v0.2 파일럿 6종 시트 및 AI 파이프라인' },
  { path: 'docs/06_CONTENT_OPERATION.md', category: '기획 문서', summary: 'v0.2 격주 1편 초기 주기, KPI, 로드맵' },
  { path: 'docs/REVIEW_NOTES_v0.1.md', category: '기획 문서', summary: '초안 검토 의견 및 5대 보완 권고' },
  { path: 'characters/README.md', category: '캐릭터', summary: '캐릭터 폴더 및 파일명 규칙' },
  { path: 'characters/TIGER-001_EMPEROR/CHARACTER_BIBLE.md', category: '캐릭터', summary: '태왕(황제 호랑이) 13항목 바이블' },
  { path: 'characters/TIGER-002_POLITICIAN/CHARACTER_BIBLE.md', category: '캐릭터', summary: '설호(정치 호랑이) 13항목 바이블' },
  { path: 'characters/TIGER-003_TYCOON/CHARACTER_BIBLE.md', category: '캐릭터', summary: '금강(재벌 호랑이) 13항목 바이블' },
  { path: 'characters/TIGER-004_REPORTER/CHARACTER_BIBLE.md', category: '캐릭터', summary: '바론(기자 호랑이) 13항목 바이블' },
  { path: 'characters/TIGER-005_CITIZEN/CHARACTER_BIBLE.md', category: '캐릭터', summary: '민수(시민 호랑이·직장인) 13항목 바이블' },
  { path: 'characters/TIGER-008_CITIZEN_DAD/CHARACTER_BIBLE.md', category: '캐릭터', summary: '박대호(아빠·51세·X세대) 바이블' },
  { path: 'characters/TIGER-009_CITIZEN_MOM/CHARACTER_BIBLE.md', category: '캐릭터', summary: '김미영(엄마·47세·후기 X~초기 M) 바이블' },
  { path: 'characters/TIGER-010_CITIZEN_SON/CHARACTER_BIBLE.md', category: '캐릭터', summary: '박지훈(아들·23세·Z세대) 바이블' },
  { path: 'characters/TIGER-011_CITIZEN_DAUGHTER/CHARACTER_BIBLE.md', category: '캐릭터', summary: '박서아(딸·16세·알파~후기 Z) 바이블' },
  { path: 'episodes/README.md', category: '에피소드', summary: '시즌별 에피소드 폴더 및 관리 규칙' },
  { path: 'episodes/season-01/S01E01_PILOT.md', category: '에피소드', summary: '파일럿 1화 약 60초 7컷 대본 및 연출표' },
  { path: 'production/prompts/SHEET_STYLE_GUIDE_v1.md', category: '템플릿·프롬프트', summary: '파일럿 6종 시트 공통 스타일·프롬프트 템플릿' },
  { path: 'production/templates/CHARACTER_BIBLE_TEMPLATE.md', category: '템플릿·프롬프트', summary: '캐릭터 바이블 13항목 템플릿' },
  { path: 'production/templates/EPISODE_TEMPLATE.md', category: '템플릿·프롬프트', summary: '에피소드 작성 13항목 템플릿' },
  { path: 'production/qa-checklists/PRE_PUBLISH_CHECKLIST.md', category: '템플릿·프롬프트', summary: '사실 확인, 연속성, AI 라이선스 기록표' },
];

export const buildDecisionSummaryMarkdown = (
  selections: Record<string, string>,
): string => {
  const lines = [
    '# TIGER WORLD 착수 결정 기록 (v0.6)',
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
