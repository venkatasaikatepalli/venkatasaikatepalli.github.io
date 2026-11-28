import { useState } from 'react';
import { EXPERIENCES, type ExperienceItem } from '../data/portfolioData';

type DomainFilter = 'all' | ExperienceItem['domain'];

const FILTER_OPTIONS: { id: DomainFilter; label: string }[] = [
  { id: 'all', label: 'All Roles (6)' },
  { id: 'fintech', label: 'FinTech & Wealth' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'media', label: 'Media & MarTech' },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<DomainFilter>('all');

  const filteredExperiences =
    filter === 'all' ? EXPERIENCES : EXPERIENCES.filter((e) => e.domain === filter);

  return (
    <section className="py-24 lg:py-32 border-b border-[#1E293B]/60" id="experience">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
              // 04. CHRONOLOGY
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#f8fafc] tracking-tight">
              11+ Years of Leadership &amp; Delivery
            </h2>
            <p className="text-[#94a3b8] text-base">
              From early frontend specialization to leading architectural squads for premier banking, insurance, and healthcare corporations.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 self-start p-1 rounded-xl bg-[#0d1322] border border-[#1E293B]"
            role="tablist"
            aria-label="Filter career chronology by domain"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={filter === option.id}
                onClick={() => setFilter(option.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors whitespace-nowrap ${
                  filter === option.id
                    ? 'bg-[#151b2b] text-[#06b6d4] border border-[#1E293B]'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-8">
          <div className="absolute left-3.5 top-2 bottom-2 w-px bg-[#1E293B]" aria-hidden="true" />

          {filteredExperiences.map((exp) => {
            const dotClass =
              exp.highlighted === 'cyan'
                ? 'bg-[#06b6d4] shadow-[0_0_12px_#06b6d4]'
                : exp.highlighted === 'indigo'
                ? 'bg-[#6366f1] shadow-[0_0_12px_#6366f1]'
                : 'bg-[#334155]';

            const periodColor =
              exp.highlighted === 'cyan'
                ? 'text-[#06b6d4]'
                : exp.highlighted === 'indigo'
                ? 'text-[#818cf8]'
                : 'text-[#94a3b8]';

            const roleColor =
              exp.domain === 'healthcare' && !exp.highlighted
                ? 'text-[#818cf8]'
                : exp.highlighted === 'cyan' || exp.id === 'inmar'
                ? 'text-[#818cf8]'
                : 'text-[#06b6d4]';

            return (
              <div key={exp.id} className="relative pl-12">
                <div
                  className={`absolute left-2 top-6 w-3.5 h-3.5 rounded-full ring-4 ring-[#080e1d] ${dotClass}`}
                  aria-hidden="true"
                />
                <div className="p-6 sm:p-7 rounded-2xl bg-[#0d1322] border border-[#1E293B] hover:border-[#334155] transition-colors flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-display font-semibold text-xl text-[#f8fafc]">
                      {exp.company}
                    </h3>
                    <span className={`font-mono text-xs tabular-nums ${periodColor}`}>
                      {exp.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`font-mono uppercase ${roleColor}`}>{exp.role}</span>
                    {exp.subtitle && (
                      <>
                        <span className="text-[#94a3b8]" aria-hidden="true">
                          •
                        </span>
                        <span className="text-[#94a3b8]">{exp.subtitle}</span>
                      </>
                    )}
                  </div>

                  <p className="text-sm text-[#94a3b8] leading-relaxed">{exp.description}</p>

                  {exp.id !== 'subalkan' && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-[#151b2b] font-mono text-[11px] text-[#94a3b8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
