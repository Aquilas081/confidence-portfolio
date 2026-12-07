import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { ExperienceSection } from "@/components/sections/experience";
import { EducationSection } from "@/components/sections/education";
import { ServicesSection } from "@/components/sections/services";
import { InsightsSection } from "@/components/sections/insights";
import { ContactSection } from "@/components/sections/contact";
import { Marquee } from "@/components/sections/marquee";
import { hero } from "@/content/about";

export const metadata: Metadata = {
  title: "AI Engineer, Data Professional & Legal Practitioner",
  description:
    "Confidence Okwelle — a Nigerian legal practitioner and developing AI engineer bridging law, data and artificial intelligence. Explore projects, expertise and writing.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <Marquee items={hero.marquee} />

      <AboutSection />
      <Divider />
      <SkillsSection />
      <Divider />
      <ProjectsSection />
      <Divider />
      <ExperienceSection />
      <Divider />
      <EducationSection />
      <Divider />
      <ServicesSection />
      <Divider />
      <InsightsSection />
      <ContactSection />
    </>
  );
}

function Divider() {
  return (
    <div className="container-page">
      <div className="rule-fade" />
    </div>
  );
}
