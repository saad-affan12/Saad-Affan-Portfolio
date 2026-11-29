"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Calendar, Building2, Sparkles, ArrowRight, Briefcase, Cpu, Camera, Shield, Zap, GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { useData } from "@/hooks/useData";
import { fadeInUp, staggerContainer } from "@/lib/utils";
import TiltCard from "@/components/effects/TiltCard";

function getTimelineIcon(item: any) {
  const role = (item.role || "").toLowerCase();
  const company = (item.company || "").toLowerCase();
  const type = (item.type || "").toLowerCase();

  if (company.includes("supercx")) return <Briefcase size={14} className="text-accent" />;
  if (company.includes("attendance")) return <Camera size={14} className="text-purple-400" />;
  if (company.includes("vote")) return <Shield size={14} className="text-emerald-400" />;
  if (company.includes("neuroadaptive")) return <Zap size={14} className="text-amber-400" />;
  if (company.includes("stress")) return <Cpu size={14} className="text-pink-400" />;
  if (role.includes("member") || type.includes("club")) return <Sparkles size={14} className="text-indigo-400" />;
  return <GraduationCap size={14} className="text-blue-400" />;
}

export default function Experience() {
  const roadmap = useData('roadmap', []);
  const firstNonProjectIndex = roadmap.findIndex((r) => r.type !== "project");
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.3"],
  });
  const lineHeight = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 280,
    damping: 32,
  });

  return (
    <section id="experience" className="py-24 relative">
      <div className="cinematic-container">
        <SectionHeading
          eyebrow="Experience & Projects"
          title="Journey So Far"
          description="Academic projects, club involvement, and hands-on work building real systems."
        />

        <div ref={timelineRef} className="relative mt-14">
          {/* Static Track */}
          <div className="absolute left-[1.125rem] top-0 bottom-0 w-[2px] bg-border/20 hidden sm:block" />
          {/* Active Scrubbed Laser Progress Line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[1.125rem] top-0 w-[2px] bg-gradient-to-b from-accent via-purple-400 to-pink-500 shadow-[0_0_14px_rgba(124,58,237,0.8)] hidden sm:block origin-top z-0"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            {roadmap.map((item, index) => {
              const isProject = item.type === "project";
              const isFirstProject =
                isProject && roadmap[index - 1]?.type !== "project";
              const isCurrentRole = index === firstNonProjectIndex;

              return (
                <motion.div
                  key={`${item.role || ''}-${item.company || ''}-${index}`}
                  variants={fadeInUp}
                  className="relative pl-0 sm:pl-12"
                >
                  {isFirstProject && (
                    <>
                      <hr className="section-divider my-8 sm:my-10" />
                      <div className="text-xs font-semibold tracking-widest uppercase text-subtle mb-4 sm:mb-6 flex items-center gap-2">
                        <span className="w-4 h-px bg-subtle/30" />
                        Featured Projects
                      </div>
                    </>
                  )}

                  {/* Storytelling Timeline Icon Node */}
                  <div className="absolute left-0 top-5 hidden sm:flex items-center justify-center size-9 rounded-full border border-border bg-card shadow-md z-10 hover:border-accent/40 hover:shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all duration-300">
                    {isCurrentRole && item.period?.toLowerCase().includes("present") ? (
                      <span className="relative flex size-full items-center justify-center rounded-full bg-accent/5">
                        <span className="animate-ping absolute inline-flex size-full rounded-full bg-accent/20 opacity-75" />
                        {getTimelineIcon(item)}
                      </span>
                    ) : (
                      getTimelineIcon(item)
                    )}
                  </div>

                  <TiltCard className="w-full">
                    <div className={`group relative bg-card border rounded-xl transition-colors duration-300 ${isCurrentRole ? "border-accent/30 shadow-[0_0_20px_rgba(99,102,241,0.05)] p-6" : "border-border p-5"}`}>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                        <div className="space-y-2 sm:space-y-3 flex-1">
                          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                            <h3 className={`font-bold text-foreground ${isCurrentRole ? "text-lg" : "text-base"}`}>{item.role}</h3>
                            {isCurrentRole && item.period?.toLowerCase().includes("present") && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-0.5 text-[10px] font-medium text-accent border border-accent/20">
                                <span className="relative flex size-1.5">
                                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                                </span>
                                Currently Building @ {item.company}
                              </span>
                            )}
                            {item.badge && (!isCurrentRole || !item.period?.toLowerCase().includes("present")) && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-accent/8 px-2.5 py-0.5 text-[10px] font-medium text-accent border border-accent/10">
                                <Sparkles size={10} />
                                {item.badge}
                              </span>
                            )}
                            {item.type && item.type !== "project" && (!isCurrentRole || !item.period?.toLowerCase().includes("present")) && (
                              <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-medium text-subtle">
                                {item.type}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 sm:gap-4 text-xs text-subtle flex-wrap">
                            <span className="flex items-center gap-2">
                              <Building2 size={12} />
                              {item.logo ? (
                                <span className={`flex items-center justify-center rounded-md p-0.5 ${isCurrentRole ? "p-1" : ""}`}>
                                  <img
                                    src={item.logo}
                                    alt={(item.company || 'Company') + ' logo'}
                                    className={`object-contain rounded-md ${isCurrentRole ? "w-10 h-10 sm:w-12 sm:h-12" : "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"}`}
                                  />
                                </span>
                              ) : null}
                              <span>{item.company}</span>
                            </span>
                            <span className="flex items-center gap-1.5 font-mono">
                              <Calendar size={12} />
                              {item.period}
                            </span>
                            {item.location && (
                              <span className="flex items-center gap-1.5 text-subtle">
                                <MapPin size={12} />
                                {item.location}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                          {item.highlights && item.highlights.length > 0 && (
                            <ul className="space-y-1.5 pt-1">
                              {item.highlights.slice(0, isCurrentRole ? 5 : 3).map((h, i) => (
                                <li key={i} className="text-[13px] text-subtle flex items-start gap-2">
                                  <ArrowRight size={12} className="text-accent mt-0.5 shrink-0" />
                                  {h}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
