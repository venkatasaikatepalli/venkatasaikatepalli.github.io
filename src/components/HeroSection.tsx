import { useState } from 'react';
import { ArrowRight, Check, Copy, MessageSquare } from 'lucide-react';
import { HERO_STATS } from '../data/portfolioData';
import { NeuralCanvas } from './NeuralCanvas';

export function HeroSection({ onLetsTalkClick }: { onLetsTalkClick: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText('venkatasaisoft@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:venkatasaisoft@gmail.com';
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center py-20 lg:py-28 overflow-hidden border-b border-[#1E293B]/60">
      <NeuralCanvas />

      {/* Dark Radial Vignette & Ambient Glows */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,14,29,0.45)_0%,rgba(8,14,29,0.92)_75%,#080e1d_100%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-[#6366f1]/15 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#06b6d4]/15 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full flex flex-col gap-12">
        {/* Live Availability Pill */}
        <div className="inline-flex items-center gap-2.5 self-start px-4 py-2 rounded-full bg-[#151b2b]/80 border border-[#1E293B] backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#06b6d4]">
            Available for Principal Architect &amp; Fractional AI Engineering Roles
          </span>
        </div>

        {/* Headline & Subtext */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[64px] leading-[1.06] tracking-[-0.03em] text-[#f8fafc] text-balance">
            Building products. <br className="hidden sm:inline" />
            Architecting systems. <br />
            <span className="bg-gradient-to-r from-[#818cf8] via-[#06b6d4] to-[#6366f1] bg-clip-text text-transparent">
              Now engineering AI.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-[#94a3b8] max-w-2xl leading-relaxed">
            11+ years shipping web products at scale, leading high-velocity engineering squads, and orchestrating resilient, context-aware agentic AI systems for global enterprises.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#ventures"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#06b6d4] text-[#f8fafc] font-display font-semibold text-base shadow-[0_0_28px_-4px_rgba(99,102,241,0.5)] hover:opacity-95 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
          >
            <span>View my work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            onClick={onLetsTalkClick}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#151b2b]/80 border border-[#1E293B] hover:border-[#6366f1]/60 text-[#f8fafc] font-display font-semibold text-base backdrop-blur-md transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
          >
            <MessageSquare className="w-4 h-4 text-[#06b6d4]" />
            <span>Let&apos;s talk</span>
          </a>

          <div className="inline-flex items-center rounded-xl bg-[#0d1322]/90 border border-[#1E293B] overflow-hidden">
            <a
              href="mailto:venkatasaisoft@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-3 font-mono text-sm text-[#94a3b8] hover:text-[#06b6d4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
            >
              <span className="text-[#06b6d4]">&gt;_</span>
              <span>venkatasaisoft@gmail.com</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copy email address"
              aria-label="Copy email address to clipboard"
              className="px-3 py-3 border-l border-[#1E293B] text-[#94a3b8] hover:text-[#06b6d4] hover:bg-[#151b2b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
          {copied && (
            <span className="font-mono text-xs text-emerald-400" role="status">
              Copied to clipboard
            </span>
          )}
        </div>

        {/* 4-Column Glassmorphic Stat Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className={`p-6 rounded-2xl bg-[#0d1322]/75 border border-[#1E293B] backdrop-blur-xl relative overflow-hidden group transition-colors ${stat.hoverBorderClass}`}
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${stat.gradientClass}`} />
              <div className={`font-display font-bold text-3xl sm:text-4xl tabular-nums ${stat.accentColor}`}>
                {stat.value}
              </div>
              <div className="font-display font-semibold text-base text-[#f8fafc] mt-1">
                {stat.label}
              </div>
              <div className="text-xs sm:text-sm text-[#94a3b8] mt-1">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
