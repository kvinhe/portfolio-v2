"use client";

import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";

// Number of masonry columns for the current viewport width.
function useColumnCount() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setCount(query.matches ? 3 : 2);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return count;
}

// Deal items into columns, always adding to the shortest one, so the grid
// reads roughly left to right and the columns end at similar heights.
function toColumns(items, count) {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] }));
  items.forEach((item, index) => {
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
    shortest.items.push({ item, index });
    shortest.height += item.height / item.width;
  });
  return columns.map((c) => c.items);
}

function Tile({ item, onOpen }) {
  const image = item.type === "photo" ? item.src : item.poster;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={item.place ? `Open ${item.place}` : "Open photo"}
      className="group block w-full cursor-pointer text-left"
    >
      <img
        src={image}
        alt={item.place ?? ""}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-lg bg-warm-100"
      />
      {item.place && (
        <p className="mt-1.5 text-sm text-warm-500 group-hover:text-warm-900">
          {item.place}
          {item.type !== "photo" && <span className="text-warm-300"> · video</span>}
        </p>
      )}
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
        ) : item.type === "youtube" ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-sm">
            <iframe
              src={`${item.src}?autoplay=1`}
              title={item.place ?? "Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        ) : (
          <img
            src={item.src}
            alt={item.place ?? ""}
            className="mx-auto max-h-[85vh] w-auto rounded-sm"
          />
        )}

        {item.place && <p className="mt-4 text-center text-sm text-white/70">{item.place}</p>}
      </div>
    </div>
  );
}

export default function Gallery({ items }) {
  const [open, setOpen] = useState(null);
  const columns = toColumns(items, useColumnCount());

  const step = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  return (
    <>
      <div className="flex items-start gap-3 md:gap-4">
        {columns.map((column, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-4 md:gap-5">
            {column.map(({ item, index }) => (
              <Tile key={item.src} item={item} onOpen={() => setOpen(index)} />
            ))}
          </div>
        ))}
      </div>

      {open !== null && (
        <Lightbox items={items} index={open} onClose={() => setOpen(null)} onStep={step} />
      )}
    </>
  );
}
