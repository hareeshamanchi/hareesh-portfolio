import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Brain,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    category: "Languages",
    icon: Code2,
    skills: ["Python", "C", "Java", "JavaScript", "SQL"],
  },
  {
    category: "Frontend",
    icon: Layout,
    skills: ["React", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "FastAPI", "REST APIs"],
  },
  {
    category: "AI / ML",
    icon: Brain,
    skills: [
      "TensorFlow",
      "OpenCV",
      "Scikit-learn",
      "Streamlit",
      "LangChain",
    ],
  },
  {
    category: "Tools & DevOps",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Postman",
      "Netlify",
      "Railway",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-[#0A0A0F] py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3">
            SKILLS
          </p>

          <h2 className="text-4xl font-bold text-[#F1F0FF] mb-4">
            What I Work With
          </h2>

          <p className="text-base text-[#8B8BA0]">
            Tools and technologies I use to build things
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className={`bg-[#111118] border border-[#1E1E2E] rounded-2xl p-6 hover:border-[#6366F1]/40 hover:-translate-y-1 transition-all duration-300 ${
                  index === 4 ? "lg:col-start-2" : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-[#6366F1]/10 p-2.5 rounded-xl">
                    <Icon
                      size={18}
                      className="text-[#6366F1]"
                    />
                  </div>

                  <h3 className="text-base font-semibold text-[#F1F0FF]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-[#0A0A0F] border border-[#1E1E2E] text-[#8B8BA0] font-mono text-xs px-3 py-1.5 rounded-lg hover:border-[#6366F1]/50 hover:text-[#6366F1] transition-all duration-150"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}