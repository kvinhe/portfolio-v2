"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

const canHover = () => window.matchMedia("(hover: hover)").matches;

function Media({ item, onOpen, lead }) {
  const videoRef = useRef(null);
  const isVideo = item.type === "video";
  // Videos keep their widescreen shape; photos are cropped to a common frame.
  const ratio = isVideo ? "aspect-video" : lead ? "aspect-[3/2]" : "aspect-[4/5]";
  const shape = `block w-full rounded-md bg-warm-100 object-cover ${ratio}`;

  // Videos play with sound while hovered and pause when the cursor leaves.
  // Browsers only allow sound after the visitor has clicked or tapped the
  // page once; until then the preview falls back to playing muted.
  const preview = (on) => {
    const video = videoRef.current;
    if (!video || !canHover()) return;
    if (!on) {
      video.pause();
      return;
    }
    video.muted = false;
    video.play().catch(() => {
      if (!videoRef.current || videoRef.current !== video) return;
      video.muted = true;
      video.play().catch(() => {});
    });
  };

  // The poster sits on top of the video as an image until the video has
  // actually drawn a frame. Otherwise phones flash an empty box (and then a
  // different frame) between hiding the poster and starting playback.
  const [started, setStarted] = useState(false);

  // Start buffering a video as it nears the screen so it can play right away.
  // On computers it plays while hovered; phones have no hover, so there videos
  // play silently while they are on screen and pause once scrolled away.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlaying = () => {
      if (video.requestVideoFrameCallback) {
        video.requestVideoFrameCallback(() => setStarted(true));
      } else if (video.currentTime > 0) {
        setStarted(true);
      }
    };
    video.addEventListener("playing", onPlaying);
    video.addEventListener("timeupdate", onPlaying);

    const buffer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.preload = "auto";
        buffer.disconnect();
      },
      { rootMargin: "400px 0px" }
    );
    buffer.observe(video);

    const autoplay = canHover()
      ? null
      : new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) video.play().catch(() => {});
            else video.pause();
          },
          { threshold: 0.6 }
        );
    autoplay?.observe(video);

    return () => {
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("timeupdate", onPlaying);
      buffer.disconnect();
      autoplay?.disconnect();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={isVideo ? () => preview(true) : undefined}
      onMouseLeave={isVideo ? () => preview(false) : undefined}
      aria-label={item.caption ? `Open ${item.caption}` : "Open photo"}
      className="group block w-full cursor-pointer text-left"
    >
      {isVideo ? (
        <div className={`relative overflow-hidden ${shape}`}>
          <video
            ref={videoRef}
            src={item.src}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={item.poster}
            alt=""
            loading="lazy"
            decoding="async"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              started ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>
      ) : (
        <img
          src={still(item)}
          alt={item.caption ?? ""}
          loading="lazy"
          decoding="async"
          className={shape}
        />
      )}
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

function Row({ columns, children }) {
  return (
    <div
      className="mt-4 grid items-start gap-3 first-of-type:mt-6"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {children}
    </div>
  );
}

function Chapter({ chapter }) {
  const items = chapter.lead ? [chapter.lead, ...chapter.more] : chapter.more;
  // Supporting shots: photos on one row, videos (widescreen) on the next.
  const offset = chapter.lead ? 1 : 0;
  const more = chapter.more.map((item, i) => ({ item, index: i + offset }));
  const photos = more.filter(({ item }) => item.type !== "video");
  const videos = more.filter(({ item }) => item.type === "video");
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

      {chapter.lead && (
        <div className="mt-6">
          <Media item={chapter.lead} lead onOpen={() => setOpen(0)} />
        </div>
      )}

      {photos.length > 0 && (
        // At least two columns, so a lone portrait photo doesn't fill the width.
        <Row columns={Math.max(2, Math.min(photos.length, 4))}>
          {photos.map(({ item, index }) => (
            <Media key={item.src} item={item} onOpen={() => setOpen(index)} />
          ))}
        </Row>
      )}

      {videos.length > 0 && (
        <Row columns={Math.min(videos.length, 2)}>
          {videos.map(({ item, index }) => (
            <Media key={item.src} item={item} onOpen={() => setOpen(index)} />
          ))}
        </Row>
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
