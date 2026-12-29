import React from "react";
import { ArrowDownRight, ExternalLink, FileCheck2 } from "lucide-react";
import { experience } from "../data/experience.js";
import { GitHubIcon } from "./Icons.jsx";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-bg-alt py-20 px-4 sm:px-6 border-b border-border scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-2">
            Experience
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-fg">
            Internships &amp; Research
          </h2>
        </div>

        <div className="space-y-6">
          {experience.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-fg">{item.role}</h3>
                  <p className="text-sm font-medium text-accent mt-0.5">
                    {item.organization}
                  </p>
                </div>

                <div className="sm:text-right shrink-0">
                  <p className="text-sm font-mono text-fg">{item.period}</p>
                  <p className="text-xs text-muted mt-0.5">{item.supervisor}</p>
                </div>
              </div>

              <p className="text-sm font-medium text-fg mb-4">{item.title}</p>

              <ul className="space-y-2 text-sm text-muted leading-relaxed list-disc pl-5 mb-5">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-border text-sm">
                <a
                  href={item.projectAnchor}
                  className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                >
                  <span>Read case study</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {item.demoUrl && (
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-accent transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Live demo</span>
                  </a>
                )}

                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-accent transition-colors"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>Repository</span>
                  </a>
                )}

                {item.certificateUrl && (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-accent transition-colors"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Certificate</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
