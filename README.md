# TIGER WORLD

> 호랑이를 중심으로 한 가상의 동물 세계에서 현실의 인물과 이슈를 창작 캐릭터 및 이야기로 재해석하는 시리즈형 애니메이션 프로젝트

- **문서 버전**: v0.1 (초안 검토 완료)
- **프로젝트 상태**: 초기 기획 (STEP 1 착수 결정 대기)
- **세계관 가칭**: `TIGER KINGDOM`
- **원본 기획서**: [`public/assets/aistudio/TIGER_WORLD_PROJECT_PLAN_cf6a2d29.md`](public/assets/aistudio/TIGER_WORLD_PROJECT_PLAN_cf6a2d29.md)

## 저장소 구조

```text
.
├── README.md
├── docs/
│   ├── 01_PROJECT_OVERVIEW.md     # 프로젝트 개요, 목표, MVP, 착수 결정 사항
│   ├── 02_WORLD_SETTING.md        # 세계관 설정, 주요 장소 6곳, 운영 원칙
│   ├── 03_CHARACTER_BIBLE.md      # 초기 후보 7종, 종족 확장, 바이블 템플릿, 모티브 원칙
│   ├── 04_STORY_PLAN.md           # 이중 스토리 구조, 시즌 1 구성안, 에피소드 템플릿
│   ├── 05_ANIMATION_GUIDE.md      # 비주얼 표준화, AI 제작 파이프라인, 3D 확장 기준
│   ├── 06_CONTENT_OPERATION.md    # 콘텐츠 유형, 운영 주기, KPI, 로드맵, 리스크
│   └── REVIEW_NOTES_v0.1.md       # 초안 v0.1 검토 의견 및 보완 권고안
├── characters/
│   └── README.md                  # 캐릭터 폴더 및 파일명 규칙
├── episodes/
│   └── README.md                  # 에피소드 폴더 및 관리 규칙
└── production/
    ├── templates/
    │   ├── CHARACTER_BIBLE_TEMPLATE.md
    │   └── EPISODE_TEMPLATE.md
    └── qa-checklists/
        └── PRE_PUBLISH_CHECKLIST.md
```

## 착수 시 우선 결정 사항 (요약)

상세 항목은 [`docs/01_PROJECT_OVERVIEW.md`](docs/01_PROJECT_OVERVIEW.md)에서 체크하세요.

- [ ] 12.1 애니메이션 성격 (A/B/C/D)
- [ ] 12.2 캐릭터 표현 방식 (A/B/C)
- [ ] 12.3 그래픽 스타일 (A/B/C/D)
- [ ] 12.4 콘텐츠 길이 (A/B/C/D)
- [ ] 12.5 실제 인물 반영 수준 (A/B/C)

## 자산(대용량 파일) 운영 메모

- 고해상도 이미지, 영상(`.mp4`, `.mov`), 오디오(`.wav`) 등 대용량 에셋은 Git 본 저장소 대신 Git LFS 또는 외부 클라우드 스토리지에 보관하고, 이 저장소에는 문서·프롬프트·검수 체크리스트·메타데이터 중심으로 관리하는 것을 권장합니다.
