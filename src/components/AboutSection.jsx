import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  GraduationCap,
  BarChart2,
  MessageCircle,
} from "lucide-react";

const infoChips = [
  {
    icon: MapPin,
    label: "Madanapalle, Andhra Pradesh",
  },
  {
    icon: GraduationCap,
    label: "MITS — B.Tech AI (2023–2027)",
  },
  {
    icon: BarChart2,
    label: "CGPA 8.81",
  },
  {
    icon: MessageCircle,
    label: "Telugu, English",
  },
];

export default function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="bg-[#0A0A0F] py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {!imageError ? (
                <img
                  src="/avatar.jpg"
                  alt="Hareesh Amanchi"
                  onError={() => setImageError(true)}
                  className="w-64 h-64 rounded-full object-cover border-4 border-[#6366F1]/30"
                />
              ) : (
                <div className="w-64 h-64 rounded-full border-4 border-[#6366F1]/30 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center">
                  <span className="text-6xl font-extrabold text-[#6366F1]/40">
                    HA
                  </span>
                </div>
              )}

              <div className="absolute bottom-4 right-4 bg-[#111118] border border-[#1E1E2E] rounded-xl px-4 py-2">
                <span className="text-xs font-mono text-[#10B981]">
                  Open to work 🟢
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3 uppercase">
              ABOUT ME
            </p>

            <h2 className="text-4xl font-bold text-[#F1F0FF] leading-tight mb-6">
              Passionate about building things that matter
            </h2>

            <p className="text-base text-[#8B8BA0] leading-relaxed mb-4">
              I'm a Computer Science student at MITS specializing in Artificial
              Intelligence, with a CGPA of 8.81. I got into software
              development because I wanted to build things that didn't exist yet
              — starting with Heritage Lens AI, an application that uses
              computer vision to make cultural heritage accessible to everyone.
            </p>

            <p className="text-base text-[#8B8BA0] leading-relaxed mb-8">
              What drives me isn't the technology itself — it's the gap between
              what a problem looks like and what solving it actually requires.
              I've competed in national hackathons, won competitions, and I
              spend weekends learning new tools and contributing to projects I
              care about.
            </p>

            <div className="flex flex-col gap-3">
              {infoChips.map((chip, index) => {
                const Icon = chip.icon;

                return (
                  <motion.div
                    key={chip.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + index * 0.1,
                    }}
                    className="flex items-center gap-3"
                  >
                    <div className="bg-[#6366F1]/10 p-2 rounded-lg">
                      <Icon
                        size={16}
                        className="text-[#6366F1]"
                      />
                    </div>

                    <span className="text-sm text-[#8B8BA0] font-medium">
                      {chip.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}