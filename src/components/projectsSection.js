"use client";

import { useState } from "react";
import ListRow from "@/components/listRow";
import { categories, projects } from "@/data/projects";

const rowLink = (project) =>
  project.links?.[0]?.href ?? `/projects/${project.slug}`;

export default function ProjectsSection() {
  const [active, setActive] = useState("software");
  const shown = projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-10 px-4 scroll-mt-24">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <div className="w-8 h-px bg-accent mb-4" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-3">
            <h2 className="text-2xl md:text-3xl font-medium text-warm-900 tracking-tight">
              Projects.
            </h2>
            <div
              role="tablist"
              aria-label="Project category"
              className="flex items-baseline gap-5"
            >
              {categories.map(({ key, label }) => {
                const selected = key === active;
                return (
                  <button
                    key={key}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActive(key)}
                    className={`relative pb-1 text-sm cursor-pointer ${
                      selected
                        ? "text-warm-900"
                        : "text-warm-400 hover:text-warm-600"
                    }`}
                  >
                    {label}
                    {selected && (
                      <span
                        className="absolute inset-x-0 -bottom-px h-px bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="divide-y divide-warm-200/70">
          {shown.map((project) => (
            <div key={`${active}-${project.slug}`}>
              <ListRow
                compact
                logo={project.logo}
                title={project.title}
                dates={project.dates}
                link={rowLink(project)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
