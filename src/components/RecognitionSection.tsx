import { HONORS } from '../data/portfolioData';

export function RecognitionSection() {
  return (
    <section
      className="py-20 bg-[#0d1322]/60 border-b border-[#1E293B]/60"
      id="recognition"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
            // 07. HONORS &amp; DISTINCTIONS
          </span>
          <h2 className="font-display font-bold text-3xl text-[#f8fafc] tracking-tight">
            Key Architectural Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {HONORS.map((honor) => (
            <div
              key={honor.title}
              className="p-5 rounded-2xl bg-[#151b2b] border border-[#1E293B] flex flex-col gap-2"
            >
              <span className={`font-display font-semibold text-base ${honor.colorClass}`}>
                {honor.title}
              </span>
              <span className="text-xs text-[#94a3b8] leading-relaxed">
                {honor.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
