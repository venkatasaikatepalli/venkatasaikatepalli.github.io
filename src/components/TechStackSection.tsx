import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { TECH_MATRIX, type TechSkill } from '../data/portfolioData';

function skillColorClass(tone: TechSkill['tone']) {
  switch (tone) {
    case 'indigo':
      return 'text-[#818cf8]';
    case 'cyan':
      return 'text-[#06b6d4]';
    case 'crisp':
      return 'text-[#f8fafc]';
    case 'muted':
      return 'text-[#94a3b8]';
  }
}

export function TechStackSection() {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();

  return (
    <section
      className="py-24 lg:py-32 bg-[#0d1322]/60 border-b border-[#1E293B]/60"
      id="tech-stack"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
              // 05. ARSENAL
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#f8fafc] tracking-tight">
              Comprehensive Technical Matrix
            </h2>
            <p className="text-[#94a3b8] text-base">
              Production-tested proficiencies spanning AI engineering, frontend frameworks, microservices, cloud infra, and datastores.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter stack (e.g. LangChain, GCP)"
              aria-label="Filter technical stack"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#151b2b] border border-[#1E293B] text-[#f8fafc] font-mono text-xs placeholder:text-[#64748b] focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear stack filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#f8fafc]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_MATRIX.map((category) => (
            <div
              key={category.id}
              className={`p-6 rounded-2xl bg-[#151b2b] border border-[#1E293B] flex flex-col gap-4 ${
                category.spanWide ? 'md:col-span-2' : ''
              }`}
            >
              <h3 className="font-display font-semibold text-lg text-[#f8fafc]">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const isMatch =
                    normalized.length > 0 && skill.name.toLowerCase().includes(normalized);
                  const isDimmed = normalized.length > 0 && !isMatch;
                  return (
                    <span
                      key={skill.name}
                      className={`px-2.5 py-1 rounded bg-[#080e1d] font-mono text-xs transition-all ${skillColorClass(
                        skill.tone
                      )} ${
                        isMatch
                          ? 'ring-1 ring-[#06b6d4] bg-[#06b6d4]/10'
                          : isDimmed
                          ? 'opacity-30'
                          : ''
                      }`}
                    >
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
