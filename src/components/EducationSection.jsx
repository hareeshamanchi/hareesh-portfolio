import React from "react";
import { GraduationCap } from "lucide-react";
import { education } from "../data/education.js";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="bg-bg py-20 px-4 sm:px-6 border-b border-border scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-2">
            Education
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-fg">
            Academic Background
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {education.map((edu) => (
            <article
              key={edu.degree}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-accent-soft text-accent shrink-0">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono text-muted">
                  {edu.period}
                </span>
              </div>

              <h3 className="text-base font-bold text-fg mb-1">{edu.degree}</h3>

              <p className="text-sm text-muted mb-3">{edu.institution}</p>

              <p className="text-sm font-mono font-semibold text-accent">
                {edu.score}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
