"use client";

import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import ThemeToggle from "../components/themeToggle";
import { exchange, intro, quotes } from "@/data/life";

const isVideo = (item) => Boolean(item.src && item.src.endsWith(".mp4"));

function SectionHeader({ title, children }) {
  return (
    <div className="mb-6">
      <div className="mb-4 h-px w-8 bg-accent" />
      <h2 className="font-medium text-2xl text-warm-900 md:text-3xl tracking-tight">{title}.</h2>
      {children}
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-gradient-to-r from-transparent via-warm-200 to-transparent" />;
}

function FilmTile({ item, onOpen }) {
  const media = "absolute inset-0 h-full w-full object-cover";

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Watch ${item.place}`}
      className="group block w-full cursor-pointer text-left"
    >
      <div className="relative aspect-video overflow-hidden rounded-xl bg-warm-100 ring-1 ring-warm-200">
        {item.poster ? (
          <img src={item.poster} alt="" loading="lazy" decoding="async" className={media} />
        ) : (
          <video
            src={`${item.src}#t=0.1`}
            preload="metadata"
            muted
            playsInline
            aria-hidden
            className={media}
          />
        )}
      </div>
      <p className="mt-2 text-sm text-warm-700 group-hover:text-accent">{item.place}</p>
    </button>
  );
}

function Lightbox({ items, index, onClose, onStep }) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onStep]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 z-10 p-2 text-white/60 hover:text-white"
      >
        <X size={22} />
      </button>

      <div
        className="relative max-h-full w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        {isVideo(item) ? (
          <video
            key={item.src}
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            className="max-h-[80vh] w-full rounded-sm bg-black"
          />
        ) : item.youtube ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-sm">
            <iframe
              src={`${item.youtube}?autoplay=1`}
              title={item.place}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        ) : (
          <img
            src={item.src}
            alt={item.place}
            className="mx-auto max-h-[80vh] w-auto rounded-sm"
          />
        )}

        <div className="mt-4">
          <p className="font-medium text-2xl text-white tracking-tight">{item.place}</p>
          {item.note && (
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/50">
              {item.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LifePage() {
  const [open, setOpen] = useState(null);
  const films = exchange.films;

  const step = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + films.length) % films.length)),
    [films.length],
  );

  return (
    <div className="min-h-screen bg-warm-50">
      <div className="w-full border-b border-warm-200">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <a
            href="/"
            className="text-sm text-warm-400 hover:text-warm-700"
          >
            &larr; Kevin He
          </a>
          <ThemeToggle />
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4">
        <header className="pb-10 pt-16 md:pt-24">
          <h1 className="font-medium text-4xl tracking-tight text-warm-900 md:text-5xl">
            {intro.title}
          </h1>
          <p className="mt-3 text-base text-warm-500 md:text-lg">{intro.kicker}.</p>
        </header>

        <Divider />

        <section className="py-10">
          <SectionHeader title={exchange.title}>
            <p className="mt-2 text-sm text-warm-400">{exchange.dates}</p>
            {exchange.blurb && (
              <p className="mt-3 max-w-xl leading-relaxed text-warm-600">{exchange.blurb}</p>
            )}
          </SectionHeader>

          <div className="grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 md:grid-cols-3">
            {films.map((film, i) => (
              <FilmTile
                key={film.src ?? film.youtube}
                item={film}
                onOpen={() => setOpen(i)}
              />
            ))}
          </div>
        </section>

        <Divider />

        <section className="py-10">
          <SectionHeader title={quotes.title} />

          <div className="divide-y divide-warm-200/70">
            {quotes.items.map((quote) => (
              <figure key={quote.text} className="py-5">
                <blockquote className="text-lg leading-relaxed text-warm-800 md:text-xl">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                {quote.attribution && (
                  <figcaption className="mt-2 text-sm text-warm-400">
                    {quote.attribution}
                    {quote.source && <span className="text-warm-300"> · {quote.source}</span>}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>

        <footer className="border-t border-warm-200/70 py-12">
          <a
            href="/"
            className="text-sm text-warm-400 hover:text-warm-700"
          >
            &larr; {intro.footer}
          </a>
        </footer>
      </main>

      {open !== null && (
        <Lightbox items={films} index={open} onClose={() => setOpen(null)} onStep={step} />
      )}
    </div>
  );
}
