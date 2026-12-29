import React from "react";
import { ArrowDownRight, FileText, Mail } from "lucide-react";
import { profile } from "../data/profile.js";
import { GitHubIcon, LinkedInIcon } from "./Icons.jsx";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="bg-bg py-20 sm:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-border bg-bg-alt text-accent mb-6">
            <span
              className="w-2 h-2 rounded-full bg-status-dot shrink-0"
              aria-hidden="true"
            />
            {profile.availability}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-fg leading-[1.08] mb-4">
            {profile.name}
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-accent mb-4">
            {profile.role}
          </p>

          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mb-8">
            {profile.tagline}
          </p>

          <ul
            aria-label="Key highlights"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg font-medium mb-10"
          >
            {profile.proofStrip.map((item, idx) => (
              <li key={item} className="inline-flex items-center gap-4">
                <span>{item}</span>
                {idx < profile.proofStrip.length - 1 && (
                  <span
                    className="hidden sm:inline text-muted"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-accent-on text-sm font-semibold transition-colors"
            >
              <span>View projects</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface hover:border-accent text-fg text-sm font-semibold transition-colors"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Download resume</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface text-muted hover:border-accent hover:text-accent transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface text-muted hover:border-accent hover:text-accent transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Hareesh Amanchi"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface text-muted hover:border-accent hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
