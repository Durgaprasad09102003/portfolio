import React from "react";
import HeroSection from "../../components/HeroSection/HeroSection";

import SkillSection from "../../components/SkillSection/SkillSection";
import AboutSection from "../../components/AboutSection/AboutSection";
import StatsSection from "../../components/StatsSection/StatsSection";
import WhatIDo from "../../components/WhatIDo/WhatIDo";
import ProjectSection from "../../components/ProjectSection/ProjectSection";
import Experience from "../../components/ExperienceList/Experience";
import Education from "../../components/ExperienceList/Education";
import ContactSection from "../../components/ContactSection/ContactSection";
import FooterSection from "../../components/FooterSection/FooterSection";

export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <SkillSection />
        <AboutSection />
        <StatsSection />
        <WhatIDo />
        <ProjectSection featured />
        <Experience />
        <Education />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
