"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Sparkles, Briefcase, GraduationCap, FolderGit2 } from "lucide-react";
import { useData } from "@/hooks/useData";
import type { GitHubProfile, ContributionsResponse } from "@/lib/github";
import { playMechanicalClick } from "@/lib/sound";

const HERO_FALLBACK = {
  name: 'Saad Affan',
  initials: 'SA',
  role: 'AI Systems Builder',
  shortName: 'Saad Affan',
  description: '',
  tagline: '',
  image: '',
  resume: '',
  github: 'https://github.com/saad-affan12',
  linkedin: 'https://www.linkedin.com/in/saad-affan-566553319/',
  email: 'mailto:saadaffan.dev@gmail.com',
  instagram: '',
  location: 'Bengaluru, India',
  availability: 'Available',
  birthDate: '2006-09-12',
  portfolio: '',
  repo: ''
};

export default function MobileHero({
  profile,
  contributions,
}: {
  profile?: GitHubProfile | null;
  contributions?: ContributionsResponse | null;
}) {
  const personalInfo = useData("hero", HERO_FALLBACK);

  const [age, setAge] = useState({ years: 19, decimal: "97312136" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const birth = new Date(personalInfo.birthDate || "2006-09-12");

    const update = () => {
      const now = new Date();
      const diff = now.getTime() - birth.getTime();
      const years = diff / (365.25 * 24 * 60 * 60 * 1000);
      const whole = Math.floor(years);
      const decimal = String(years - whole).replace("0.", "").slice(0, 8).padEnd(8, "0");
      setAge({ years: whole, decimal });
    };

    update();
    const id = setInterval(update, 100);
    return () => clearInterval(id);
  }, [personalInfo.birthDate]);

  const repos = profile?.public_repos ?? 14;
  const totalContributions = contributions?.total
    ? Object.values(contributions.total).reduce((a, b) => a + b, 0)
    : 719;

  return (
    <div className="block md:hidden pt-20 pb-8 px-4 w-full">
      {/* Top Identity Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-card/90 backdrop-blur-xl p-5 shadow-lg">
        {/* Header row: Avatar + Name + Live Badge */}
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="size-16 rounded-full overflow-hidden ring-2 ring-accent/40 shadow-md">
              <img
                src={personalInfo.image || "/profile.jpg"}
                alt={personalInfo.name}
                className="size-full object-cover"
              />
            </div>
            <span className="absolute bottom-0 right-0 flex size-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-3.5 bg-emerald-500 ring-2 ring-white dark:ring-black" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white truncate">
                {personalInfo.shortName}
              </h1>
              <span className="rounded bg-accent/10 px-1.5 py-0.5 text-[9px] font-mono font-semibold text-accent shrink-0">
                AI_SYS
              </span>
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
              {personalInfo.role} • Full-Stack
            </p>
            {mounted && (
              <p className="text-[10px] font-mono tabular-nums text-accent mt-0.5">
                been on earth for {age.years}.{age.decimal}y
              </p>
            )}
          </div>
        </div>

        {/* Opportunity Pill */}
        <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Open to AI & Engineering roles
          </span>
          <span className="font-mono text-[10px] text-slate-400">VIT Vellore</span>
        </div>
      </div>

      {/* Swipeable Quick-Stats Strip */}
      <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-none py-1 -mx-4 px-4 snap-x">
        <div className="snap-start shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-accent/25 bg-accent/5 dark:bg-accent/10 text-xs">
          <Briefcase className="w-3.5 h-3.5 text-accent" />
          <span className="font-bold text-slate-900 dark:text-white">Ex-Intern @ SuperCX</span>
        </div>
        <div className="snap-start shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-xs">
          <GraduationCap className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          <span className="font-medium text-slate-700 dark:text-slate-300">CS @ VIT Vellore</span>
        </div>
        <div className="snap-start shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-medium text-slate-700 dark:text-slate-300">10+ Projects</span>
        </div>
        <div className="snap-start shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-xs">
          <FolderGit2 className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-medium text-slate-700 dark:text-slate-300">{repos} Repos • {totalContributions} Contribs</span>
        </div>
      </div>

      {/* Main Touch CTAs */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Link
          href="#projects"
          onClick={() => playMechanicalClick()}
          className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-accent text-white font-semibold text-xs shadow-md shadow-accent/20 active:scale-95 transition-all text-center"
        >
          View Projects
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
        <a
          href={personalInfo.resume}
          onClick={() => playMechanicalClick()}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl border border-slate-300 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] text-slate-800 dark:text-white font-medium text-xs active:scale-95 transition-all text-center"
        >
          <Download className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          Resume
        </a>
      </div>

      {/* Social Strip */}
      <div className="mt-2.5 flex items-center justify-center gap-2 py-1">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:text-accent transition-colors"
          title="GitHub"
        >
          <Github className="w-4 h-4" />
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:text-accent transition-colors"
          title="LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href={personalInfo.email}
          className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:text-accent transition-colors"
          title="Email"
        >
          <Mail className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
