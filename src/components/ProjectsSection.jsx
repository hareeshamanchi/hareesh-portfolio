import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Heritage Lens AI",
    description:
      "AI-powered cultural heritage platform using Computer Vision to digitize and analyze monument images. Built with Python & Streamlit.",
    techStack: ["Python", "Streamlit", "OpenCV", "TensorFlow", "AI/ML"],
    githubUrl: "https://github.com/hareeshamanchi",
    liveUrl: "https://hareeshamanchi.netlify.app",
    featured: true,
    initials: "HL",
  },
  {
    title: "Full Stack Task Manager",
    description:
      "End-to-end task management app with React frontend, Node.js + Express backend, and MongoDB database.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    githubUrl: "https://github.com/hareeshamanchi",
    liveUrl: null,
    featured: false,
    initials: "TM",
  },
  {
    title: "ML Sentiment API",
    description:
      "FastAPI microservice wrapping a trained sentiment classifier. Deployed to Railway with a minimal React frontend.",
    techStack: ["Python", "FastAPI", "Scikit-learn", "React", "Railway"],
    githubUrl: "https://github.com/hareeshamanchi",
    liveUrl: null,
    featured: false,
    initials: "SA",
  },
  {
    title: "Business Dashboard",
    description:
      "Employee and inventory management system built with Java and MySQL. Designed for enterprise environments.",
    techStack: ["Java", "MySQL", "JDBC", "Swing UI"],
    githubUrl: "https://github.com/hareeshamanchi",
    liveUrl: null,
    featured: false,
    initials: "BD",
  },
];

export default function ProjectsSection() {
  const featuredProject = projects.find((project) => project.featured);
  const regularProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="bg-[#0A0A0F] py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3">
            PROJECTS
          </p>

          <h2 className="text-4xl font-bold text-[#F1F0FF] mb-4">
            Things I've Built
          </h2>

          <p className="text-base text-[#8B8BA0]">
            Real projects — from idea to deployment
          </p>
        </motion.div>

        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#111118] border border-[#1E1E2E] rounded-2xl overflow-hidden flex flex-col lg:flex-row hover:border-[#6366F1]/50 hover:-translate-y-1 transition-all duration-300 mb-6"
          >
            <div className="relative lg:w-[40%] w-full min-h-[240px] flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
              <span className="text-6xl font-extrabold text-[#6366F1]/30">
                {featuredProject.initials}
              </span>

              <span className="absolute top-4 left-4 bg-[#6366F1]/10 text-[#6366F1] text-xs font-mono px-3 py-1 rounded-full border border-[#6366F1]/20">
                Featured
              </span>
            </div>

            <div className="lg:w-[60%] p-8">
              <h3 className="text-2xl font-bold text-[#F1F0FF] mb-3">
                {featuredProject.title}
              </h3>

              <p className="text-base text-[#8B8BA0] leading-relaxed mb-5">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {featuredProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[#1E1E2E] text-[#8B8BA0] font-mono text-xs px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#8B8BA0] hover:text-white"
                >
                  <FaGithub size={15} />
                  Code
                </a>

                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#6366F1]"
                >
                  <ExternalLink size={15} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularProjects.map((project) => (
            <div
              key={project.title}
              className="bg-[#111118] border border-[#1E1E2E] rounded-2xl overflow-hidden hover:border-[#6366F1]/50 transition-all duration-300"
            >
              <div className="h-44 flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a]">
                <span className="text-4xl font-extrabold text-[#6366F1]/25">
                  {project.initials}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#F1F0FF] mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-[#8B8BA0] mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#1E1E2E] text-[#8B8BA0] font-mono text-xs px-2 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#8B8BA0] hover:text-white"
                  >
                    <FaGithub size={15} />
                    Code
                  </a>

                  <span className="text-xs text-[#4A4A5E] font-mono">
                    In Progress...
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}