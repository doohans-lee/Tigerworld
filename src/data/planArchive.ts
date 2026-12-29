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

export interface ReviewFinding {
  id: string;
  number: string;
  priority: '높음' | '보통';
  title: string;
  issue: string;
  action: string;
}

export interface RepoDocEntry {
  path: string;
  category: '루트' | '기획 문서' | '템플릿·검수';
  summary: string;
  sourcePath: string;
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
    recommended: 'C',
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

export const REVIEW_FINDINGS: ReviewFinding[] = [
  {
    id: 'decisions',
    number: '01',
    priority: '높음',
    title: '착수 결정 5항목 선행 확정',
    issue: '12.1~12.5가 모두 미확정이라 세계관·캐릭터·시즌 1 설정이 출발점 제안에 머물러 있습니다.',
    action: '파일럿 전 장르·표현 방식·그래픽 스타일·길이·실존 인물 수위와 타깃 시청자층을 먼저 고정하세요.',
  },
  {
    id: 'cadence',
    number: '02',
    priority: '높음',
    title: '초기 제작 주기 현실화',
    issue: '월~일 1주 1편 루틴은 AI 영상 일관성 재시도, 음성 싱크, 법률 검수 버퍼가 부족합니다.',
    action: '초기 1~2개월은 격주 1편으로 실제 소요 시간을 측정한 뒤 주 1~2편으로 확장하세요.',
  },
  {
    id: 'sheets',
    number: '03',
    priority: '보통',
    title: '파일럿 디자인 시트 경량화',
    issue: '핵심 캐릭터 5명 모두에 10종 시트를 제작하면 초기부터 50장 기준 이미지가 필요합니다.',
    action: '파일럿은 정면·45도·클로즈업·표정 3종(인당 5~6장)으로 축소하고 검증 후 10종으로 확장하세요.',
  },
  {
    id: 'legal',
    number: '04',
    priority: '높음',
    title: '법무·AI 라이선스 검수 기준 실행화',
    issue: '원칙 선언만으로는 공개 전 승인·보류 판정이 어렵고 도구별 상업 이용 확인 기록이 누락되기 쉽습니다.',
    action: '출처 2건 교차 검증, 실존 인물 오인 방지, 도구별 약관 확인일을 PRE_PUBLISH_CHECKLIST.md에 기록하세요.',
  },
  {
    id: 'git',
    number: '05',
    priority: '보통',
    title: '대용량 에셋과 Git 저장소 분리',
    issue: '영상·고해상도 렌더·오디오 파일을 Git 본 저장소에 그대로 올리면 저장소 용량이 빠르게 증가합니다.',
    action: '저장소는 문서·프롬프트·체크리스트 중심으로 운영하고, 미디어 원본은 Git LFS나 외부 스토리지에 분리하세요.',
  },
];

export const REPO_DOCS: RepoDocEntry[] = [
  {
    path: 'README.md',
    category: '루트',
    summary: '저장소 구조 안내, 착수 결정 요약, 에셋 운영 메모',
    sourcePath: '/README.md',
  },
  {
    path: 'docs/01_PROJECT_OVERVIEW.md',
    category: '기획 문서',
    summary: '기획 의도, 핵심 방향, MVP 범위, 착수 결정 사항(12장)',
    sourcePath: '/docs/01_PROJECT_OVERVIEW.md',
  },
  {
    path: 'docs/02_WORLD_SETTING.md',
    category: '기획 문서',
    summary: 'TIGER KINGDOM 기본 설정, 주요 장소 6곳, 운영 원칙',
    sourcePath: '/docs/02_WORLD_SETTING.md',
  },
  {
    path: 'docs/03_CHARACTER_BIBLE.md',
    category: '기획 문서',
    summary: '초기 캐릭터 후보 7종, 종족별 상징 역할, 모티브 원칙',
    sourcePath: '/docs/03_CHARACTER_BIBLE.md',
  },
  {
    path: 'docs/04_STORY_PLAN.md',
    category: '기획 문서',
    summary: '이중 스토리 구조 및 시즌 1 8화 구성안',
    sourcePath: '/docs/04_STORY_PLAN.md',
  },
  {
    path: 'docs/05_ANIMATION_GUIDE.md',
    category: '기획 문서',
    summary: '비주얼 표준화 시트, AI 제작 10단계 파이프라인, 3D 확장 기준',
    sourcePath: '/docs/05_ANIMATION_GUIDE.md',
  },
  {
    path: 'docs/06_CONTENT_OPERATION.md',
    category: '기획 문서',
    summary: '콘텐츠 유형, 주간 운영 주기, KPI, 8단계 로드맵, 리스크',
    sourcePath: '/docs/06_CONTENT_OPERATION.md',
  },
  {
    path: 'docs/REVIEW_NOTES_v0.1.md',
    category: '기획 문서',
    summary: '기획 초안 v0.1 강점 및 제작 착수 전 5대 보완 권고안',
    sourcePath: '/docs/REVIEW_NOTES_v0.1.md',
  },
  {
    path: 'characters/README.md',
    category: '템플릿·검수',
    summary: '캐릭터 폴더 및 이미지·프롬프트 명명 규칙',
    sourcePath: '/characters/README.md',
  },
  {
    path: 'episodes/README.md',
    category: '템플릿·검수',
    summary: '시즌별 에피소드 폴더 및 대본 관리 규칙',
    sourcePath: '/episodes/README.md',
  },
  {
    path: 'production/templates/CHARACTER_BIBLE_TEMPLATE.md',
    category: '템플릿·검수',
    summary: '캐릭터 바이블 13항목 및 파일럿 시트 템플릿',
    sourcePath: '/production/templates/CHARACTER_BIBLE_TEMPLATE.md',
  },
  {
    path: 'production/templates/EPISODE_TEMPLATE.md',
    category: '템플릿·검수',
    summary: '에피소드 작성 13항목 및 컷별 대사 테이블',
    sourcePath: '/production/templates/EPISODE_TEMPLATE.md',
  },
  {
    path: 'production/qa-checklists/PRE_PUBLISH_CHECKLIST.md',
    category: '템플릿·검수',
    summary: '사실 확인, 연속성, AI 상업 이용 조건 기록표',
    sourcePath: '/production/qa-checklists/PRE_PUBLISH_CHECKLIST.md',
  },
];

export const buildDecisionSummaryMarkdown = (
  selections: Record<string, string>,
): string => {
  const lines = [
    '# TIGER WORLD 착수 결정 기록',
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
