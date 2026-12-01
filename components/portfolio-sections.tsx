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
  const [selectedId, setSelectedId] = React.useState<string>(
    DELIVERED_PROJECTS[0].id,
  )
  const [copied, setCopied] = React.useState(false)

  const filteredProjects =
    activeCategory === "All"
      ? DELIVERED_PROJECTS
      : DELIVERED_PROJECTS.filter((p) => p.category === activeCategory)

  const activeProject =
    filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0]

  React.useEffect(() => {
    if (
      filteredProjects.length > 0 &&
      !filteredProjects.some((p) => p.id === selectedId)
    ) {
      setSelectedId(filteredProjects[0].id)
    }
  }, [activeCategory, filteredProjects, selectedId])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@acestudio.dev")
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative z-10">
      {/* 1. THE DUO — Editorial Split Spread on Crisp Off-White */}
      <section id="duo" className="bg-[#f5f7ff] text-[#090d16]">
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
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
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

      {/* 2. DELIVERED WORK — Interactive Editorial Index + Sticky Preview Stage */}
      <section
        id="delivered"
        className="bg-[#0e121e] text-[#f0f4ff]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#60a5fa]">
                ( 02 / BUILT &amp; DELIVERED )
              </p>
              <h2 className="font-display mt-3 text-5xl text-white sm:text-7xl">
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
                        ? "bg-[#1a73e8] text-white"
                        : "border border-white/15 text-slate-300 hover:border-white/40 hover:text-white",
                    )}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            {/* Left: Editorial Index Rows */}
            <div className="divide-y divide-white/10 border-b border-white/10">
              {filteredProjects.map((project, idx) => {
                const isSelected = activeProject?.id === project.id
                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setSelectedId(project.id)}
                    onClick={() => setSelectedId(project.id)}
                    className={cn(
                      "group cursor-pointer py-6 transition-colors",
                      isSelected ? "bg-white/[0.03]" : "hover:bg-white/[0.02]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4 px-2 sm:px-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={cn(
                            "font-mono text-xs font-bold",
                            isSelected ? "text-[#60a5fa]" : "text-slate-500",
                          )}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <h3
                            className={cn(
                              "font-display text-3xl transition-colors sm:text-5xl",
                              isSelected
                                ? "text-white"
                                : "text-slate-300 group-hover:text-white",
                            )}
                          >
                            {project.title}
                          </h3>
                          <p className="mt-2 max-w-xl text-sm font-medium text-slate-400">
                            {project.tagline}
                          </p>
                          <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[#93c5fd]">
                            {project.split}
                          </p>
                        </div>
                      </div>

                      <div className="hidden shrink-0 text-right sm:block">
                        <span className="block font-mono text-xs text-slate-300">
                          {project.year}
                        </span>
                        <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Right: Sticky Preview Stage */}
            {activeProject && (
              <div className="lg:sticky lg:top-8">
                <div className="border border-white/15 bg-[#070911]">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-900">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="h-full w-full object-cover transition-transform duration-500"
                    />
                    <div className="absolute left-3 top-3 bg-[#070911]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                      {activeProject.timeline}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-3">
                      <h4 className="font-display text-3xl text-white">
                        {activeProject.title}
                      </h4>
                      <span className="font-mono text-xs uppercase text-slate-400">
                        {activeProject.category}
                      </span>
                    </div>

                    <p className="mt-4 border-l-2 border-[#1a73e8] pl-3 text-sm font-semibold text-[#93c5fd]">
                      {activeProject.outcome}
                    </p>

                    <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {activeProject.stack.join(" · ")}
                    </p>

                    <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-[0.06em]">
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#1a73e8] px-4 py-2.5 text-white transition-colors hover:bg-[#1557b0]"
                      >
                        Live Preview <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2.5 text-slate-200 transition-colors hover:border-white hover:text-white"
                      >
                        Source Code <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. UPCOMING / FLAGSHIP ACE AI — Asymmetric Editorial Roadmap on Gemini Lavender */}
      <section id="upcoming" className="bg-[#e8ecff] text-[#0c1021]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-10 lg:self-start">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6d28d9]">
                ( 03 / {FLAGSHIP_UPCOMING.codename} )
              </p>
              <h2 className="font-display mt-3 text-6xl text-[#0c1021] sm:text-8xl">
                {FLAGSHIP_UPCOMING.title}
              </h2>
              <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-slate-700">
                {FLAGSHIP_UPCOMING.description}
              </p>

              <div className="mt-6 border border-[#0c1021]/15 bg-white/75 p-4">
                <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider">
                  <span className="text-[#6d28d9]">{FLAGSHIP_UPCOMING.eta}</span>
                  <span className="text-[#1a73e8]">
                    {FLAGSHIP_UPCOMING.progress}% CORE READY
                  </span>
                </div>
                <div className="mt-2.5 h-[3px] w-full bg-[#0c1021]/10">
                  <div
                    className="h-full bg-gradient-to-r from-[#1a73e8] via-[#9b72cb] to-[#d96570]"
                    style={{ width: `${FLAGSHIP_UPCOMING.progress}%` }}
                  />
                </div>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-slate-600">
                  {FLAGSHIP_UPCOMING.stack.join(" · ")}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 border border-[#0c1021]/20 bg-white/70 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0c1021]">
                <Sparkles className="h-3.5 w-3.5 text-[#1a73e8]" />
                {FLAGSHIP_UPCOMING.modules.length} Vertical Modules
              </div>
            </div>

            <div className="divide-y divide-[#0c1021]/15 border-y border-[#0c1021]/15">
              {FLAGSHIP_UPCOMING.modules.map((mod) => (
                <article key={mod.id} className="py-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#6d28d9]">
                      {mod.domain}
                    </span>
                    <span className="bg-[#0c1021] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      ACE AI MODULE
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-4xl text-[#0c1021] sm:text-5xl">
                    {mod.name}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-slate-700">
                    {mod.summary}
                  </p>
                </article>
              ))}
            </div>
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
                  href="mailto:hello@acestudio.dev"
                  className="inline-flex items-center gap-2 bg-[#f8faff] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#0c1021] transition-opacity hover:opacity-90"
                >
                  hello@acestudio.dev <ArrowUpRight className="h-4 w-4" />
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
              <a href="#delivered" className="hover:text-white">
                Delivered
              </a>
              <a href="#upcoming" className="hover:text-white">
                Upcoming
              </a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  )
}
