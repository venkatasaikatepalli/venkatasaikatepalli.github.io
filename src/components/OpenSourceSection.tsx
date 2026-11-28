import { useState } from 'react';
import {
  Box,
  Check,
  Code2,
  Copy,
  ExternalLink,
  MessageSquareCode,
  Paintbrush,
  X,
} from 'lucide-react';
import { OPEN_SOURCE_TOOLS, type OpenSourceTool } from '../data/portfolioData';

function ToolIcon({ id }: { id: string }) {
  if (id === 'create-pagin') return <Box className="w-5 h-5 text-[#06b6d4]" />;
  if (id === 'ignitorcss') return <Paintbrush className="w-5 h-5 text-[#818cf8]" />;
  return <MessageSquareCode className="w-5 h-5 text-[#22d3ee]" />;
}

export function OpenSourceSection() {
  const [activeTool, setActiveTool] = useState<OpenSourceTool | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopyInstall = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section className="py-24 lg:py-32 border-b border-[#1E293B]/60" id="open-source">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-14">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
            // 06. OPEN ECOSYSTEM
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#f8fafc] tracking-tight">
            Open Source Tooling
          </h2>
          <p className="text-[#94a3b8] text-base">
            Published packages and CSS architecture frameworks designed to accelerate web development and data handling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OPEN_SOURCE_TOOLS.map((tool) => {
            const hoverBorder =
              tool.accent === 'indigo'
                ? 'hover:border-[#6366f1]/50'
                : 'hover:border-[#06b6d4]/50';
            const dotBg =
              tool.accent === 'indigo'
                ? 'bg-[#818cf8]'
                : tool.accent === 'bright-cyan'
                ? 'bg-[#22d3ee]'
                : 'bg-[#06b6d4]';
            const labelColor =
              tool.accent === 'indigo'
                ? 'text-[#818cf8]'
                : tool.accent === 'bright-cyan'
                ? 'text-[#22d3ee]'
                : 'text-[#06b6d4]';

            return (
              <div
                key={tool.id}
                className={`p-6 rounded-2xl bg-[#0d1322] border border-[#1E293B] ${hoverBorder} transition-all flex flex-col justify-between gap-5`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[#94a3b8]">
                    <ToolIcon id={tool.id} />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTool(tool);
                          setCopiedCmd(false);
                        }}
                        title={`Preview ${tool.name} usage`}
                        aria-label={`Preview ${tool.name} usage snippet`}
                        className="p-1.5 rounded-lg bg-[#151b2b] border border-[#1E293B] hover:border-[#06b6d4]/50 text-[#94a3b8] hover:text-[#06b6d4] transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${tool.name} on GitHub`}
                        className="p-1.5 rounded-lg hover:text-[#f8fafc] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <h3 className="font-mono font-semibold text-lg text-[#f8fafc]">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#1E293B] font-mono text-xs">
                  <span className={`flex items-center gap-1.5 ${labelColor}`}>
                    <span className={`w-2 h-2 rounded-full ${dotBg}`} aria-hidden="true" />
                    {tool.techLabel}
                  </span>
                  <span className="text-[#94a3b8] text-[10px]">{tool.badgeLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeTool && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080e1d]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="oss-modal-title"
          onClick={() => setActiveTool(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#0d1322] border border-[#1E293B] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#1E293B] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#06b6d4]">
                  {activeTool.badgeLabel} · {activeTool.techLabel}
                </span>
                <h3 id="oss-modal-title" className="font-mono font-semibold text-lg text-[#f8fafc]">
                  {activeTool.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTool(null)}
                aria-label="Close code preview"
                className="w-8 h-8 rounded-lg bg-[#151b2b] border border-[#1E293B] text-[#94a3b8] hover:text-[#f8fafc] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#080e1d] border border-[#1E293B] font-mono text-xs text-[#f8fafc]">
                <span>$ {activeTool.installCmd}</span>
                <button
                  type="button"
                  onClick={() => handleCopyInstall(activeTool.installCmd)}
                  className="inline-flex items-center gap-1.5 text-[#06b6d4] hover:text-[#22d3ee]"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-[#080e1d] border border-[#1E293B] font-mono text-xs text-[#94a3b8] overflow-x-auto leading-relaxed">
                <code>{activeTool.snippet}</code>
              </pre>

              <div className="flex justify-end">
                <a
                  href={activeTool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6366f1] hover:bg-[#4f46e5] text-[#f8fafc] font-display font-medium text-xs transition-colors"
                >
                  <span>View Repository on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
