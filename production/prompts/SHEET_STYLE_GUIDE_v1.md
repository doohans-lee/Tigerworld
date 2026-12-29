# 파일럿 캐릭터 시트 스타일 & 프롬프트 표준 (v1)

- **적용 대상**: 핵심 5인 (`TIGER-001`~`TIGER-005`) 파일럿 경량 시트 6종
- **파일명 규칙**: `CHARACTERID_VIEW_VERSION` (예: `TIGER-001_FRONT_v1.png`)

## 1. 공통 그래픽 톤 (12.3 B 기준 · 따뜻한 3D 통일)

- **스타일**: 귀엽고 아기자기한 따뜻한 3D 애니메이션 (부드러운 플러시 털 질감, 맑고 큰 눈, 자연스러운 섬유 의상 디테일, 친근한 표정)
- **배경**: 따뜻한 단색 라이트 그레이 (`#E6E4E0`) — 엄마·아빠 3D 기준 영상 톤과 조화 및 시트 비교 최적화
- **조명**: 부드럽고 따뜻한 스튜디오 확산광 (강한 역광·렌즈플레어 제외)
- **금지**: 타 유명 애니메이션 IP/작가 화풍 복제, 실존 인물 얼굴 유사 묘사, 브랜드 상표 노출

## 2. 공통 프롬프트 템플릿

```text
[STYLE] Charming warm 3D animated family film character sheet, soft plush fur groom with subtle individual strands, expressive friendly glossy eyes, rich woven fabric textures, soft warm studio diffuse lighting, clean neutral warm light-gray backdrop (#E6E4E0), no text, no watermark.
[CHARACTER] {CHARACTER_ID} - anthropomorphic tiger, {AGE_BUILD}, {FUR_AND_STRIPE_LOCK}, wearing {OUTFIT_LOCK}, holding {PROP_LOCK}.
[VIEW] {VIEW_SPEC: full body front view / 45-degree three-quarter full body / close-up head portrait / neutral / smiling / angry expression}.
[CONSISTENCY] Keep exact stripe pattern, eye shape, fur palette, clothing silhouette across all sheets. Match warm 3D rendering quality of Dad (TIGER-008) and Mom (TIGER-009) reference videos.
```

## 3. 뷰별 체크 기준 (인당 6종)

| 순서 | 코드 | 용도 | 합격 기준 |
| --- | --- | --- | --- |
| 1 | `FRONT_v1` | 정면 기준 | 키·어깨·소품 비율이 명확하고 좌우 대칭 오류가 없음 |
| 2 | `THREEQUARTER_v1` | 대화/연기 주 컷 | 실제 쇼츠에서 가장 많이 쓰이는 45도 구도 유지 |
| 3 | `CLOSEUP_v1` | 감정 리액션 컷 | 눈 모양, 이마/볼 줄무늬가 정면과 일치 |
| 4 | `NEUTRAL_v1` | 기본 대기 컷 | 캐릭터 기본 성격(권위/피곤/냉정 등)이 읽힘 |
| 5 | `SMILE_v1` | 풍자/반전 컷 | 캐릭터별 고유한 미소 톤(체면/능글/자신만만/특종/소소함) |
| 6 | `ANGRY_v1` | 갈등 클라이맥스 | 과장되면서도 얼굴 비율이 무너지지 않음 |
