import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

function GitHubImage({ src, alt, className = "" }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="bg-[#111118] flex items-center justify-center h-32">
        <span className="text-[#4A4A5E] text-sm font-mono">
          Could not load GitHub stats
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}

export default function GitHubSection() {
  return (
    <section id="github" className="bg-[#0A0A0F] py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3">
            GITHUB
          </p>

          <h2 className="text-4xl font-bold text-[#F1F0FF] mb-4">
            Code Activity
          </h2>

          <p className="text-base text-[#8B8BA0]">
            Consistent building, one commit at a time
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#111118] border border-[#1E1E2E] rounded-2xl overflow-hidden hover:border-[#6366F1]/40 transition-all duration-300"
          >
            <GitHubImage
              src="https://github-readme-stats.vercel.app/api?username=hareeshamanchi&show_icons=true&theme=tokyonight&bg_color=111118&title_color=6366F1&text_color=8B8BA0&icon_color=6366F1&border_color=1E1E2E&hide_border=false&count_private=true"
              alt="GitHub Stats"
              className="w-full block"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-[#111118] border border-[#1E1E2E] rounded-2xl overflow-hidden hover:border-[#6366F1]/40 transition-all duration-300"
          >
            <GitHubImage
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=hareeshamanchi&layout=compact&theme=tokyonight&bg_color=111118&title_color=6366F1&text_color=8B8BA0&border_color=1E1E2E&hide_border=false"
              alt="Top Languages"
              className="w-full block"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[#111118] border border-[#1E1E2E] rounded-2xl overflow-hidden hover:border-[#6366F1]/40 transition-all duration-300 mb-5"
        >
          <GitHubImage
            src="https://github-readme-streak-stats.herokuapp.com/?user=hareeshamanchi&theme=tokyonight&background=111118&ring=6366F1&fire=6366F1&currStreakLabel=6366F1&border=1E1E2E&stroke=1E1E2E&sideLabels=8B8BA0&dates=4A4A5E"
            alt="GitHub Streak"
            className="w-full block"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="bg-[#111118] border border-[#1E1E2E] rounded-2xl p-4 overflow-hidden hover:border-[#6366F1]/40 transition-all duration-300"
        >
          <GitHubImage
            src="https://ghchart.rshah.org/6366F1/hareeshamanchi"
            alt="GitHub Contribution Graph"
            className="w-full block"
          />
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/hareeshamanchi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-transparent border border-[#1E1E2E] text-[#8B8BA0] hover:border-[#6366F1] hover:text-[#6366F1] font-medium text-sm px-6 py-3 rounded-xl transition-all duration-200"
          >
            <FaGithub size={16} />
            <span>View GitHub Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}