import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import GitHubSection from "./components/GitHubSection";
import AchievementsSection from "./components/AchievementsSection";
import CertificationsSection from "./components/CertificationsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skills" },
    { name: "GitHub", id: "github" },
    { name: "Contact", id: "contact" },
  ];

  const scrollToSection = (id) => {
    setMenuOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="bg-[#0A0A0F] text-[#F1F0FF] min-h-screen">
      <nav
        className={`fixed top-0 left-0 w-full z-50 border-b border-[#1E1E2E] backdrop-blur-md transition-all duration-300 ${
          scrolled ? "bg-[#0A0A0F]/95" : "bg-[#0A0A0F]/80"
        }`}
      >
        <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between">
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center text-lg font-bold text-[#F1F0FF]"
          >
            Hareesh
            <span className="text-[#6366F1] ml-1">.</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-sm text-[#8B8BA0] hover:text-[#F1F0FF] transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:hareeshamanchi@gmail.com"
              className="hidden md:inline-flex bg-[#6366F1] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#818CF8] transition-colors"
            >
              Hire Me
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-[#F1F0FF]"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden absolute top-16 right-4 bg-[#111118] border border-[#1E1E2E] rounded-xl p-4 flex flex-col gap-3 min-w-[180px]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-sm text-[#8B8BA0] hover:text-[#F1F0FF] transition-colors"
              >
                {link.name}
              </button>
            ))}

            <a
              href="mailto:hareeshamanchi@gmail.com"
              className="bg-[#6366F1] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#818CF8] transition-colors text-center mt-2"
            >
              Hire Me
            </a>
          </div>
        )}
      </nav>

      <main className="pt-16">
        <section id="home" className="scroll-mt-20">
          <HeroSection />
        </section>

        <section id="projects" className="scroll-mt-20">
          <ProjectsSection />
        </section>

        <section id="skills" className="scroll-mt-20">
          <SkillsSection />
        </section>

        <section id="about" className="scroll-mt-20">
          <AboutSection />
        </section>

        <section id="github" className="scroll-mt-20">
          <GitHubSection />
        </section>

        <section id="achievements" className="scroll-mt-20">
          <AchievementsSection />
        </section>

        <section id="certifications" className="scroll-mt-20">
          <CertificationsSection />
        </section>

        <section id="testimonials" className="scroll-mt-20">
          <TestimonialsSection />
        </section>

        <section id="contact" className="scroll-mt-20">
          <ContactSection />
        </section>
      </main>
    </div>
  );
}

export default App;