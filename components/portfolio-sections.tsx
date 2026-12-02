"use client"

import * as React from "react"
import { ArrowUpRight, Check, Copy, Sparkles } from "lucide-react"
import {
  DELIVERED_PROJECTS,
  DUO_MEMBERS,
  FLAGSHIP_UPCOMING,
  SHARED_STACK,
  type DeliveredProject,
} from "@/data/portfolio"
import { cn } from "@/lib/utils"

const CATEGORIES: Array<"All" | DeliveredProject["category"]> = [
  "All",
  "Products",
  "Security & Web3",
  "Enterprise Tools",
]

export function PortfolioSections() {
  const [activeCategory, setActiveCategory] =
    React.useState<(typeof CATEGORIES)[number]>("All")
  const [copied, setCopied] = React.useState(false)

  const filteredProjects =
    activeCategory === "All"
      ? DELIVERED_PROJECTS
      : DELIVERED_PROJECTS.filter((p) => p.category === activeCategory)

  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@josephx.dev")
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative z-10">
      {/* 1. THE DUO — Editorial Split Spread on Soft Gemini Ice */}
      <section id="duo" className="bg-[#eef2ff] text-[#090d16]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-[#090d16]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#1a73e8]">
                ( 01 / THE DUO )
              </p>
              <h2 className="font-display mt-3 text-5xl text-[#090d16] sm:text-7xl">
                Two Builders.{" "}
                <span className="text-[#1a73e8]">One Craft.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium leading-relaxed text-slate-600">
              No agency bloat—just two engineers owning architecture, AI
              workflows, interface design, and production deployment together.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
            {DUO_MEMBERS.map((member, idx) => (
              <article
                key={member.id}
                className="group grid gap-6 border-b border-[#090d16]/15 pb-10 sm:grid-cols-[200px_1fr] lg:border-b-0 lg:pb-0"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-200">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="h-full w-full select-none object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 bg-[#090d16] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-[#090d16]/15 pb-3">
                      <h3 className="font-display text-4xl text-[#090d16] sm:text-5xl">
                        {member.name}
                      </h3>
                      <span className="font-mono text-xs text-slate-500">
                        {member.handle}
                      </span>
                    </div>

                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.06em] text-[#1a73e8]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-slate-700">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="border-t border-[#090d16]/10 pt-3">
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">
                        Core Stack
                      </span>
                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.03em] text-[#090d16]">
                        {member.skills.join(" · ")}
                      </p>
                    </div>

                    <div className="flex items-center gap-5 border-t border-[#090d16]/10 pt-3 text-xs font-bold uppercase tracking-[0.05em] text-[#090d16]">
                      <a
                        href={member.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[#1a73e8]"
                      >
                        GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={member.links.x}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[#1a73e8]"
                      >
                        X <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={member.links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[#1a73e8]"
                      >
                        LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. UPCOMING / FLAGSHIP ACE AI — Deep Gemini Cobalt */}
      <section id="upcoming" className="bg-[#0f2454] text-[#f8faff]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-10 lg:self-start">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
                ( 02 / {FLAGSHIP_UPCOMING.codename} )
              </p>
              <h2 className="font-display mt-3 text-6xl text-white sm:text-8xl">
                {FLAGSHIP_UPCOMING.title}
              </h2>
              <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-blue-100">
                {FLAGSHIP_UPCOMING.description}
              </p>

              <div className="mt-6 border border-white/20 bg-white/[0.06] p-4">
                <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider">
                  <span className="text-blue-200">{FLAGSHIP_UPCOMING.eta}</span>
                  <span className="text-[#93c5fd]">
                    {FLAGSHIP_UPCOMING.progress}% CORE READY
                  </span>
                </div>
                <div className="mt-2.5 h-[3px] w-full bg-white/15">
                  <div
                    className="h-full bg-gradient-to-r from-[#60a5fa] via-[#c084fc] to-[#f472b6]"
                    style={{ width: `${FLAGSHIP_UPCOMING.progress}%` }}
                  />
                </div>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-blue-100/80">
                  {FLAGSHIP_UPCOMING.stack.join(" · ")}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3.5 w-3.5 text-[#93c5fd]" />
                {FLAGSHIP_UPCOMING.modules.length} Vertical Modules
              </div>
            </div>

            <div className="divide-y divide-white/20 border-y border-white/20">
              {FLAGSHIP_UPCOMING.modules.map((mod) => (
                <article key={mod.id} className="py-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#93c5fd]">
                      {mod.domain}
                    </span>
                    <span className="bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0f2454]">
                      ACE AI MODULE
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-4xl text-white sm:text-5xl">
                    {mod.name}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-blue-100">
                    {mod.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. DELIVERED WORK — Bright Editorial Gallery on Pure White */}
      <section id="delivered" className="bg-white text-[#090d16]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-[#090d16]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#1a73e8]">
                ( 03 / BUILT &amp; DELIVERED )
              </p>
              <h2 className="font-display mt-3 text-5xl text-[#090d16] sm:text-7xl">
                Selected{" "}
                <span className="gemini-gradient-text">Deliveries.</span>
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter delivered projects"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "cursor-pointer px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-all",
                      active
                        ? "bg-[#090d16] text-white"
                        : "border border-[#090d16]/20 text-slate-700 hover:border-[#090d16] hover:text-[#090d16]",
                    )}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className={cn(
                  "group flex flex-col",
                  idx === 0 && filteredProjects.length % 2 === 1
                    ? "md:col-span-2 md:grid md:grid-cols-[1.25fr_0.75fr] md:gap-10 md:items-center"
                    : "",
                )}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="h-full w-full select-none object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="bg-[#090d16] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                      0{idx + 1}
                    </span>
                    <span className="bg-white/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#090d16]">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between md:mt-0">
                  <div className="pt-4">
                    <div className="flex items-baseline justify-between gap-3 border-b border-[#090d16]/15 pb-3">
                      <h3 className="font-display text-3xl text-[#090d16] sm:text-4xl">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1a73e8]">
                        {project.timeline}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-medium leading-relaxed text-slate-700">
                      {project.tagline}
                    </p>

                    <p className="mt-3 border-l-2 border-[#1a73e8] pl-3 text-xs font-semibold text-[#090d16]">
                      {project.outcome}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#090d16]/10 pt-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      {project.stack.join(" · ")}
                    </span>
                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.05em]">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-[#1a73e8] hover:underline"
                      >
                        Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-[#090d16]"
                      >
                        Code <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CAPABILITIES & CONTACT — Gemini Blue Finale matching Hero */}
      <section id="contact" className="bg-[#1a73e8] text-[#f8faff]">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-10 sm:pt-28">
          <div className="grid gap-10 border-b border-white/25 pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-blue-100">
                ( 04 / START A BUILD )
              </p>
              <h2 className="font-display mt-4 text-5xl text-white sm:text-8xl">
                Let&apos;s Ship Something Real.
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-sm font-medium leading-relaxed text-blue-50">
                Available for select Q1/Q2 builds—from AI-native MVPs and
                high-throughput backends to interactive product launches.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:hello@josephx.dev"
                  className="inline-flex items-center gap-2 bg-[#f8faff] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#0c1021] transition-opacity hover:opacity-90"
                >
                  hello@josephx.dev <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 border border-white/40 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Combined Stack Index */}
          <div className="grid gap-8 border-b border-white/25 py-10 md:grid-cols-3">
            {SHARED_STACK.map((group) => (
              <div key={group.group}>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-blue-100">
                  {group.group}
                </h3>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.04em] leading-relaxed text-white">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>

          <footer className="flex flex-col items-start justify-between gap-4 pt-8 text-xs font-bold uppercase tracking-[0.05em] text-blue-100 sm:flex-row sm:items-center">
            <span>ACE // DUO — Joseph &amp; Thanmai</span>
            <div className="flex items-center gap-6">
              <a href="#duo" className="hover:text-white">
                Duo
              </a>
              <a href="#upcoming" className="hover:text-white">
                ACE AI
              </a>
              <a href="#delivered" className="hover:text-white">
                Delivered
              </a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  )
}
