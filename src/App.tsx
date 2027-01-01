import { useState } from 'react';
import { Check, Copy, FileText, FolderTree } from 'lucide-react';
import {
  CORE_CHARACTERS,
  DEFAULT_DECISIONS,
  KICKOFF_DECISIONS,
  MVP_LOCATIONS,
  PILOT_CUTS,
  REPO_DOCS,
  ROADMAP_STEPS,
  buildDecisionSummaryMarkdown,
  type RepoDocEntry,
} from './data/planArchive';

type ViewKey = 'overview' | 'characters' | 'pilot' | 'decisions' | 'structure';

const STORAGE_KEY = 'tiger_world_decisions_v3';

function loadSelections(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_DECISIONS };
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : { ...DEFAULT_DECISIONS };
  } catch {
    return { ...DEFAULT_DECISIONS };
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewKey>('overview');
  const [selections, setSelections] = useState<Record<string, string>>(() =>
    loadSelections(),
  );
  const [selectedCharId, setSelectedCharId] = useState<string>('TIGER-001');
  const [charGroup, setCharGroup] = useState<'전체' | '핵심 5인' | '소시민 가족'>('전체');
  const [docCategory, setDocCategory] = useState<'전체' | RepoDocEntry['category']>('전체');
  const [copied, setCopied] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const decidedCount = KICKOFF_DECISIONS.filter((d) => Boolean(selections[d.id])).length;
  const completedSteps = ROADMAP_STEPS.filter((s) => s.status === '완료').length;
  const filteredChars =
    charGroup === '전체'
      ? CORE_CHARACTERS
      : CORE_CHARACTERS.filter((c) => c.group === charGroup);
  const selectedChar =
    filteredChars.find((c) => c.id === selectedCharId) ??
    filteredChars[0] ??
    CORE_CHARACTERS[0];

  const handleSelect = (decisionId: string, code: string) => {
    setSelections((prev) => {
      const next = { ...prev, [decisionId]: code };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleApplyRecommended = () => {
    const next = { ...DEFAULT_DECISIONS };
    setSelections(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetDecisions = () => {
    setSelections({});
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({}));
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyMarkdown = async () => {
    const text = buildDecisionSummaryMarkdown(selections);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const filteredDocs =
    docCategory === '전체'
      ? REPO_DOCS
      : REPO_DOCS.filter((doc) => doc.category === docCategory);

  const navItems: Array<{ key: ViewKey; label: string }> = [
    { key: 'overview', label: '진행 현황' },
    { key: 'characters', label: '캐릭터' },
    { key: 'pilot', label: '파일럿 대본' },
    { key: 'decisions', label: '착수 결정' },
    { key: 'structure', label: '저장소 문서' },
  ];

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F1F3F6] flex flex-col">
      <header className="border-b border-[#232730] bg-[#0F1115]/95 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('overview');
            }}
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#F6F7F9] whitespace-nowrap shrink-0"
          >
            TIGER WORLD
          </a>

          <nav className="flex items-center gap-5 overflow-x-auto text-sm">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveView(item.key)}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                  activeView === item.key
                    ? 'text-[#F6F7F9] border-[#E08B2E]'
                    : 'text-[#9AA2B1] border-transparent hover:text-[#E2E6ED]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="px-4 py-2 text-xs font-medium bg-[#E08B2E] text-[#14110D] rounded-md hover:bg-[#EA9A40] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '복사됨' : '결정안 복사'}</span>
          </button>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-6 py-10">
        <section className="pb-8 border-b border-[#232730]">
          <p className="text-xs text-[#9AA2B1] font-mono tabular-nums mb-3">
            v0.7 · 2027-01-02 · 로드맵 {completedSteps}/{ROADMAP_STEPS.length} 완료 · 캐릭터 {CORE_CHARACTERS.length}인 · 문서 {REPO_DOCS.length}건 · 착수 결정 {decidedCount}/5
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F6F7F9] leading-tight">
            TIGER WORLD 제작 착수 설계
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#A9B1BF] max-w-3xl leading-relaxed">
            핵심 5인과 아들(박지훈)을 엄마·아빠 기준 영상과 같은 따뜻한 3D 화풍(12.3 B)으로 통일했습니다. 딸(박서아) 3D 기준 이미지 1건만 다음 단계에서 추가하면 전체 9인 화풍 정렬이 마무리됩니다.
          </p>
        </section>

        {activeView === 'overview' && (
          <section className="py-8 flex flex-col gap-10" aria-labelledby="roadmap-heading">
            <div>
              <div className="flex items-end justify-between gap-4 mb-5">
                <h2 id="roadmap-heading" className="text-lg font-semibold text-[#F6F7F9]">
                  단계별 진행 현황
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveView('pilot')}
                  className="text-xs text-[#E08B2E] hover:text-[#F0AA58] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  S01E01 대본 보기
                </button>
              </div>
              <div className="divide-y divide-[#232730] border-t border-b border-[#232730]">
                {ROADMAP_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
                  >
                    <span className="md:col-span-2 font-mono text-xs text-[#9AA2B1] tabular-nums">
                      {item.step} · {item.status}
                    </span>
                    <span className="md:col-span-4 text-sm font-semibold text-[#F1F3F6]">
                      {item.title}
                    </span>
                    <span className="md:col-span-6 text-sm text-[#A9B1BF]">
                      {item.summary}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between gap-4 mb-4">
                <h2 className="text-lg font-semibold text-[#F6F7F9]">
                  핵심 캐릭터 5인 기준 이미지 (3D)
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setCharGroup('핵심 5인');
                    setActiveView('characters');
                  }}
                  className="text-xs text-[#E08B2E] hover:text-[#F0AA58] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  바이블 전체 보기
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {CORE_CHARACTERS.filter((c) => c.group === '핵심 5인').map((char) => (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => {
                      setCharGroup('핵심 5인');
                      setSelectedCharId(char.id);
                      setActiveView('characters');
                    }}
                    className="group text-left border border-[#232730] bg-[#14171D] rounded-lg overflow-hidden hover:border-[#E08B2E] transition-colors cursor-pointer"
                  >
                    <div className="aspect-[3/4] bg-[#E6E4E0] overflow-hidden">
                      {char.image && !brokenImages[char.id] ? (
                        <img
                          src={char.image}
                          alt={`${char.name} (${char.role}) 정면 기준 이미지`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [char.id]: true }))
                          }
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-200"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#1C2029] text-xs font-mono text-[#9AA2B1]">
                          {char.id}
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <div className="font-mono text-[11px] text-[#9AA2B1] tabular-nums">
                        {char.id}
                      </div>
                      <div className="text-sm font-semibold text-[#F1F3F6] mt-0.5">
                        {char.name}
                      </div>
                      <div className="text-xs text-[#9AA2B1] truncate mt-0.5">
                        {char.role.split(' · ')[0]}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between gap-4 mb-4">
                <h2 className="text-lg font-semibold text-[#F6F7F9]">
                  소시민 가족 기준 자료 (3D 영상 · 이미지)
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setCharGroup('소시민 가족');
                    setSelectedCharId('TIGER-008');
                    setActiveView('characters');
                  }}
                  className="text-xs text-[#E08B2E] hover:text-[#F0AA58] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  가족 바이블 보기
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CORE_CHARACTERS.filter((c) => c.group === '소시민 가족').map((char) => (
                  <div
                    key={char.id}
                    className="border border-[#232730] bg-[#14171D] rounded-lg overflow-hidden flex flex-col hover:border-[#3A4150] transition-colors"
                  >
                    {char.video ? (
                      <div className="w-full aspect-[3/4] shrink-0 bg-[#0F1115] overflow-hidden">
                        <video
                          src={`${char.video}#t=0.5`}
                          controls
                          muted
                          loop
                          playsInline
                          preload="auto"
                          aria-label={`${char.name} 3D 기준 영상`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : char.image && !brokenImages[char.id] ? (
                      <button
                        type="button"
                        onClick={() => {
                          setCharGroup('소시민 가족');
                          setSelectedCharId(char.id);
                          setActiveView('characters');
                        }}
                        className="w-full aspect-[3/4] shrink-0 bg-[#E6E4E0] overflow-hidden block cursor-pointer group"
                      >
                        <img
                          src={char.image}
                          alt={`${char.name} 3D 정면 기준 이미지`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [char.id]: true }))
                          }
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-200"
                        />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setCharGroup('소시민 가족');
                          setSelectedCharId(char.id);
                          setActiveView('characters');
                        }}
                        className="w-full aspect-[3/4] shrink-0 bg-[#1A1E26] border-b border-dashed border-[#2F3542] flex flex-col items-center justify-center text-center px-5 cursor-pointer hover:bg-[#1E232D] transition-colors"
                      >
                        <span className="font-mono text-xs text-[#E08B2E] tabular-nums">
                          {char.id}
                        </span>
                        <span className="text-sm font-medium text-[#E5E9F0] mt-2">
                          3D 이미지 대기
                        </span>
                        <span className="text-xs text-[#858E9E] mt-1 leading-relaxed">
                          다음 요청에서
                          <br />
                          맞춤 생성 예정
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setCharGroup('소시민 가족');
                        setSelectedCharId(char.id);
                        setActiveView('characters');
                      }}
                      className="w-full p-3.5 text-left hover:bg-[#191D26] transition-colors cursor-pointer flex-1"
                    >
                      <div className="font-mono text-[11px] text-[#9AA2B1] tabular-nums">
                        {char.id} · {char.ageGen}
                      </div>
                      <div className="text-sm font-semibold text-[#F1F3F6] mt-0.5">
                        {char.name}
                      </div>
                      <div className="text-xs text-[#9AA2B1] mt-0.5 truncate">
                        {char.role.split(' · ')[0]} ·{' '}
                        {char.video ? '3D 기준 영상' : char.image ? '3D 기준 이미지' : '제작 대기'}
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[#F6F7F9] mb-4">
                MVP 고정 배경 3종
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {MVP_LOCATIONS.map((loc) => (
                  <div
                    key={loc.code}
                    className="border border-[#232730] bg-[#14171D] rounded-lg p-5"
                  >
                    <div className="font-mono text-xs text-[#9AA2B1] mb-1 tabular-nums">
                      {loc.code} · {loc.tone}
                    </div>
                    <h3 className="text-base font-semibold text-[#F1F3F6]">{loc.name}</h3>
                    <p className="text-sm text-[#A9B1BF] mt-2 leading-relaxed">{loc.use}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeView === 'characters' && (
          <section className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6" aria-labelledby="characters-heading">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 id="characters-heading" className="text-lg font-semibold text-[#F6F7F9]">
                  캐릭터 ({filteredChars.length})
                </h2>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#161920] border border-[#232730] rounded-md">
                {(['전체', '핵심 5인', '소시민 가족'] as const).map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setCharGroup(grp)}
                    className={`flex-1 px-2 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      charGroup === grp
                        ? 'bg-[#262B36] text-[#F6F7F9]'
                        : 'text-[#9AA2B1] hover:text-[#E2E6ED]'
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2 max-h-[560px] overflow-y-auto pr-1">
                {filteredChars.map((char) => {
                  const active = char.id === selectedChar.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => setSelectedCharId(char.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#E08B2E] bg-[#171B24] text-[#F6F7F9]'
                          : 'border-[#232730] bg-[#14171D] text-[#B8C0CC] hover:border-[#3A4150]'
                      }`}
                    >
                      <div className="font-mono text-xs text-[#9AA2B1] tabular-nums">
                        {char.id} · {char.group}{char.ageGen ? ` · ${char.ageGen}` : ''}
                      </div>
                      <div className="text-sm font-semibold mt-0.5">{char.name}</div>
                      <div className="text-xs text-[#9AA2B1] mt-0.5">{char.role}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <article className="lg:col-span-8 border border-[#232730] bg-[#14171D] rounded-lg p-6">
              <div className="pb-5 border-b border-[#232730] flex flex-col sm:flex-row gap-5 items-start">
                {selectedChar.video ? (
                  <div className="w-full sm:w-44 aspect-[9/16] rounded-md overflow-hidden bg-[#0F1115] border border-[#232730] shrink-0">
                    <video
                      src={`${selectedChar.video}#t=0.5`}
                      controls
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label={`${selectedChar.name} 3D 기준 영상`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : selectedChar.image && !brokenImages[selectedChar.id] ? (
                  <div className="w-full sm:w-44 aspect-[3/4] rounded-md overflow-hidden bg-[#E6E4E0] shrink-0">
                    <img
                      src={selectedChar.image}
                      alt={`${selectedChar.name} 정면 기준 이미지`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [selectedChar.id]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="w-full sm:w-44 aspect-[3/4] rounded-md bg-[#1C2029] border border-[#232730] flex flex-col items-center justify-center text-center px-3 shrink-0">
                    <span className="font-mono text-xs text-[#9AA2B1]">{selectedChar.id}</span>
                    <span className="text-xs text-[#7E8799] mt-1">기준 자료 대기</span>
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-[#9AA2B1] tabular-nums">
                    {selectedChar.id} · {selectedChar.code}{selectedChar.ageGen ? ` · ${selectedChar.ageGen}` : ''}
                  </div>
                  <h3 className="text-2xl font-semibold text-[#F6F7F9] mt-1">
                    {selectedChar.name}
                  </h3>
                  <p className="text-sm text-[#A9B1BF] mt-1">{selectedChar.role}</p>
                  <p className="text-xs text-[#858E9E] mt-3 leading-relaxed">
                    {selectedChar.video
                      ? '3D 애니메이션 기준 영상 등록 완료 · 외형/의상/행동 습관이 영상 기준으로 동기화되었습니다.'
                      : selectedChar.image
                        ? '따뜻한 3D 정면 기준 이미지(FRONT_v1) 생성 완료 · 표정 및 다각도 시트 확장 가능'
                        : '바이블 텍스트 설계 완료 · 따뜻한 3D 기준 이미지 생성 대기'}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#232730] text-sm mt-2">
                {[
                  ...(selectedChar.genTraits ? [['최근 세대 특징', selectedChar.genTraits]] : []),
                  ['핵심 성격', selectedChar.traits],
                  ['욕망·목표', selectedChar.desire],
                  ['약점·결함', selectedChar.flaw],
                  ['외형', selectedChar.appearance],
                  ['의상·소품', selectedChar.outfit],
                  ['말투', selectedChar.speech],
                  ['행동 습관', selectedChar.habit],
                  ['관계', selectedChar.relation],
                  ['금지 요소', selectedChar.guardrail],
                ].map(([label, value]) => (
                  <div key={label} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <dt className="sm:col-span-3 text-[#9AA2B1]">{label}</dt>
                    <dd className="sm:col-span-9 text-[#E5E9F0] leading-relaxed">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </section>
        )}

        {activeView === 'pilot' && (
          <section className="py-8" aria-labelledby="pilot-heading">
            <div className="mb-6">
              <p className="font-mono text-xs text-[#9AA2B1] tabular-nums mb-1">
                S01E01 · 약 40~45초 · 9:16 쇼츠 · v2 리부트 대본 확정
              </p>
              <h2 id="pilot-heading" className="text-lg font-semibold text-[#F6F7F9]">
                호랑이 왕국의 탄생 — &quot;컵만 줄었다&quot;
              </h2>
              <p className="text-sm text-[#A9B1BF] mt-1">
                원본 파일: <span className="font-mono text-xs">episodes/season-01/S01E01_PILOT.md</span>
              </p>
            </div>

            <div className="border border-[#232730] rounded-lg overflow-x-auto bg-[#14171D]">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#232730] text-xs text-[#9AA2B1]">
                    <th className="py-3 px-4 font-medium">컷</th>
                    <th className="py-3 px-4 font-medium">시간</th>
                    <th className="py-3 px-4 font-medium">장소</th>
                    <th className="py-3 px-4 font-medium">화자</th>
                    <th className="py-3 px-4 font-medium">대사 / 연출</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#232730] text-sm align-top">
                  {PILOT_CUTS.map((cut) => (
                    <tr key={cut.cut} className="hover:bg-[#191D26] transition-colors">
                      <td className="py-3.5 px-4 font-mono text-xs text-[#E08B2E] tabular-nums whitespace-nowrap">
                        CUT {cut.cut}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#9AA2B1] tabular-nums whitespace-nowrap">
                        {cut.time}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#B8C0CC] whitespace-nowrap">
                        {cut.location}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#F1F3F6] whitespace-nowrap">
                        {cut.speaker}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-[#F1F3F6] leading-relaxed">{cut.dialogue}</div>
                        <div className="text-xs text-[#9AA2B1] mt-1 leading-relaxed">{cut.direction}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeView === 'decisions' && (
          <section className="py-8" aria-labelledby="decisions-heading">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 id="decisions-heading" className="text-lg font-semibold text-[#F6F7F9]">
                  12장 착수 결정 사항 (v0.7 따뜻한 3D · 리뷰 반영)
                </h2>
                <p className="text-sm text-[#9AA2B1] mt-1 tabular-nums">
                  현재 {decidedCount} / {KICKOFF_DECISIONS.length} 항목 선택됨. 우측 상단 버튼으로 마크다운 요약본을 복사할 수 있습니다.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleApplyRecommended}
                  className="px-3.5 py-2 text-xs font-medium bg-[#1C2029] text-[#F1F3F6] border border-[#2F3542] rounded-md hover:border-[#E08B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  권장안 일괄 적용
                </button>
                <button
                  type="button"
                  onClick={handleResetDecisions}
                  className="px-3.5 py-2 text-xs font-medium text-[#9AA2B1] hover:text-[#F1F3F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  초기화
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {KICKOFF_DECISIONS.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#232730] bg-[#14171D] rounded-lg p-5 flex flex-col gap-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-base font-semibold text-[#F1F3F6]">
                      <span className="font-mono text-xs text-[#9AA2B1] mr-2 tabular-nums">
                        {item.number}
                      </span>
                      {item.title}
                    </h3>
                    <span className="text-xs text-[#9AA2B1] whitespace-nowrap shrink-0">
                      권장 {item.recommended}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    {item.options.map((opt) => {
                      const active = selections[item.id] === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => handleSelect(item.id, opt.code)}
                          aria-pressed={active}
                          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                            active
                              ? 'border-[#E08B2E] bg-[#E08B2E]/10 text-[#F6F7F9]'
                              : 'border-[#232730] bg-[#0F1115] text-[#B8C0CC] hover:border-[#3A4150] hover:text-[#F1F3F6]'
                          }`}
                        >
                          <span>
                            <span className="font-mono text-xs mr-2 text-[#9AA2B1]">
                              {opt.code}.
                            </span>
                            {opt.label}
                          </span>
                          {active && <Check className="w-4 h-4 text-[#E08B2E] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeView === 'structure' && (
          <section className="py-8" aria-labelledby="structure-heading">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h2 id="structure-heading" className="text-lg font-semibold text-[#F6F7F9] flex items-center gap-2">
                  <FolderTree className="w-4 h-4 text-[#E08B2E]" />
                  <span>저장소 문서 목록 ({filteredDocs.length})</span>
                </h2>
                <p className="text-sm text-[#9AA2B1] mt-1">
                  GitHub 동기화 시 반영되는 전체 v0.7 문서 구조입니다.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#161920] border border-[#232730] rounded-md overflow-x-auto">
                {(['전체', '루트', '기획 문서', '캐릭터', '에피소드', '템플릿·프롬프트'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDocCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      docCategory === cat
                        ? 'bg-[#262B36] text-[#F6F7F9]'
                        : 'text-[#9AA2B1] hover:text-[#E2E6ED]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-[#232730] rounded-lg overflow-x-auto bg-[#14171D]">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#232730] text-xs text-[#9AA2B1]">
                    <th className="py-3 px-4 font-medium">경로</th>
                    <th className="py-3 px-4 font-medium">구분</th>
                    <th className="py-3 px-4 font-medium">내용</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#232730] text-sm">
                  {filteredDocs.map((doc) => (
                    <tr key={doc.path} className="hover:bg-[#191D26] transition-colors">
                      <td className="py-3 px-4 font-mono text-xs text-[#F1F3F6] whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-[#E08B2E] shrink-0" />
                          {doc.path}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#9AA2B1] whitespace-nowrap">
                        {doc.category}
                      </td>
                      <td className="py-3 px-4 text-[#B8C0CC]">{doc.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[#232730] py-5">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#858E9E]">
          <span>TIGER WORLD · 원본 초안 경로: public/assets/aistudio/TIGER_WORLD_PROJECT_PLAN_cf6a2d29.md</span>
          <span>문서 버전 v0.7</span>
        </div>
      </footer>
    </div>
  );
}
