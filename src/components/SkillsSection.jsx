import React from "react";
import { skillGroups } from "../data/skills.js";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-bg-alt py-20 px-4 sm:px-6 border-b border-border scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-2">
            Skills
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-fg">
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg mb-4">
                {group.category}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1 rounded-md text-xs font-mono border border-border bg-bg-alt text-fg"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
