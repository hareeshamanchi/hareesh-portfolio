import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Hareesh consistently demonstrated strong problem-solving ability and genuine curiosity. His work on Heritage Lens AI showed real initiative — he went well beyond what was required.",
    name: "Prof. [Faculty Name]", // TODO: Replace with actual faculty name
    role: "Department of CSE, MITS",
    initials: "PF",
  },
  {
    quote:
      "One of the most driven teammates I've worked with at a hackathon. Hareesh takes ownership end-to-end — from ideation to deployment — and keeps the team moving when things get tough.",
    name: "[Teammate Name]", // TODO: Replace with actual teammate name
    role: "Hackathon Partner · INNOSPARK 1.0",
    initials: "TN",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#0A0A0F] py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono tracking-[4px] text-[#6366F1] mb-3">
            TESTIMONIALS
          </p>

          <h2 className="text-4xl font-bold text-[#F1F0FF] mb-4">
            What People Say
          </h2>

          <p className="text-base text-[#8B8BA0]">
            From professors and teammates who've seen me work
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              className="relative bg-[#111118] border border-[#1E1E2E] rounded-2xl p-8 flex flex-col justify-between min-h-[220px] hover:border-[#6366F1]/40 transition-all duration-300"
            >
              <div className="absolute top-4 left-6 text-[80px] leading-none font-extrabold text-[#6366F1] opacity-20 pointer-events-none select-none">
                "
              </div>

              <p className="relative z-10 text-base italic text-[#F1F0FF] leading-relaxed mb-6 mt-4">
                {testimonial.quote}
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {testimonial.initials}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#F1F0FF]">
                    {testimonial.name}
                  </h4>

                  <p className="text-xs text-[#8B8BA0] mt-0.5">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}