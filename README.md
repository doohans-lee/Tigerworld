# TIGER WORLD

> 호랑이를 중심으로 한 가상의 동물 세계(`TIGER KINGDOM`)에서 현실의 인물과 이슈를 입체적인 창작 캐릭터와 연속 서사로 재해석하는 시리즈형 3D 애니메이션 프로젝트

- **문서 버전**: v0.7 (투자 검토 리뷰 5단계 반영 · 권력 구조·캐릭터 입체화·시즌 1 스토리 바이블·S01E01 v2 리부트)
- **프로젝트 상태**: STEP 1~5 완료 · 핵심 5인 6종 시트 30장 완료(Git LFS) · S01E01 1차 시범 파일럿(v1/v2) 아카이브 완료 · v0.7 스토리 바이블 기준 S01E01 v2 대본 확정
- **세계관**: `TIGER KINGDOM`
- **변경 이력**: [`CHANGELOG.md`](CHANGELOG.md)
- **투자 검토 리뷰**: [`docs/REVIEW_NOTES_v0.7.md`](docs/REVIEW_NOTES_v0.7.md) (종합 8.0/10 · 5대 보완안 반영 완료)
- **원본 기획서**: [`public/assets/aistudio/TIGER_WORLD_PROJECT_PLAN_cf6a2d29.md`](public/assets/aistudio/TIGER_WORLD_PROJECT_PLAN_cf6a2d29.md)

## 저장소 구조

```text
.
├── README.md
├── CHANGELOG.md
├── docs/
│   ├── 01_PROJECT_OVERVIEW.md     # v0.7 확정 결정, 타깃, MVP 범위 및 현황
│   ├── 02_WORLD_SETTING.md        # v0.7 세계관 규칙, 권력·견제 5대 구조, MVP 배경
│   ├── 03_CHARACTER_BIBLE.md      # v0.7 핵심 5인 입체화 + 민수/가족 역할 분리표
│   ├── 04_STORY_PLAN.md           # v0.7 포맷 3분리 및 시즌 1 8화 연결 구조
│   ├── 05_ANIMATION_GUIDE.md      # v0.7 6종 시트 완료 현황 및 AI 제작 파이프라인
│   ├── 06_CONTENT_OPERATION.md    # v0.7 포맷 3분리 운영, 격주 1편 주기, KPI, 로드맵
│   ├── REVIEW_NOTES_v0.1.md       # 초안 검토 노트 (v0.1)
│   └── REVIEW_NOTES_v0.7.md       # 투자 검토 리뷰 노트 (v0.7, 8.0/10)
├── characters/
│   ├── README.md
│   ├── TIGER-001_EMPEROR/         # 태왕 바이블 + 5종 시트 PNG (Git LFS)
│   ├── TIGER-002_POLITICIAN/      # 설호 바이블 + 5종 시트 PNG (Git LFS)
│   ├── TIGER-003_TYCOON/          # 금강 바이블 + 5종 시트 PNG (Git LFS)
│   ├── TIGER-004_REPORTER/        # 바론 바이블 + 5종 시트 PNG (Git LFS)
│   ├── TIGER-005_CITIZEN/         # 민수 바이블 + 5종 시트 PNG (Git LFS)
│   ├── TIGER-008_CITIZEN_DAD/     # 박대호 바이블 (3D 기준 영상 보유)
│   ├── TIGER-009_CITIZEN_MOM/     # 김미영 바이블 (3D 기준 영상 보유)
│   ├── TIGER-010_CITIZEN_SON/     # 박지훈 바이블 (3D 정면 이미지 보유)
│   └── TIGER-011_CITIZEN_DAUGHTER/# 박서아 바이블 (3D 정면 이미지 대기)
├── episodes/
│   ├── README.md
│   └── season-01/
│       ├── SEASON1_STORY_BIBLE.md # v0.7 시즌 1 전체 스토리 바이블 (8화 연결)
│       ├── S01E01_PILOT.md        # v0.7 S01E01 대본 리부트 (v2, 40~45초)
│       └── S01E01/                # 1차 시범 파일럿 v1/v2 MP4·클립 아카이브 (Git LFS)
└── production/
    ├── prompts/SHEET_STYLE_GUIDE_v1.md
    ├── templates/CHARACTER_BIBLE_TEMPLATE.md
    ├── templates/EPISODE_TEMPLATE.md
    └── qa-checklists/PRE_PUBLISH_CHECKLIST.md
```

## 제작 자산 현황 (v0.7 동기화)

- **핵심 5인 (`TIGER-001`~`005`)**: 따뜻한 3D 화풍 6종 시트 **30장 완료** (정면 기준 3D 이미지 5장 `src/assets/images/tiger_001~005_*_3d_*.jpg` + 45도/클로즈업/기본·웃음·화남 25장 `characters/TIGER-001~005/*_v1.png` Git LFS 등록 완료).
- **소시민 가족 4인 (`TIGER-008`~`011`)**: `박대호(008)`·`김미영(009)` 3D 기준 영상 2건(`public/assets/aistudio/`), `박지훈(010)` 3D 정면 이미지 1장(`src/assets/images/tiger_010_son_3d_*.jpg`) 보유. `박서아(011)` 3D 정면 이미지 및 가족 6종 시트 확장은 다음 단계 대기.
- **확장 예약 (`TIGER-006` 투자 호랑이 · `TIGER-007` 스타 호랑이)**: 시즌 1 중반 이후 투입 예약 유지.
- **파일럿 영상 (`S01E01`)**: 1차 시범 파일럿 테스트 영상 v1(`S01E01_호랑이왕국의탄생.mp4`, 59.36초) 및 v2(`S01E01_호랑이왕국의탄생_v2.mp4`, 45.40초, Veo 3.1 립싱크)는 `episodes/season-01/S01E01/`에 아카이브 보존. 현재 `v0.7` 스토리 바이블 기준의 **S01E01 v2 대본 리부트("컵만 줄었다", 40~45초, 핵심 3인 집중)** 확정.

## 착수 결정 요약

- **12.1 애니메이션 성격**: `D` (풍자 + 코미디 + 판타지 이슈 반영 혼합)
- **12.2 캐릭터 표현 방식**: `B` (호랑이 중심 다양한 동물 활용)
- **12.3 그래픽 스타일**: `B` (귀엽고 아기자기한 3D 캐릭터 · 따뜻한 3D 통일)
- **12.4 콘텐츠 길이**: `A` (30초~1분 쇼츠 중심 · 포맷 3분리 운영)
- **12.5 실제 인물 반영 수준**: `B` (특징 참고, 가상 캐릭터로 재창작)

## 다음 실행 단계

1. AI 도구(이미지·영상·음성·음악) 상업 이용 약관 확인일을 `production/qa-checklists/PRE_PUBLISH_CHECKLIST.md`에 기록
2. `TIGER-011 박서아` 3D 정면 기준 이미지 생성 및 소시민 가족 4인 시트 확장
3. 리부트된 `episodes/season-01/S01E01_PILOT.md` (v2 대본) 기반 본편 제작 및 `S01E02` 대본 착수(격주 1편 주기)
