import { fetchGitHubProfile, fetchGitHubContributions } from "@/lib/github";

export const revalidate = 3600;

import Hero from "@/components/sections/Hero";
import VelocityScrollMarquee from "@/components/effects/VelocityScrollMarquee";
import ScrollTextReveal from "@/components/effects/ScrollTextReveal";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import SuperCXSection from "@/components/sections/SuperCXSection";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import GitHubContributions from "@/components/sections/GitHubContributions";
import Setup from "@/components/sections/Setup";
import Philosophy from "@/components/sections/Philosophy";
import Sponsor from "@/components/sections/Sponsor";
import Contact from "@/components/sections/Contact";

export default async function Home() {
  const [profile, contributions] = await Promise.all([
    fetchGitHubProfile().catch(() => null),
    fetchGitHubContributions().catch(() => null),
  ]);

  return (
    <>
      <Hero profile={profile} contributions={contributions} />
      <VelocityScrollMarquee />
      <ScrollTextReveal
        eyebrow="Architectural Statement"
        text="I build resilient full-stack systems, modern mobile interfaces, and intelligent machine learning workflows designed for real-world impact and high-performance scale."
      />
      <Skills />
      <Experience />
      <SuperCXSection />
      <Projects />
      <Education />
      <GitHubContributions profile={profile} contributions={contributions} />
      <Setup />
      <Philosophy />
      <Sponsor />
      <Contact />
    </>
  );
}
