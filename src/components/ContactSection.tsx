import { type FormEvent, type RefObject, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';

interface SubmittedPayload {
  name: string;
  email: string;
  scope: string;
  message: string;
}

const SCOPE_LABELS: Record<string, string> = {
  'lead-role': 'Full-Time Architecture Leadership / Staff Engineer',
  'ai-consulting': 'Agentic AI & LLM Architecture Consulting',
  'fractional-cto': 'Fractional CTO / Technical Product Advisory',
  'contract-build': 'Zero-to-One High-Throughput System Build',
};

export function ContactSection({
  nameInputRef,
}: {
  nameInputRef?: RefObject<HTMLInputElement | null>;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('lead-role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted({
      name: name.trim(),
      email: email.trim(),
      scope: SCOPE_LABELS[scope] ?? scope,
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setScope('lead-role');
    setMessage('');
    setSubmitted(null);
  };

  const mailtoHref = submitted
    ? `mailto:venkatasaisoft@gmail.com?subject=${encodeURIComponent(
        `[${submitted.scope}] Inquiry from ${submitted.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submitted.name}\nEmail: ${submitted.email}\nScope: ${submitted.scope}\n\n${submitted.message}`
      )}`
    : 'mailto:venkatasaisoft@gmail.com';

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" id="contact">
      <div
        className="absolute bottom-0 right-1/4 w-[32rem] h-[32rem] rounded-full bg-[#6366f1]/15 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-12">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
            // 08. INITIATE CONTACT
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#f8fafc] tracking-tight text-balance">
            Have an idea or a role in mind? Let&apos;s build it.
          </h2>
          <p className="text-[#94a3b8] text-base">
            Available for Principal Architecture leadership, fractional AI engineering, technical consulting, and frontier zero-to-one builds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-5 rounded-2xl bg-[#0d1322] border border-[#1E293B] hover:border-[#6366f1]/60 transition-all flex items-center justify-between gap-4">
              <a
                href="mailto:venkatasaisoft@gmail.com"
                className="flex items-center gap-4 min-w-0 flex-1"
              >
                <div className="w-11 h-11 rounded-xl bg-[#6366f1]/15 border border-[#6366f1]/30 flex items-center justify-center text-[#818cf8] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">
                    Email Transmission
                  </span>
                  <span className="font-mono text-sm text-[#f8fafc] truncate">
                    venkatasaisoft@gmail.com
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('venkatasaisoft@gmail.com', 'email')}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-[#151b2b] border border-[#1E293B] text-[#94a3b8] hover:text-[#06b6d4] transition-colors shrink-0"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-[#0d1322] border border-[#1E293B] hover:border-[#06b6d4]/60 transition-all flex items-center justify-between gap-4">
              <a
                href="tel:+918142241415"
                className="flex items-center gap-4 min-w-0 flex-1"
              >
                <div className="w-11 h-11 rounded-xl bg-[#06b6d4]/15 border border-[#06b6d4]/30 flex items-center justify-center text-[#06b6d4] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">
                    Direct Wire
                  </span>
                  <span className="font-mono text-sm text-[#f8fafc] truncate tabular-nums">
                    +91 8142241415
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('+918142241415', 'phone')}
                aria-label="Copy phone number"
                className="p-2 rounded-lg bg-[#151b2b] border border-[#1E293B] text-[#94a3b8] hover:text-[#06b6d4] transition-colors shrink-0"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-[#0d1322] border border-[#1E293B] flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#151b2b] border border-[#1E293B] flex items-center justify-center text-[#22d3ee] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">
                  Physical Base
                </span>
                <span className="font-mono text-sm text-[#f8fafc]">
                  Serilingampally, Hyderabad, India
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href="https://github.com/venkatasaikatepalli"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-[#151b2b] border border-[#1E293B] hover:border-[#6366f1]/60 flex items-center justify-center gap-2 font-mono text-sm text-[#f8fafc] transition-colors"
              >
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/venkatasaikatepalli"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-[#151b2b] border border-[#1E293B] hover:border-[#06b6d4]/60 flex items-center justify-center gap-2 font-mono text-sm text-[#f8fafc] transition-colors"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-2xl bg-[#0d1322] border border-[#1E293B]">
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-mono text-[11px] uppercase tracking-wider text-[#94a3b8]"
                    htmlFor="contact-name"
                  >
                    Your Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Mercer"
                    className="w-full px-4 py-3 rounded-xl bg-[#151b2b] border border-[#1E293B] text-[#f8fafc] text-sm placeholder:text-[#64748b] focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-mono text-[11px] uppercase tracking-wider text-[#94a3b8]"
                    htmlFor="contact-email"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@organization.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#151b2b] border border-[#1E293B] text-[#f8fafc] text-sm placeholder:text-[#64748b] focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  className="font-mono text-[11px] uppercase tracking-wider text-[#94a3b8]"
                  htmlFor="contact-role"
                >
                  Engagement Scope
                </label>
                <select
                  id="contact-role"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#151b2b] border border-[#1E293B] text-[#f8fafc] text-sm focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] outline-none"
                >
                  <option value="lead-role">
                    Full-Time Architecture Leadership / Staff Engineer
                  </option>
                  <option value="ai-consulting">
                    Agentic AI &amp; LLM Architecture Consulting
                  </option>
                  <option value="fractional-cto">
                    Fractional CTO / Technical Product Advisory
                  </option>
                  <option value="contract-build">
                    Zero-to-One High-Throughput System Build
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  className="font-mono text-[11px] uppercase tracking-wider text-[#94a3b8]"
                  htmlFor="contact-message"
                >
                  Brief &amp; Context
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the system challenges, timeline, or leadership scope..."
                  className="w-full px-4 py-3 rounded-xl bg-[#151b2b] border border-[#1E293B] text-[#f8fafc] text-sm placeholder:text-[#64748b] focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#06b6d4] text-[#f8fafc] font-display font-semibold text-base hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_24px_-4px_rgba(99,102,241,0.5)] cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>

            {submitted && (
              <div
                className="mt-4 p-4 rounded-xl bg-[#151b2b] border border-[#06b6d4]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                role="status"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-[#06b6d4] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-display font-semibold text-sm text-[#f8fafc]">
                      Message Transmitted — Thank you, {submitted.name}
                    </div>
                    <div className="text-xs text-[#94a3b8]">
                      Venkata will respond within 24 operational hours.
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={mailtoHref}
                    className="px-3 py-1.5 rounded-lg bg-[#080e1d] border border-[#1E293B] hover:border-[#06b6d4]/50 font-mono text-[11px] text-[#06b6d4] transition-colors whitespace-nowrap"
                  >
                    Open in Mail Client
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Send another inquiry"
                    className="p-1.5 rounded-lg bg-[#080e1d] border border-[#1E293B] text-[#94a3b8] hover:text-[#f8fafc] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
