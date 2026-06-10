import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Briefcase,
  Heart,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";


export default function ContactSection() {
  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: "hareeshamanchi@gmail.com",
      href: "mailto:hareeshamanchi@gmail.com",
      valueClass: "text-[#6366F1] hover:text-[#818CF8]",
      iconBg: "bg-[#6366F1]/10",
      iconColor: "text-[#6366F1]",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Madanapalle, AP",
      valueClass: "text-[#8B8BA0]",
      iconBg: "bg-[#6366F1]/10",
      iconColor: "text-[#6366F1]",
    },
    {
      icon: Briefcase,
      label: "Status",
      value: "Open to Work",
      valueClass: "text-[#10B981]",
      iconBg: "bg-[#10B981]/10",
      iconColor: "text-[#10B981]",
    },
  ];
const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/hareeshamanchi",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/hareeshamanchi/",
  },
];
  return (
    <>
      <section id="contact" className="bg-[#0A0A0F] py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3">
              CONTACT
            </p>

            <h2 className="text-5xl font-extrabold text-[#F1F0FF] mb-4">
              Let's Build Something
            </h2>

            <p className="text-base text-[#8B8BA0] leading-relaxed max-w-xl mx-auto mb-10">
              I'm actively looking for internship opportunities in software
              engineering, full-stack development, and AI/ML. If you have a role
              or project in mind, I'd love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-10"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-[#10B981]/20 bg-[#0D1F17] text-[#10B981] font-mono text-xs">
              🟢 Available for opportunities · June 2026
            </span>
          </motion.div>

          <motion.a
            href="mailto:hareeshamanchi@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2 mx-auto w-fit bg-[#6366F1] text-white text-base font-semibold px-8 py-4 rounded-xl hover:bg-[#818CF8] hover:scale-[1.02] transition-all duration-200 mb-12"
          >
            <Mail size={18} />
            <span>Send Me an Email</span>
          </motion.a>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.1,
                  }}
                  className="bg-[#111118] border border-[#1E1E2E] rounded-xl p-5 flex flex-col items-center text-center gap-2 hover:border-[#6366F1]/40 transition-all duration-300"
                >
                  <div className={`${card.iconBg} p-2.5 rounded-xl mb-1`}>
                    <Icon size={20} className={card.iconColor} />
                  </div>

                  <span className="text-xs text-[#4A4A5E] font-mono uppercase tracking-wide">
                    {card.label}
                  </span>

                  {card.href ? (
                    <a
                      href={card.href}
                      className={`text-sm font-medium transition-colors ${card.valueClass}`}
                    >
                      {card.value}
                    </a>
                  ) : (
                    <span
                      className={`text-sm font-medium ${card.valueClass}`}
                    >
                      {card.value}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex justify-center gap-4 mb-16 flex-wrap"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#111118] border border-[#1E1E2E] rounded-xl px-5 py-3 flex items-center gap-2 text-sm text-[#8B8BA0] font-medium hover:border-[#6366F1]/50 hover:text-[#F1F0FF] transition-all duration-200"
                >
                  <Icon size={16} />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#0A0A0F] border-t border-[#1E1E2E] py-8 px-4 text-center">
        <p className="font-mono text-xs text-[#4A4A5E] flex items-center justify-center gap-1 flex-wrap">
          <span>© 2026 Hareesh Amanchi · Built with</span>
          <Heart size={12} />
          <span>React & Tailwind CSS</span>
        </p>
      </footer>
    </>
  );
}