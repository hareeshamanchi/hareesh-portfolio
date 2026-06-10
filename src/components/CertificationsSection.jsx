import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  Lightbulb,
  Rocket,
  ExternalLink,
} from "lucide-react";

const certifications = [
  {
    name: "Artificial Intelligence Primer",
    issuer: "Infosys Springboard",
    date: "Jun 2025",
    credentialUrl: "#",
    icon: Brain,
    accentColor: "#6366F1",
  },
  {
    name: "Principles of Generative AI",
    issuer: "Winasoar",
    date: "Jun 2025",
    credentialUrl: "#",
    icon: Sparkles,
    accentColor: "#8B5CF6",
  },
  {
    name: "Design, Technology and Innovation",
    issuer: "NPTEL",
    date: "Mar 2025",
    credentialUrl: "#",
    icon: Lightbulb,
    accentColor: "#06B6D4",
  },
  {
    name: "Understanding Incubation & Entrepreneurship",
    issuer: "NPTEL",
    date: "Apr 2025",
    credentialUrl: "#",
    icon: Rocket,
    accentColor: "#10B981",
  },
];

export default function CertificationsSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="certifications" className="bg-[#0A0A0F] py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3">
            CERTIFICATIONS
          </p>

          <h2 className="text-4xl font-bold text-[#F1F0FF] mb-4">
            Credentials & Learning
          </h2>

          <p className="text-base text-[#8B8BA0]">
            Verified skills from recognized platforms
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;

            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  borderColor:
                    hoveredIndex === index
                      ? `${cert.accentColor}66`
                      : "#1E1E2E",
                }}
                className="bg-[#111118] border rounded-2xl p-6 flex flex-col hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="p-3 rounded-xl"
                    style={{
                      backgroundColor: `${cert.accentColor}26`,
                    }}
                  >
                    <Icon
                      size={22}
                      style={{
                        color: cert.accentColor,
                      }}
                    />
                  </div>

                  <span className="font-mono text-xs text-[#4A4A5E] bg-[#0A0A0F] px-2.5 py-1 rounded-lg border border-[#1E1E2E]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[#F1F0FF] mb-1 leading-snug">
                  {cert.name}
                </h3>

                <p
                  className="font-mono text-xs mb-4"
                  style={{
                    color: cert.accentColor,
                  }}
                >
                  {cert.issuer}
                </p>

                <div className="mt-auto pt-4 border-t border-[#1E1E2E]">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium hover:opacity-80 transition-opacity"
                    style={{
                      color: cert.accentColor,
                    }}
                  >
                    <ExternalLink size={14} />
                    <span>View Certificate</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}