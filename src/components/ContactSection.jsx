import React from "react";
import { Mail, MapPin, FileText } from "lucide-react";
import { profile } from "../data/profile.js";
import { GitHubIcon, LinkedInIcon } from "./Icons.jsx";

export default function ContactSection() {
  return (
    <>
      <section id="contact" className="bg-bg-alt py-20 px-4 sm:px-6 scroll-mt-16">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <p className="text-xs font-mono tracking-widest uppercase text-accent mb-2">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-fg mb-3">
              Let&apos;s talk about 2027 roles
            </h2>
            <p className="text-base text-muted max-w-xl leading-relaxed mb-6">
              {profile.availability}. Reach out directly for software
              engineering, Java/full-stack, or AI/ML internships and entry-level
              opportunities.
            </p>

            <p className="inline-flex items-center gap-2 text-sm text-muted mb-8">
              <MapPin className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>{profile.location}</span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-accent-on text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-bg hover:border-accent text-fg text-sm font-semibold transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Download resume</span>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-bg hover:border-accent text-fg text-sm font-medium transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-bg hover:border-accent text-fg text-sm font-medium transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-bg border-t border-border py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted font-mono">
          <p>© 2026 {profile.name}</p>
          <p>Built with Vite, React &amp; Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
