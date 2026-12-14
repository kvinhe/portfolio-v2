"use client";

import Navbar from "./components/navbar";
import { ArrowUpRight } from "lucide-react";
import Menu from "./components/menu";
import ListRow from "@/components/listRow";
import ProjectsSection from "@/components/projectsSection";

function Divider() {
  return (
    <div className="max-w-3xl mx-auto px-4">
      <div className="h-px bg-gradient-to-r from-transparent via-warm-200 to-transparent" />
    </div>
  );
}

const headline =
  "Current focus: robotics!";

const socialLinks = [
  { url: "https://www.linkedin.com/in/kvinhe/", label: "LinkedIn" },
  { url: "https://github.com/kvinhe", label: "GitHub" },
  { url: "mailto:kvn.04he@gmail.com", label: "Email" },
  { url: "https://www.instagram.com/kvin.he/", label: "Instagram" },
  { url: "https://www.youtube.com/@kvinhe", label: "YouTube" },
];

export default function Home() {
  return (
    <div className="bg-warm-50 min-h-screen">
      <Navbar />
      <Menu />

      <section id="home" className="px-4 pt-28 pb-10 md:pt-32">
        <div className="max-w-3xl mx-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h1
            className="text-4xl md:text-5xl font-medium text-warm-900 tracking-tight"
          >
            Kevin He
          </h1>
          <a
            href="/life"
            className="group inline-flex flex-shrink-0 items-center gap-1 text-sm text-warm-500 hover:text-accent cursor-pointer"
          >
            Everything else
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="max-w-3xl mx-auto">
          <p
            className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-warm-600"
          >
            {headline}
          </p>

          <img
            src="/images/smile.jpg"
            alt="Kevin He"
            width={1170}
            height={1170}
            className="mx-auto mt-8 block w-full max-w-md"
          />
        </div>
      </section>

      <Divider />

      <section id="experience" className="py-10 px-4 scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6">
            <div className="w-8 h-px bg-accent mb-4" />
            <h2 className="text-2xl md:text-3xl font-medium text-warm-900 tracking-tight">
              Experience.
            </h2>
          </div>
          <div className="divide-y divide-warm-200/70">
            <div>
              <ListRow
                dates="Oct 2026 — Present"
                logo="/images/logos/mecka_logo.png"
                title="Hardware Operations Intern"
                subtitle="Mecka"
                link="https://www.mecka.ai/"
              />
            </div>
            <div>
              <ListRow
                dates="Jun — Oct 2026"
                logo="/images/logos/AWL_logo.jpeg"
                title="Systems Integration Engineer Intern"
                subtitle="AWL-Electricity · Montreal, Canada"
                meta={["PCB bring-up", "Client representation"]}
                link="https://www.awl-e.com/"
              />
            </div>
            <div>
              <ListRow
                dates="Sep — Dec 2025"
                logo="/images/logos/autodesk_logo.jpg"
                title="AI Software Developer Intern"
                subtitle="Autodesk · Montreal, Canada"
                meta={["Python", "AWS", "Docker", "Multi-agent systems", "RAG"]}
                link="https://www.autodesk.com/"
              />
            </div>
            <div>
              <ListRow
                dates="May — Aug 2025"
                logo="/images/logos/sunlife_logo.png"
                title="Mobile Developer Intern"
                subtitle="Sun Life Financial · Montreal, Canada"
                meta={["Swift", "SwiftUI", "TypeScript", "Angular", "Ionic"]}
                link="https://www.sunlife.ca/en/"
              />
            </div>
            <div>
              <ListRow
                dates="May — Aug 2024"
                logo="/images/logos/tedy_logo.png"
                title="Software Developer Intern"
                subtitle="Tedy · Montreal, Canada"
                meta={["TypeScript", "Next.js", "PostgreSQL", "Retool"]}
                link="https://www.tedy.app/?r=0"
              />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <ProjectsSection />

      <Divider />

      <section id="contact" className="py-10 px-4 scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {socialLinks.map(({ url, label }) => {
              const external = url.startsWith("http");
              return (
                <a
                  key={label}
                  href={url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-1.5 text-base text-warm-600 hover:text-accent cursor-pointer"
                >
                  {label}
                  <ArrowUpRight
                    size={16}
                    className="text-warm-300 opacity-0 group-hover:text-accent group-hover:opacity-100"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
