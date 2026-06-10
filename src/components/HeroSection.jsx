import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function HeroSection() {
  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen bg-[#0A0A0F] relative overflow-hidden flex flex-col items-center justify-center px-4"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div
        className="absolute w-[600px] h-[600px] z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
        }}
      />

      <motion.div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0 }}
        >
          <span className="inline-block mb-7 px-4 py-1.5 rounded-full border border-[#10B981]/20 bg-[#0D1F17] text-[#10B981] font-mono text-xs">
            🟢 Open to internships · Summer 2026
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-[40px] sm:text-[68px] leading-none font-extrabold tracking-tight text-[#F1F0FF] mb-3">
            Hareesh Amanchi
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-lg sm:text-[22px] font-medium text-[#8B8BA0] mb-5">
            Full Stack Developer & AI Engineer
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="max-w-[520px] mx-auto mb-9 text-base text-[#8B8BA0] leading-relaxed">
            Computer Science undergraduate at MITS, Andhra Pradesh · CGPA 8.81.
            Building AI applications, clean web interfaces, and competing in
            national hackathons.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={scrollToProjects}
              className="bg-[#6366F1] text-white font-semibold text-sm px-7 py-3.5 rounded-[10px] hover:bg-[#818CF8] hover:scale-[1.02] transition-all duration-200"
            >
              View My Projects
            </button>

            <a
              href="/resume.pdf"
              download
              className="text-center bg-transparent text-[#F1F0FF] font-semibold text-sm px-7 py-3.5 rounded-[10px] border border-[#1E1E2E] hover:border-[#6366F1] hover:text-[#6366F1] transition-all duration-200"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex gap-5 justify-center">
            <a
              href="https://github.com/hareeshamanchi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A4A5E] hover:text-[#F1F0FF] transition-colors duration-150"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/hareeshamanchi/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A4A5E] hover:text-[#F1F0FF] transition-colors duration-150"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 w-full flex flex-col items-center z-10">
        <span className="font-mono text-[11px] text-[#4A4A5E] mb-1">
          scroll to explore
        </span>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={16} className="text-[#4A4A5E]" />
        </motion.div>
      </div>
    </section>
  );
}