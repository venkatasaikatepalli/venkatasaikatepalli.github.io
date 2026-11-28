import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { VENTURES, type VentureItem } from '../data/portfolioData';

export function VenturesSection() {
  const [selectedVenture, setSelectedVenture] = useState<VentureItem | null>(null);

  useEffect(() => {
    if (!selectedVenture) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVenture(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVenture]);

  return (
    <section
      className="py-24 lg:py-32 bg-[#0d1322]/60 border-b border-[#1E293B]/60"
      id="ventures"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-14">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
            // 03. ENTREPRENEURSHIP &amp; BUILDS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#f8fafc] tracking-tight">
            Founder &amp; Product Builder
          </h2>
          <p className="text-[#94a3b8] text-base">
            Four digital businesses founded, architected, coded from line zero, and launched into live commercial production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VENTURES.map((venture) => {
            const isCyan = venture.accent === 'cyan';
            return (
              <div
                key={venture.id}
                className={`rounded-2xl bg-[#151b2b]/80 border border-[#1E293B] ${
                  isCyan ? 'hover:border-[#06b6d4]/50' : 'hover:border-[#6366f1]/50'
                } transition-all flex flex-col justify-between overflow-hidden`}
              >
                <div className="p-7 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-md bg-[#080e1d] border border-[#1E293B] font-mono text-[11px] uppercase ${
                        isCyan ? 'text-[#06b6d4]' : 'text-[#818cf8]'
                      }`}
                    >
                      {venture.category}
                    </span>
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#818cf8] hover:text-[#f8fafc] transition-colors"
                    >
                      <span>{venture.domain}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#f8fafc]">
                    {venture.name}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed">
                    {venture.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {venture.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#080e1d] font-mono text-xs text-[#94a3b8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-7 py-4 bg-[#080e1d]/60 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#94a3b8]">
                    {venture.statusLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedVenture(venture)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151b2b] border border-[#1E293B] hover:border-[#06b6d4]/50 text-[#f8fafc] font-display font-medium text-xs transition-colors whitespace-nowrap"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#06b6d4]" />
                      <span>System Brief</span>
                    </button>
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6366f1] hover:bg-[#4f46e5] text-[#f8fafc] font-display font-medium text-xs transition-colors whitespace-nowrap"
                    >
                      <span>Visit Platform</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Venture Architecture Modal */}
      {selectedVenture && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080e1d]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="venture-modal-title"
          onClick={() => setSelectedVenture(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#0d1322] border border-[#1E293B] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#1E293B] flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#06b6d4]">
                  {selectedVenture.category} · {selectedVenture.domain}
                </span>
                <h3
                  id="venture-modal-title"
                  className="font-display font-bold text-2xl text-[#f8fafc] mt-0.5"
                >
                  {selectedVenture.name} — Architecture Brief
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVenture(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg bg-[#151b2b] border border-[#1E293B] text-[#94a3b8] hover:text-[#f8fafc] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#151b2b] border border-[#1E293B]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">
                    Ownership Scope
                  </span>
                  <div className="font-display font-semibold text-sm text-[#f8fafc] mt-1">
                    {selectedVenture.roleScope}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#151b2b] border border-[#1E293B]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">
                    Production Outcome
                  </span>
                  <div className="font-display font-semibold text-sm text-[#06b6d4] mt-1">
                    {selectedVenture.impactMetric}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#818cf8]">
                  Key Engineering Decisions
                </span>
                <ul className="flex flex-col gap-2.5 text-sm text-[#94a3b8]">
                  {selectedVenture.architectureHighlights.map((item) => (
                    <li
                      key={item}
                      className="p-3.5 rounded-xl bg-[#080e1d] border border-[#1E293B] leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#1E293B]">
                <div className="flex flex-wrap gap-1.5">
                  {selectedVenture.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded bg-[#151b2b] font-mono text-[11px] text-[#94a3b8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedVenture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6366f1] hover:bg-[#4f46e5] text-[#f8fafc] font-display font-medium text-xs transition-colors shrink-0"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
