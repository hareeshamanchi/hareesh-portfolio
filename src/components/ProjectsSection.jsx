import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import { projects } from "../data/projects.js";
import { GitHubIcon } from "./Icons.jsx";

function ProjectMedia({ src, alt, title, featured }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return null;
  }

  return (
    <div
      className={`overflow-hidden border-b border-border bg-bg-alt ${
        featured
          ? "lg:border-b-0 lg:border-r lg:w-5/12 shrink-0"
          : "aspect-video"
      }`}
    >
      <img
        src={src}
        alt={alt || `${title} screenshot`}
        loading={featured ? "eager" : "lazy"}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
}

function CaseStudyDetails({ caseStudy }) {
  const rows = [
    { label: "Problem", text: caseStudy.problem },
    { label: "Constraint", text: caseStudy.constraint },
    { label: "Decision", text: caseStudy.decision },
    { label: "Result", text: caseStudy.result },
  ];

  return (
    <dl className="space-y-2.5 text-sm leading-relaxed mb-5">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="inline font-semibold text-fg">{row.label}: </dt>
          <dd className="inline text-muted">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ProjectsSection() {
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="bg-bg py-20 px-4 sm:px-6 border-b border-border scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-2">
            Projects
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-fg mb-2">
            Selected Case Studies
          </h2>
          <p className="text-sm sm:text-base text-muted">
            Four systems written as concise problem, constraint, decision, and
            result notes.
          </p>
        </div>

        {featured && (
          <article
            id={`project-${featured.id}`}
            className="mb-8 rounded-xl border border-border bg-surface overflow-hidden flex flex-col lg:flex-row scroll-mt-20"
          >
            <ProjectMedia
              src={featured.screenshot}
              alt={featured.screenshotAlt}
              title={featured.title}
              featured
            />

            <div className="p-6 sm:p-8 flex flex-col flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-accent-soft text-accent">
                  Featured
                </span>
                <span className="text-xs font-mono text-muted">
                  {featured.subtitle}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-fg mb-4">
                {featured.title}
              </h3>

              <CaseStudyDetails caseStudy={featured.caseStudy} />

              <ul
                aria-label={`${featured.title} tech stack`}
                className="flex flex-wrap gap-1.5 mb-5"
              >
                {featured.stack.map((tech) => (
                  <li
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono border border-border bg-bg-alt text-fg"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4 border-t border-border flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {featured.demoUrl && (
                  <a
                    href={featured.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live demo</span>
                  </a>
                )}

                {featured.repos.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-accent transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>{repo.label}</span>
                  </a>
                ))}
              </div>

              {featured.demoNote && (
                <p className="text-xs text-muted mt-3">{featured.demoNote}</p>
              )}
            </div>
          </article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {others.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col scroll-mt-20"
            >
              <ProjectMedia
                src={project.screenshot}
                alt={project.screenshotAlt}
                title={project.title}
              />

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-mono text-muted mb-1">
                  {project.subtitle}
                </p>
                <h3 className="text-xl font-bold text-fg mb-4">
                  {project.title}
                </h3>

                <CaseStudyDetails caseStudy={project.caseStudy} />

                <ul
                  aria-label={`${project.title} tech stack`}
                  className="flex flex-wrap gap-1.5 mb-5"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-xs font-mono border border-border bg-bg-alt text-fg"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-border flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                    >
                      <ExternalLink
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
                      <span>Live demo</span>
                    </a>
                  )}

                  {project.repos.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-accent transition-colors"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>{repo.label}</span>
                    </a>
                  ))}

                  {!project.demoUrl &&
                    project.repos.length === 0 &&
                    project.repoNote && (
                      <span className="text-xs font-mono text-muted">
                        {project.repoNote}
                      </span>
                    )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
