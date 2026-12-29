import React from "react";
import { Award, ExternalLink, FileCheck2 } from "lucide-react";
import { achievements } from "../data/achievements.js";

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="bg-bg py-20 px-4 sm:px-6 border-b border-border scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-2">
            Achievements
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-fg">
            Hackathons &amp; Recognition
          </h2>
        </div>

        <ol className="divide-y divide-border border border-border rounded-xl bg-surface overflow-hidden">
          {achievements.map((item) => (
            <li
              key={item.title}
              className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
            >
              <div className="flex items-center gap-3 sm:w-44 shrink-0">
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${
                    item.highlight
                      ? "bg-accent-soft text-accent"
                      : "bg-bg-alt border border-border text-muted"
                  }`}
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono font-semibold text-fg">
                  {item.award}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-fg">
                  {item.title}
                </h3>
                <p className="text-sm text-muted mt-0.5">{item.detail}</p>

                {(item.certificateUrl || item.proofUrl) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs font-medium">
                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-accent hover:underline"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Certificate</span>
                      </a>
                    )}
                    {item.proofUrl && (
                      <a
                        href={item.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-muted hover:text-accent transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>LinkedIn post</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="sm:text-right shrink-0 text-xs font-mono text-muted">
                <p>{item.organization}</p>
                <p className="mt-0.5">{item.year}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
