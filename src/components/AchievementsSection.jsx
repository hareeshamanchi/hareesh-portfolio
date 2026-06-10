import React from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Zap,
  Star,
  Award,
} from "lucide-react";

const achievements = [
  {
    prize: "Runner-Up",
    badgeColor: "silver",
    event: "IDEATHON 2023",
    organizer: "Mechanical Dept., MITS",
    description:
      "Built 'Farm Guardian' — an AI-based crop disease detection tool. Competed against 40+ teams from across the university.",
    year: "2023",
    icon: Trophy,
  },
  {
    prize: "Finalist",
    badgeColor: "gold",
    event: "INNOSPARK 1.0",
    organizer: "National Hackathon · CSI + CSE MITS",
    description:
      "Cleared two rounds of evaluation among 200+ participants with an IoT-based health monitoring solution.",
    year: "2023",
    icon: Zap,
  },
  {
    prize: "1st Prize",
    badgeColor: "gold",
    event: "CINECRAFT — Script Writing",
    organizer: "FMC, MITS",
    description:
      "Won first place for a short film script exploring the ethics of artificial intelligence in modern society.",
    year: "2023",
    icon: Star,
  },
  {
    prize: "Finalist",
    badgeColor: "silver",
    event: "Smart India Hackathon",
    organizer: "Government of India",
    description:
      "Built an AI-powered health portal. Selected as institutional finalist representing MITS at the national level.",
    year: "2024",
    icon: Award,
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="bg-[#0A0A0F] py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3">
            ACHIEVEMENTS
          </p>

          <h2 className="text-4xl font-bold text-[#F1F0FF] mb-4">
            Recognition & Wins
          </h2>

          <p className="text-base text-[#8B8BA0]">
            Competing, building, and learning at every stage
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-[2px] bg-[#1E1E2E] lg:-translate-x-1/2" />

          <div className="space-y-10">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={achievement.event}
                  className={`relative flex ${
                    isLeft ? "lg:justify-start" : "lg:justify-end"
                  } justify-end`}
                >
                  <div className="absolute left-4 lg:left-1/2 top-8 w-4 h-4 rounded-full bg-[#6366F1] border-4 border-[#0A0A0F] z-10 lg:-translate-x-1/2" />

                  <motion.div
                    initial={
                      window.innerWidth >= 1024
                        ? {
                            opacity: 0,
                            x: isLeft ? -40 : 40,
                          }
                        : {
                            opacity: 0,
                            y: 30,
                          }
                    }
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.15,
                    }}
                    className="w-[calc(100%-3rem)] lg:w-[45%] bg-[#111118] border border-[#1E1E2E] rounded-2xl p-6 hover:border-[#6366F1]/40 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span
                        className={`font-mono text-xs px-3 py-1 rounded-full font-medium ${
                          achievement.badgeColor === "gold"
                            ? "bg-[#1C1A00] text-[#EAB308] border border-[#EAB308]/20"
                            : "bg-[#111118] text-[#8B8BA0] border border-[#1E1E2E]"
                        }`}
                      >
                        {achievement.prize}
                      </span>

                      <span className="font-mono text-xs text-[#4A4A5E]">
                        {achievement.year}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-1">
                      <Icon
                        size={16}
                        className="text-[#6366F1]"
                      />

                      <h3 className="text-lg font-semibold text-[#F1F0FF]">
                        {achievement.event}
                      </h3>
                    </div>

                    <p className="text-sm text-[#6366F1] mb-3 font-mono">
                      {achievement.organizer}
                    </p>

                    <p className="text-sm text-[#8B8BA0] leading-relaxed">
                      {achievement.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}