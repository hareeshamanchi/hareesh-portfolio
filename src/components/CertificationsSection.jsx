import React, { useMemo, useState } from "react";
import { ExternalLink, FileText } from "lucide-react";
import certificates from "../data/certificates.json";

const CATEGORIES = ["All", "Oracle", "Technical", "Training", "Other"];
const INITIAL_VISIBLE = 6;

export default function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") {
      return certificates;
    }
    return certificates.filter((cert) => cert.category === selectedCategory);
  }, [selectedCategory]);

  const visibleCerts = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > INITIAL_VISIBLE;

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setShowAll(false);
  };

  return (
    <section
      id="certifications"
      className="bg-bg-alt py-20 px-4 sm:px-6 border-b border-border scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-accent mb-2">
              Certifications
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-fg">
              Verified Credentials ({certificates.length})
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? certificates.length
                  : certificates.filter((c) => c.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    active
                      ? "bg-accent border-accent text-accent-on"
                      : "bg-surface border-border text-fg hover:border-accent"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCerts.map((cert) => (
            <article
              key={cert.id}
              className="rounded-xl border border-border bg-surface p-5 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2 py-0.5 rounded text-xs font-mono font-medium bg-accent-soft text-accent">
                  {cert.category}
                </span>
                <span className="text-xs font-mono text-muted text-right">
                  {cert.date}
                </span>
              </div>

              <h3 className="text-base font-semibold text-fg leading-snug mb-1.5">
                {cert.title}
              </h3>

              <p className="text-xs font-medium text-muted mb-3">
                {cert.issuer}
              </p>

              {(cert.note || cert.validUntil || cert.credentialId) && (
                <div className="text-xs text-muted space-y-1 mb-4">
                  {cert.note && <p>{cert.note}</p>}
                  {cert.validUntil && <p>Valid until {cert.validUntil}</p>}
                  {cert.credentialId && (
                    <p className="font-mono break-all">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-auto pt-3 border-t border-border flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium">
                <a
                  href={`/certificates/${cert.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-accent hover:underline"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View certificate</span>
                </a>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted hover:text-accent transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Verify</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="px-5 py-2.5 rounded-lg border border-border bg-surface hover:border-accent text-sm font-semibold text-fg transition-colors"
            >
              {showAll ? "Show fewer" : `Show all (${filtered.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
