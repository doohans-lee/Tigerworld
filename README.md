# TIGER WORLD

> 호랑이를 중심으로 한 가상의 동물 세계에서 현실의 인물과 이슈를 창작 캐릭터 및 이야기로 재해석하는 시리즈형 애니메이션 프로젝트

- **문서 버전**: v0.6 (핵심 5인·아들 따뜻한 3D 이미지 교체 완료 · 엄마/아빠 3D 영상 · 딸 1건 대기)
- **프로젝트 상태**: STEP 4(따뜻한 3D 화풍 `12.3 B` 확정 · 딸 기준 이미지 및 표정 시트 확장) 진행 중
- **세계관**: `TIGER KINGDOM`
- **변경 이력**: [`CHANGELOG.md`](CHANGELOG.md)
- **원본 기획서**: [`public/assets/aistudio/TIGER_WORLD_PROJECT_PLAN_cf6a2d29.md`](public/assets/aistudio/TIGER_WORLD_PROJECT_PLAN_cf6a2d29.md)

## 저장소 구조

```text
.
├── README.md
├── CHANGELOG.md
├── docs/
│   ├── 01_PROJECT_OVERVIEW.md     # 확정 결정, 타깃, MVP 범위
│   ├── 02_WORLD_SETTING.md        # 세계관 규칙 및 MVP 배경 3종
│   ├── 03_CHARACTER_BIBLE.md      # 핵심 5인 + 소시민 가족 4인 인덱스
│   ├── 04_STORY_PLAN.md           # 이중 스토리 및 시즌 1 8화 구성
│   ├── 05_ANIMATION_GUIDE.md      # 파일럿 6종 시트 및 AI 파이프라인
│   ├── 06_CONTENT_OPERATION.md    # 격주 1편 초기 주기, KPI, 로드맵
│   └── REVIEW_NOTES_v0.1.md       # 초안 검토 노트
├── characters/
│   ├── README.md
│   ├── TIGER-001_EMPEROR/CHARACTER_BIBLE.md
│   ├── TIGER-002_POLITICIAN/CHARACTER_BIBLE.md
│   ├── TIGER-003_TYCOON/CHARACTER_BIBLE.md
│   ├── TIGER-004_REPORTER/CHARACTER_BIBLE.md
│   ├── TIGER-005_CITIZEN/CHARACTER_BIBLE.md
│   ├── TIGER-008_CITIZEN_DAD/CHARACTER_BIBLE.md
│   ├── TIGER-009_CITIZEN_MOM/CHARACTER_BIBLE.md
│   ├── TIGER-010_CITIZEN_SON/CHARACTER_BIBLE.md
│   └── TIGER-011_CITIZEN_DAUGHTER/CHARACTER_BIBLE.md
├── episodes/
│   ├── README.md
│   └── season-01/S01E01_PILOT.md
└── production/
    ├── prompts/SHEET_STYLE_GUIDE_v1.md
    ├── templates/CHARACTER_BIBLE_TEMPLATE.md
    ├── templates/EPISODE_TEMPLATE.md
    └── qa-checklists/PRE_PUBLISH_CHECKLIST.md
```

## 착수 결정 요약

- **12.1 애니메이션 성격**: `D` (풍자 + 코미디 + 판타지 이슈 반영 혼합)
- **12.2 캐릭터 표현 방식**: `B` (호랑이 중심 다양한 동물 활용)
- **12.3 그래픽 스타일**: `B` (귀엽고 아기자기한 3D 캐릭터 · 따뜻한 3D 통일)
- **12.4 콘텐츠 길이**: `A` (30초~1분 쇼츠 중심)
- **12.5 실제 인물 반영 수준**: `B` (특징 참고, 가상 캐릭터로 재창작)

## 다음 실행 단계

1. 이미지·영상·음성·음악 AI 도구 확정 및 `production/qa-checklists/PRE_PUBLISH_CHECKLIST.md`에 상업 이용 확인일 기록
2. `production/prompts/SHEET_STYLE_GUIDE_v1.md` 기준으로 핵심 5인 및 소시민 가족 4인 시트 제작
3. `episodes/season-01/S01E01_PILOT.md` 기반 약 60초 파일럿 영상 제작 및 피드백
