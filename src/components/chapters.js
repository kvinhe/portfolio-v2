"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const still = (item) => (item.type === "photo" ? item.src : item.poster);

function Caption({ item, className = "" }) {
  if (!item.caption) return null;
  return (
    <p className={`text-sm text-warm-500 ${className}`}>
      {item.caption}
      {item.type === "video" && <span className="text-warm-300"> · video</span>}
    </p>
  );
}

function Media({ item, onOpen, lead }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={item.caption ? `Open ${item.caption}` : "Open photo"}
      className="group block w-full cursor-pointer text-left"
    >
      <img
        src={still(item)}
        alt={item.caption ?? ""}
        loading="lazy"
        decoding="async"
        className={`block w-full rounded-md bg-warm-100 object-cover ${
          lead ? "aspect-[3/2]" : "aspect-[4/5]"
        }`}
      />
      <Caption item={item} className="mt-2 group-hover:text-warm-900" />
    </button>
  );
}

function Viewer({ items, index, onClose, onStep }) {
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

      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        {item.type === "video" ? (
          <video
            key={item.src}
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            className="mx-auto max-h-[80vh] w-full rounded-sm bg-black"
          />
        ) : (
          <img src={item.src} alt={item.caption ?? ""} className="mx-auto max-h-[85vh] w-auto rounded-sm" />
        )}
        {item.caption && <p className="mt-4 text-center text-sm text-white/70">{item.caption}</p>}
      </div>
    </div>
  );
}

function Chapter({ chapter }) {
  const items = [chapter.lead, ...chapter.more];
  const [open, setOpen] = useState(null);

  const step = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  return (
    <article className="py-12 first:pt-0">
      <p className="text-sm text-warm-400">{chapter.dates}</p>
      <h2 className="mt-1 text-2xl md:text-3xl text-warm-900">{chapter.title}</h2>
      {chapter.line && <p className="mt-2 leading-relaxed text-warm-600">{chapter.line}</p>}
      {chapter.vlog && (
        <a
          href={chapter.vlog}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-sm text-warm-500 hover:text-accent"
        >
          Watch the vlog
          <ArrowUpRight size={14} />
        </a>
      )}

      <div className="mt-6">
        <Media item={chapter.lead} lead onOpen={() => setOpen(0)} />
      </div>

      {chapter.more.length > 0 && (
        <div
          className="mt-4 grid items-start gap-3"
          style={{ gridTemplateColumns: `repeat(${Math.min(chapter.more.length, 3)}, minmax(0, 1fr))` }}
        >
          {chapter.more.map((item, i) => (
            <Media key={item.src} item={item} onOpen={() => setOpen(i + 1)} />
          ))}
        </div>
      )}

      {open !== null && (
        <Viewer items={items} index={open} onClose={() => setOpen(null)} onStep={step} />
      )}
    </article>
  );
}

export default function Chapters({ chapters }) {
  return (
    <div className="divide-y divide-warm-200/70">
      {chapters.map((chapter) => (
        <Chapter key={chapter.title} chapter={chapter} />
      ))}
    </div>
  );
}
