import { MonogramLogo } from './ResilientMedia';

export function Footer() {
  return (
    <footer className="bg-[#080e1d] border-t border-[#1E293B] py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10">
          <div className="flex flex-col gap-3 max-w-md">
            <div className="flex items-center gap-3">
              <MonogramLogo className="h-7 w-auto" />
              <span className="font-display font-semibold text-lg text-[#f8fafc]">
                Venkata Sai Katepalli
              </span>
            </div>
            <p className="text-sm text-[#94a3b8]">
              Engineering enterprise neural systems, multi-agent frameworks, and high-throughput cloud infrastructure with mathematical rigor.
            </p>
            <span className="font-mono text-xs text-[#94a3b8]">
              Serilingampally, Hyderabad, India
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase text-[#06b6d4]">
                Navigation
              </span>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="#about"
              >
                About
              </a>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="#ai-agents"
              >
                AI &amp; Agents
              </a>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="#ventures"
              >
                Ventures
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase text-[#06b6d4]">
                Engineering
              </span>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="#experience"
              >
                Experience
              </a>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="#tech-stack"
              >
                Tech Stack
              </a>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="#open-source"
              >
                Open Source
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase text-[#06b6d4]">
                Signals
              </span>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="https://github.com/venkatasaikatepalli"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="https://linkedin.com/in/venkatasaikatepalli"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                href="#contact"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#94a3b8]">
          <span>
            © 2025 Venkata Sai Katepalli. All architectural systems operational.
          </span>
          <div className="flex items-center gap-2 text-[#06b6d4]">
            <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" aria-hidden="true" />
            <span>HYD-DC-01 // PRODUCTION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
