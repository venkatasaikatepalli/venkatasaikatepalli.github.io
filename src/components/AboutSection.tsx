import { Cloud, GraduationCap, Sparkles, Zap } from 'lucide-react';
import { PortraitImage } from './ResilientMedia';

export function AboutSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#0d1322]/60 border-b border-[#1E293B]/60" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Portrait + Metadata */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="relative group rounded-2xl p-2 bg-[#151b2b] border border-[#1E293B] shadow-2xl">
            <div
              className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-[#6366f1]/40 via-[#06b6d4]/30 to-[#6366f1]/40 blur-md opacity-50 group-hover:opacity-80 transition duration-500 -z-10"
              aria-hidden="true"
            />
            <div className="relative rounded-xl overflow-hidden aspect-square bg-[#080e1d]">
              <PortraitImage
                alt="Venkata Sai Katepalli — Lead Software Engineer and AI Architect"
                className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#080e1d] via-[#080e1d]/20 to-transparent opacity-90"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-1">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#06b6d4]">
                  Current Designation
                </span>
                <span className="font-display font-semibold text-lg text-[#f8fafc]">
                  Tech Architect @ Lloyds Technology Center
                </span>
                <span className="text-xs text-[#94a3b8]">
                  Scottish Widows Wealth &amp; Insurance Platform
                </span>
              </div>
            </div>
          </div>

          {/* Metadata Table */}
          <div className="rounded-2xl bg-[#151b2b] border border-[#1E293B] p-6 flex flex-col gap-3.5">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2.5 gap-4">
              <span className="font-mono text-[11px] tracking-wider uppercase text-[#94a3b8]">
                Coordinates
              </span>
              <span className="font-mono text-sm text-[#06b6d4] text-right">
                Serilingampally, Hyderabad
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2.5 gap-4">
              <span className="font-mono text-[11px] tracking-wider uppercase text-[#94a3b8]">
                Direct Wire
              </span>
              <a
                className="font-mono text-sm text-[#f8fafc] hover:text-[#06b6d4] transition-colors tabular-nums"
                href="tel:+918142241415"
              >
                +91 8142241415
              </a>
            </div>
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2.5 gap-4">
              <span className="font-mono text-[11px] tracking-wider uppercase text-[#94a3b8]">
                Academic Pedigree
              </span>
              <span className="font-mono text-sm text-[#818cf8] text-right">
                M.Tech (BITS Pilani)
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] tracking-wider uppercase text-[#94a3b8]">
                Specialization
              </span>
              <span className="text-sm text-[#f8fafc] text-right">Software Engineering</span>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative + 3 Capability Cards */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#06b6d4]">
              // 01. ARCHITECTURAL PROFILE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#f8fafc] tracking-tight text-balance">
              Architectural Vision &amp; Rigorous Systems Execution
            </h2>
          </div>

          <div className="flex flex-col gap-4 text-[#94a3b8] text-base leading-relaxed">
            <p>
              Over the course of 11+ years, my trajectory has traversed the full software development lifecycle—commencing with high-precision frontend rendering systems, evolving into distributed cloud microservices, and now pioneering production-grade multi-agent autonomous AI architectures.
            </p>
            <p>
              Having commanded technical squads of 10+ engineers across critical financial wealth management at Lloyds Technology Center (Scottish Widows) and enterprise telehealth suites (Careexpand), I specialize in synthesizing business mandates into fault-tolerant, high-throughput technical topologies.
            </p>
            <p>
              Beyond enterprise scale, I am a 4x bootstrapped product builder. I construct zero-to-one digital platforms that optimize compute footprints, maximize organic discovery, and leverage frontier AI agents to automate mission-critical knowledge retrieval.
            </p>
          </div>

          {/* 3 Capability Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#151b2b] border border-[#1E293B] flex flex-col gap-2.5">
              <Cloud className="w-6 h-6 text-[#06b6d4]" />
              <h3 className="font-display font-semibold text-base text-[#f8fafc]">Resilient Cloud</h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed">
                Decoupled microservices on GCP/AWS with multi-region failover and horizontal auto-scaling.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#151b2b] border border-[#1E293B] flex flex-col gap-2.5">
              <Sparkles className="w-6 h-6 text-[#6366f1]" />
              <h3 className="font-display font-semibold text-base text-[#f8fafc]">Agentic AI</h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed">
                Autonomous tool-calling agents, stateful reasoning loops, and deterministic schema outputs.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#151b2b] border border-[#1E293B] flex flex-col gap-2.5">
              <Zap className="w-6 h-6 text-[#22d3ee]" />
              <h3 className="font-display font-semibold text-base text-[#f8fafc]">High Throughput</h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed">
                Optimized query planning, vector indexing with pgvector/Elastic, and reactive UI pipelines.
              </p>
            </div>
          </div>

          {/* BITS Pilani Stamp */}
          <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#151b2b]/80 border border-[#1E293B]">
            <div className="w-11 h-11 rounded-xl bg-[#06b6d4]/10 border border-[#06b6d4]/30 flex items-center justify-center text-[#06b6d4] shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display font-semibold text-base text-[#f8fafc]">
                Master of Technology in Software Engineering
              </div>
              <div className="text-xs sm:text-sm text-[#94a3b8]">
                Birla Institute of Technology and Science (BITS), Pilani — Work Integrated Learning Programmes
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
