import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Database,
  Link2,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  AI_PILLARS,
  AUDIT_TRACE_SCENARIOS,
  RAG_BENCHMARK_SCENARIOS,
  type AiPillar,
} from '../data/portfolioData';

function PillarIcon({ icon }: { icon: AiPillar['icon'] }) {
  switch (icon) {
    case 'terminal':
      return <Terminal className="w-5 h-5" />;
    case 'workflow':
      return <ArrowLeftRight className="w-5 h-5" />;
    case 'database':
      return <Database className="w-5 h-5" />;
    case 'link':
      return <Link2 className="w-5 h-5" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" />;
  }
}

export function AiAgentsSection() {
  const [selectedAuditId, setSelectedAuditId] = useState(AUDIT_TRACE_SCENARIOS[0].id);
  const [visibleLines, setVisibleLines] = useState<number>(4);
  const [isReplaying, setIsReplaying] = useState(false);

  const [selectedRagId, setSelectedRagId] = useState(RAG_BENCHMARK_SCENARIOS[0].id);

  const activeAudit =
    AUDIT_TRACE_SCENARIOS.find((s) => s.id === selectedAuditId) ?? AUDIT_TRACE_SCENARIOS[0];
  const activeRag =
    RAG_BENCHMARK_SCENARIOS.find((s) => s.id === selectedRagId) ?? RAG_BENCHMARK_SCENARIOS[0];

  useEffect(() => {
    if (!isReplaying) return;
    setVisibleLines(1);
    let step = 1;
    const timer = window.setInterval(() => {
      step += 1;
      setVisibleLines(step);
      if (step >= activeAudit.lines.length) {
        window.clearInterval(timer);
        setIsReplaying(false);
      }
    }, 320);
    return () => window.clearInterval(timer);
  }, [isReplaying, activeAudit.lines.length]);

  const handleSelectAudit = (id: string) => {
    setSelectedAuditId(id);
    setVisibleLines(4);
    setIsReplaying(false);
  };

  return (
    <section className="py-24 lg:py-32 border-b border-[#1E293B]/60" id="ai-agents">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
              // 02. FRONTIER INTELLIGENCE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#f8fafc] tracking-tight text-balance">
              Next-Gen Intelligent Systems &amp; Agents
            </h2>
            <p className="text-[#94a3b8] text-base">
              Engineering robust agent orchestration pipelines, context-rich retrieval architectures, and deterministic evaluation loops.
            </p>
          </div>
          <div className="inline-flex items-center gap-2.5 self-start px-4 py-2 rounded-xl bg-[#151b2b] border border-[#1E293B] font-mono text-xs text-[#06b6d4] shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-ping" aria-hidden="true" />
            <span>AUTONOMOUS_AGENTS // ACTIVE</span>
          </div>
        </div>

        {/* 5 AI Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AI_PILLARS.map((pillar) => {
            const isIndigo = pillar.accent === 'indigo';
            return (
              <div
                key={pillar.id}
                className={`p-7 rounded-2xl bg-[#0d1322] border border-[#1E293B] ${
                  isIndigo ? 'hover:border-[#6366f1]/50' : 'hover:border-[#06b6d4]/50'
                } transition-all flex flex-col gap-4 ${
                  pillar.spanWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isIndigo
                      ? 'bg-[#6366f1]/15 border border-[#6366f1]/30 text-[#818cf8]'
                      : 'bg-[#06b6d4]/15 border border-[#06b6d4]/30 text-[#06b6d4]'
                  }`}
                >
                  <PillarIcon icon={pillar.icon} />
                </div>
                <h3 className="font-display font-semibold text-lg text-[#f8fafc]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{pillar.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#151b2b] border border-[#1E293B] font-mono text-[11px] text-[#94a3b8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* 2 Featured Terminal-Style Case Study Cards */}
        <div className="flex flex-col gap-6 pt-4">
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
            // FEATURED AI ARCHITECTURE IMPLEMENTATIONS
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AGENT-01 */}
            <div className="p-7 rounded-2xl bg-[#0d1322] border border-[#1E293B] flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#151b2b] border border-[#1E293B] font-mono text-[11px] text-[#06b6d4]">
                  SYSTEM SPEC // AGENT-01
                </span>
                <span className="font-mono text-xs text-[#94a3b8]">
                  TypeScript / Python / Claude 3.5
                </span>
              </div>
              <h4 className="font-display font-semibold text-xl text-[#f8fafc]">
                Autonomous Code Refactoring &amp; Security Audit Agent
              </h4>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Designed a multi-agent workflow that ingests enterprise monolith codebases, parses AST trees, isolates high-cyclomatic complexity modules, and autonomously generates pull requests complete with unit tests and vulnerability mitigation.
              </p>

              {/* Interactive Target Switcher + Replay */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#080e1d] border border-[#1E293B]">
                  {AUDIT_TRACE_SCENARIOS.map((scenario) => (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => handleSelectAudit(scenario.id)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors whitespace-nowrap ${
                        selectedAuditId === scenario.id
                          ? 'bg-[#151b2b] text-[#06b6d4] border border-[#1E293B]'
                          : 'text-[#94a3b8] hover:text-[#f8fafc]'
                      }`}
                    >
                      {scenario.id}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setIsReplaying(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151b2b] border border-[#1E293B] hover:border-[#06b6d4]/50 font-mono text-[11px] text-[#06b6d4] transition-colors whitespace-nowrap"
                >
                  <Play className="w-3 h-3" />
                  <span>{isReplaying ? 'Running...' : 'Replay Trace'}</span>
                </button>
              </div>

              <div className="rounded-xl bg-[#080e1d] border border-[#1E293B] p-4 font-mono text-xs flex flex-col gap-1.5">
                <div className="flex items-center gap-2 pb-2 border-b border-[#1E293B]/80 text-[#94a3b8]">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                  <span className="ml-1 text-[11px] truncate">{activeAudit.command}</span>
                </div>
                {activeAudit.lines.slice(0, visibleLines).map((line) => (
                  <p key={line.text} className={line.colorClass}>
                    {line.text}
                  </p>
                ))}
              </div>
            </div>

            {/* RAG-02 */}
            <div className="p-7 rounded-2xl bg-[#0d1322] border border-[#1E293B] flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#151b2b] border border-[#1E293B] font-mono text-[11px] text-[#818cf8]">
                  SYSTEM SPEC // RAG-02
                </span>
                <span className="font-mono text-xs text-[#94a3b8]">
                  pgvector / Gemini 1.5 / LangGraph
                </span>
              </div>
              <h4 className="font-display font-semibold text-xl text-[#f8fafc]">
                Enterprise Context-Aware Financial Knowledge RAG
              </h4>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Engineered a high-assurance semantic engine querying thousands of pages of UK wealth management mandates and Scottish Widows regulatory clauses. Includes page-level source anchoring, semantic chunk reranking, and zero-hallucination verification.
              </p>

              {/* Interactive Query Benchmark Selector */}
              <div className="flex flex-col gap-2">
                <div className="inline-flex items-center gap-1 self-start p-1 rounded-lg bg-[#080e1d] border border-[#1E293B]">
                  {RAG_BENCHMARK_SCENARIOS.map((scenario) => (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => setSelectedRagId(scenario.id)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors whitespace-nowrap ${
                        selectedRagId === scenario.id
                          ? 'bg-[#151b2b] text-[#818cf8] border border-[#1E293B]'
                          : 'text-[#94a3b8] hover:text-[#f8fafc]'
                      }`}
                    >
                      {scenario.label}
                    </button>
                  ))}
                </div>
                <div className="px-3 py-2 rounded-lg bg-[#080e1d]/80 border border-[#1E293B] font-mono text-[11px] text-[#94a3b8] flex flex-wrap items-center justify-between gap-2">
                  <span className="truncate">&ldquo;{activeRag.query}&rdquo;</span>
                  <span className="text-[#06b6d4] shrink-0">{activeRag.sourceRef}</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#080e1d] border border-[#1E293B] p-5 font-mono text-xs flex flex-col gap-3 mt-auto">
                <div className="flex items-center justify-between">
                  <span className="text-[#f8fafc]">Mean Query Latency</span>
                  <span className="text-[#06b6d4] font-semibold text-sm tabular-nums">
                    {activeRag.latencyMs}ms
                  </span>
                </div>
                <div className="w-full bg-[#151b2b] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#06b6d4] to-[#6366f1] h-full rounded-full transition-all duration-300"
                    style={{ width: `${activeRag.latencyPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#94a3b8]">Citation Accuracy</span>
                  <span className="text-[#818cf8] font-semibold text-sm tabular-nums">
                    {activeRag.accuracy}
                  </span>
                </div>
                <div className="w-full bg-[#151b2b] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#6366f1] to-[#22d3ee] h-full rounded-full transition-all duration-300"
                    style={{ width: `${activeRag.accuracyPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
