import { useState } from 'react';
import { Check, Copy, FileText, FolderTree } from 'lucide-react';
import {
  KICKOFF_DECISIONS,
  REPO_DOCS,
  REVIEW_FINDINGS,
  buildDecisionSummaryMarkdown,
  type RepoDocEntry,
} from './data/planArchive';

type ViewKey = 'review' | 'decisions' | 'structure';

const STORAGE_KEY = 'tiger_world_decisions_v1';

function loadSelections(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewKey>('review');
  const [selections, setSelections] = useState<Record<string, string>>(() =>
    loadSelections(),
  );
  const [docCategory, setDocCategory] = useState<'전체' | RepoDocEntry['category']>('전체');
  const [copied, setCopied] = useState(false);

  const decidedCount = KICKOFF_DECISIONS.filter((d) => Boolean(selections[d.id])).length;

  const handleSelect = (decisionId: string, code: string) => {
    setSelections((prev) => {
      const next = { ...prev, [decisionId]: code };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  };

  const handleApplyRecommended = () => {
    const next: Record<string, string> = {};
    for (const item of KICKOFF_DECISIONS) {
      next[item.id] = item.recommended;
    }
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
      window.localStorage.removeItem(STORAGE_KEY);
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

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F1F3F6] flex flex-col">
      <header className="border-b border-[#232730] bg-[#0F1115]/95 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('review');
            }}
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#F6F7F9] whitespace-nowrap shrink-0"
          >
            TIGER WORLD
          </a>

          <nav className="flex items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => setActiveView('review')}
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                activeView === 'review'
                  ? 'text-[#F6F7F9] border-[#E08B2E]'
                  : 'text-[#9AA2B1] border-transparent hover:text-[#E2E6ED]'
              }`}
            >
              검토 의견
            </button>
            <button
              type="button"
              onClick={() => setActiveView('decisions')}
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                activeView === 'decisions'
                  ? 'text-[#F6F7F9] border-[#E08B2E]'
                  : 'text-[#9AA2B1] border-transparent hover:text-[#E2E6ED]'
              }`}
            >
              착수 결정
            </button>
            <button
              type="button"
              onClick={() => setActiveView('structure')}
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                activeView === 'structure'
                  ? 'text-[#F6F7F9] border-[#E08B2E]'
                  : 'text-[#9AA2B1] border-transparent hover:text-[#E2E6ED]'
              }`}
            >
              저장소 문서
            </button>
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
            v0.1 · 2026-12-29 · 저장소 문서 {REPO_DOCS.length}건 준비 완료 · 착수 결정 {decidedCount}/5
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F6F7F9] leading-tight">
            TIGER WORLD 기획 초안 검토 및 저장소 구조
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#A9B1BF] max-w-2xl leading-relaxed">
            첨부된 프로젝트 기획 초안을 섹션별 문서, 템플릿, 공개 전 검수 체크리스트로 분리했습니다.
            아래 검토 사항을 확인한 뒤 채팅의 GitHub 버튼으로 신규 저장소에 업로드할 수 있습니다.
          </p>
        </section>

        {activeView === 'review' && (
          <section className="py-8" aria-labelledby="review-heading">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <h2 id="review-heading" className="text-lg font-semibold text-[#F6F7F9]">
                  초안 v0.1 핵심 검토 의견
                </h2>
                <p className="text-sm text-[#9AA2B1] mt-1">
                  전체 구조와 리스크 원칙은 탄탄합니다. 파일럿 착수 전 아래 5가지를 우선 보완하면 좋습니다.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('decisions')}
                className="text-xs text-[#E08B2E] hover:text-[#F0AA58] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                착수 결정 체크하기
              </button>
            </div>

            <div className="divide-y divide-[#232730] border-t border-b border-[#232730]">
              {REVIEW_FINDINGS.map((item) => (
                <article
                  key={item.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                >
                  <div className="md:col-span-4">
                    <div className="text-xs font-mono tabular-nums text-[#9AA2B1] mb-1">
                      {item.number} · 우선순위 {item.priority}
                    </div>
                    <h3 className="text-base font-semibold text-[#F1F3F6]">{item.title}</h3>
                  </div>
                  <div className="md:col-span-4 text-sm text-[#A9B1BF] leading-relaxed">
                    {item.issue}
                  </div>
                  <div className="md:col-span-4 text-sm text-[#E5E9F0] leading-relaxed">
                    {item.action}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeView === 'decisions' && (
          <section className="py-8" aria-labelledby="decisions-heading">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 id="decisions-heading" className="text-lg font-semibold text-[#F6F7F9]">
                  12장 착수 결정 사항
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
                  <span>GitHub 업로드 준비 문서 ({filteredDocs.length})</span>
                </h2>
                <p className="text-sm text-[#9AA2B1] mt-1">
                  기획서 10.1장 권장 저장소 구조에 맞춰 분리 생성된 파일 목록입니다.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#161920] border border-[#232730] rounded-md">
                {(['전체', '루트', '기획 문서', '템플릿·검수'] as const).map((cat) => (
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

            <div className="border border-[#232730] rounded-lg overflow-hidden bg-[#14171D]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#232730] text-xs text-[#9AA2B1]">
                    <th className="py-3 px-4 font-medium">경로</th>
                    <th className="py-3 px-4 font-medium hidden sm:table-cell">구분</th>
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
                      <td className="py-3 px-4 text-xs text-[#9AA2B1] hidden sm:table-cell whitespace-nowrap">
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
          <span>문서 버전 v0.1</span>
        </div>
      </footer>
    </div>
  );
}
