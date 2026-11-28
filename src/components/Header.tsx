import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MonogramLogo, PortraitImage } from './ResilientMedia';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#ai-agents', label: 'AI & Agents' },
  { href: '#ventures', label: 'Ventures' },
  { href: '#experience', label: 'Experience' },
  { href: '#tech-stack', label: 'Tech Stack' },
  { href: '#open-source', label: 'Open Source' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onHireClick }: { onHireClick: () => void }) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1E293B]/80 bg-[#080e1d]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-6">
        <a
          href="#"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] rounded-lg shrink-0"
        >
          <MonogramLogo className="h-8 w-auto" />
          <div className="flex flex-col">
            <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-[#f8fafc] group-hover:text-[#06b6d4] transition-colors whitespace-nowrap">
              Venkata Sai Katepalli
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-pulse" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#06b6d4] whitespace-nowrap">
                Architect &amp; AI Engineer
              </span>
            </div>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] rounded px-1 py-0.5 ${
                  isActive
                    ? 'text-[#06b6d4] font-medium'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={onHireClick}
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#6366f1] hover:bg-[#4f46e5] text-[#f8fafc] font-display font-medium text-sm transition-all shadow-[0_0_24px_-4px_rgba(99,102,241,0.6)] hover:shadow-[0_0_30px_-2px_rgba(99,102,241,0.8)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
          >
            Hire me
          </a>
          <a
            href="#about"
            aria-label="Jump to Architectural Profile"
            className="hidden sm:block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
          >
            <PortraitImage
              alt="Venkata Sai Katepalli"
              className="w-9 h-9 rounded-full object-cover object-top border border-[#1E293B]"
            />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#151b2b] border border-[#1E293B] text-[#f8fafc] hover:border-[#06b6d4]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#1E293B] bg-[#080e1d]/95 backdrop-blur-xl px-6 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#151b2b] text-[#06b6d4]'
                      : 'text-[#94a3b8] hover:text-[#f8fafc] hover:bg-[#151b2b]/60'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
