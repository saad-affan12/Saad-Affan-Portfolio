"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, LayoutGrid, Network, Code2 } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import { useData } from "@/hooks/useData";
import { fadeInUp, staggerContainer } from "@/lib/utils";
import TiltCard from "@/components/effects/TiltCard";
import SystemArchitectureFlow from "@/components/sections/SystemArchitectureFlow";
import ProjectPayloadModal from "@/components/shared/ProjectPayloadModal";

import { useBackgroundState } from "@/components/providers/BackgroundStateProvider";

const projectColors = [
  "from-[#6366F1]/20 via-[#4F46E5]/10 to-[#4338CA]/5",
  "from-[#8B5CF6]/20 via-[#7C3AED]/10 to-[#6D28D9]/5",
  "from-[#06B6D4]/20 via-[#0891B2]/10 to-[#0E7490]/5",
  "from-[#F59E0B]/20 via-[#D97706]/10 to-[#B45309]/5",
];

export default function Projects() {
  const projects = useData('projects', []);
  const { setActiveDiagram } = useBackgroundState();
  const [viewMode, setViewMode] = useState<"projects" | "architecture">("projects");
  const [activePayloadProject, setActivePayloadProject] = useState<any | null>(null);

  const getDiagramKey = (name: string) => {
    const n = (name || "").toLowerCase();
    if (n.includes("attendance") || n.includes("smart")) return "smart-attendance";
    if (n.includes("vote") || n.includes("secure")) return "secure-vote";
    if (n.includes("adaptive") || n.includes("neuro")) return "neuroadaptive";
    if (n.includes("stress") || n.includes("student")) return "student-stress";
    return "default";
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="cinematic-container">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          description="Real-world projects built with focus on performance, architecture, and clean design."
        />

        {/* View Mode Toggle */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-1 p-1 rounded-full border border-slate-300 dark:border-white/10 bg-slate-100/90 dark:bg-white/[0.04] backdrop-blur-md">
            <button
              onClick={() => setViewMode("projects")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                viewMode === "projects"
                  ? "bg-accent text-white shadow-sm font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Featured Projects ({projects.length})
            </button>
            <button
              onClick={() => setViewMode("architecture")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                viewMode === "architecture"
                  ? "bg-accent text-white shadow-sm font-semibold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>System Topology</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </button>
          </div>
        </div>

        {viewMode === "projects" ? (
          <>
            {/* Mobile Horizontal Snap Carousel */}
            <div className="md:hidden mt-8">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3 px-1">
                <span className="font-mono text-[11px] text-accent font-semibold tracking-wider">SWIPE_TO_EXPLORE ➔</span>
                <span className="font-mono text-[10px] text-slate-400">{projects.length} PROJECTS</span>
              </div>
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-4 -mx-4 px-4">
                {projects.map((project, index) => (
                  <div
                    key={`mobile-${project.name}`}
                    className="snap-center shrink-0 w-[85vw] max-w-[340px] rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-card shadow-lg overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-card">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.name}
                          className="size-full object-cover"
                        />
                      ) : (
                        <div className="size-full flex items-center justify-center bg-accent/10 text-accent font-bold text-2xl font-mono">
                          {project.name.slice(0, 3)}
                        </div>
                      )}
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-white">
                        0{index + 1}
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-base text-foreground line-clamp-1">
                          {project.name}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {(project.tags || []).slice(0, 3).map((tag: string) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-accent/10 text-accent border border-accent/15"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5 pt-2 border-t border-border/60">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="flex-1 py-2 px-3 rounded-lg bg-accent text-white text-xs font-semibold text-center active:scale-95 transition-all"
                        >
                          Details
                        </Link>
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="py-2 px-3 rounded-lg border border-border text-foreground text-xs font-medium text-center active:scale-95 transition-all"
                          >
                            Live
                          </a>
                        )}
                        <button
                          onClick={() => setActivePayloadProject(project)}
                          className="py-2 px-3 rounded-lg border border-border text-muted-foreground hover:text-accent text-xs font-mono text-center active:scale-95 transition-all"
                          title="API Spec"
                        >
                          Spec
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop 2-Column Grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mt-14 hidden md:grid md:grid-cols-2 gap-6"
            >
          {projects.map((project, index) => {
            const initials = (project.name || "").split(" ").map((w) => w ? w[0] : "").join("").slice(0, 3);
            const isFeatured = index === 0;

            return (
              <motion.div
                key={project.name}
                variants={fadeInUp}
                className={isFeatured ? "md:col-span-2" : ""}
              >
                <TiltCard className="h-full">
                  <div
                    onMouseEnter={() => setActiveDiagram(getDiagramKey(project.name))}
                    onMouseLeave={() => setActiveDiagram("default")}
                    className="group relative bg-card border border-border rounded-xl overflow-hidden h-full transition-all duration-500 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.12)]"
                  >
                    <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-accent/15 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm pointer-events-none" />
                    <div className="relative w-full aspect-video bg-card overflow-hidden">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.name} preview`}
                          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading={index < 2 ? "eager" : "lazy"}
                        />
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${projectColors[index % projectColors.length]}`} />
                      )}
                      {!project.image && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-5xl font-bold text-foreground/5 select-none tracking-tighter">
                            {initials}
                          </div>
                        </div>
                      )}
                      <div className="absolute top-2 right-2 bg-card/80 backdrop-blur-sm rounded-full px-2 py-0.5 text-[10px] font-mono text-muted-foreground border border-border">
                        {project.date}
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 space-y-3">
                      <h3 className="text-lg font-semibold text-foreground">
                        {project.name}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
                        {project.description}
                      </p>

                      {project.metrics && project.metrics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.metrics.map((m: string) => (
                            <span
                              key={m}
                              className="inline-flex items-center gap-1 rounded-md bg-accent/5 px-2 py-0.5 text-[10px] font-medium text-accent/80 border border-accent/8"
                            >
                              <span className="size-1 rounded-full bg-accent/40" />
                              {m}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5">
                        {(project.tags || []).slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-full bg-accent/8 px-2.5 py-1 text-[10px] font-medium text-accent border border-accent/10"
                          >
                            {tag}
                          </span>
                        ))}
                        {(project.tags || []).length > 3 && (
                          <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium text-subtle">
                            +{(project.tags || []).length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110 active:scale-[0.98] transition-all flex-1 sm:flex-none"
                        >
                          Case Study
                        </Link>
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 active:scale-[0.98] transition-all flex-1 sm:flex-none"
                          >
                            <ExternalLink size={12} />
                            Live
                          </a>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 active:scale-[0.98] transition-all flex-1 sm:flex-none"
                        >
                          <Github size={12} />
                          Source
                        </a>
                        <button
                          type="button"
                          onClick={() => setActivePayloadProject(project)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-mono font-medium text-muted-foreground hover:text-accent hover:border-accent/40 hover:bg-accent/5 active:scale-[0.98] transition-all flex-1 sm:flex-none"
                          title="Inspect API Spec & Architecture"
                        >
                          <Code2 size={12} />
                          Spec
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/saad-affan12"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View all on GitHub
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </>
    ) : (
      <SystemArchitectureFlow />
    )}
  </div>

  <ProjectPayloadModal
    project={activePayloadProject}
    onClose={() => setActivePayloadProject(null)}
  />
</section>
  );
}
