"use client";

import Navbar from "./components/navbar";
import { ArrowUpRight } from "lucide-react";
import Menu from "./components/menu";
import ListRow from "@/components/listRow";
import Chapters from "@/components/chapters";
import { chapters } from "@/data/chapters";
import { quotes } from "@/data/quotes";

function Divider() {
  return (
    <div className="max-w-2xl mx-auto px-4">
      <div className="h-px bg-gradient-to-r from-transparent via-warm-200 to-transparent" />
    </div>
  );
}

const headline =
  "Current focus: robotics!";

// Consecutive quotes from the same person are shown as one chat group.
const quoteGroups = quotes.reduce((groups, quote) => {
  const last = groups[groups.length - 1];
  if (last && last[0].attribution === quote.attribution) last.push(quote);
  else groups.push([quote]);
  return groups;
}, []);

const initials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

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

      <section id="home" className="px-4 pt-28 pb-12 md:pt-32">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl text-warm-900">Kevin He</h1>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-warm-600">{headline}</p>
          <img
            src="/images/gallery/smile.jpg"
            alt="Kevin He"
            width={1449}
            height={1449}
            className="mt-10 block w-full rounded-md"
          />
        </div>
      </section>

      <Divider />

      <section id="photos" className="px-4 py-12 scroll-mt-24">
        <div className="max-w-2xl mx-auto">
          <Chapters chapters={chapters} />
        </div>
      </section>

      <Divider />

      <section id="experience" className="py-10 px-4 scroll-mt-24">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="w-8 h-px bg-accent mb-4" />
            <h2 className="text-2xl md:text-3xl text-warm-900">
              Experience.
            </h2>
          </div>
          <div className="divide-y divide-warm-200/70">
            <div>
              <ListRow
                compact
                title="Hardware Operations Intern"
                company="Mecka"
                dates="Oct 2026 — Present"
                link="https://www.mecka.ai/"
              />
            </div>
            <div>
              <ListRow
                compact
                title="Systems Integration Engineer Intern"
                company="AWL-Electricity"
                dates="Jun — Oct 2026"
                link="https://www.awl-e.com/"
              />
            </div>
            <div>
              <ListRow
                compact
                title="AI Software Developer Intern"
                company="Autodesk"
                dates="Sep — Dec 2025"
                link="https://www.autodesk.com/"
              />
            </div>
            <div>
              <ListRow
                compact
                title="Mobile Developer Intern"
                company="Sun Life"
                dates="May — Aug 2025"
                link="https://www.sunlife.ca/en/"
              />
            </div>
            <div>
              <ListRow
                compact
                title="Software Developer Intern"
                company="Tedy"
                dates="May — Aug 2024"
                link="https://www.tedy.app/?r=0"
              />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section id="quotes" className="py-10 px-4 scroll-mt-24">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="w-8 h-px bg-accent mb-4" />
            <h2 className="text-2xl md:text-3xl text-warm-900">Quotes.</h2>
          </div>
          <div className="space-y-6">
            {quoteGroups.map((group) => (
              <figure key={group[0].text} className="flex items-end gap-3">
                <span
                  aria-hidden
                  className="mb-6 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-warm-200 text-xs text-warm-600"
                >
                  {initials(group[0].attribution)}
                </span>
                <div className="min-w-0">
                  <figcaption className="mb-1 ml-3 text-xs text-warm-400">
                    {group[0].attribution}
                  </figcaption>
                  <div className="space-y-1">
                    {group.map((quote, i) => (
                      <blockquote
                        key={quote.text}
                        className={`w-fit max-w-md rounded-3xl bg-warm-100 px-4 py-2.5 leading-relaxed text-warm-800 ${
                          i === group.length - 1 ? "rounded-bl-md" : ""
                        }`}
                      >
                        {quote.text}
                      </blockquote>
                    ))}
                  </div>
                  <p className="mt-1 ml-3 h-5 text-xs text-warm-300">
                    {group.find((q) => q.source)?.source}
                  </p>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      <section id="contact" className="py-10 px-4 scroll-mt-24">
        <div className="max-w-2xl mx-auto">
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
