"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const CL = "https://res.cloudinary.com/dla8tkflq";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const galleryItems = [
  {
    id: "01",
    title: "The Bridal Edit",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607844/Bride-1_aa4z2f.jpg`,
    alt: "Bridal beauty portrait by Anshika",
  },
  {
    id: "02",
    title: "A Moment of Grace",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607845/Bride-2_znl0pp.jpg`,
    alt: "Soft bridal makeup look",
  },
  {
    id: "03",
    title: "Timeless Elegance",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607844/Bride-3_jtqpod.jpg`,
    alt: "Classic bridal styling portrait",
  },
  {
    id: "04",
    title: "The Finishing Touch",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607845/Bride-4_ljibs6.jpg`,
    alt: "Close-up bridal makeup detail",
  },
  {
    id: "05",
    title: "Soft Glow",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607845/Bride-5_eerb2u.jpg`,
    alt: "Radiant bridal glow portrait",
  },
  {
    id: "06",
    title: "The Ceremony Look",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607847/Bride-6_cbt3kl.jpg`,
    alt: "Full bridal ceremony look",
  },
  {
    id: "07",
    title: "Radiance",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607848/Bride-7_jx3k2r.jpg`,
    alt: "Bridal radiance portrait",
  },
  {
    id: "08",
    title: "Details in Bloom",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607843/Bride-8_svuxmw.jpg`,
    alt: "Bridal hair and makeup details",
  },
  {
    id: "09",
    title: "A Story in Every Detail",
    category: "Bridal",
    image: `${CL}/image/upload/v1797607843/Bride-9_efe65j.jpg`,
    alt: "Bridal portrait with intricate details",
  },
  {
    id: "10",
    title: "Details Matter",
    category: "Nails",
    image: `${CL}/image/upload/v1797607844/Nails-1_t7zboc.jpg`,
    alt: "Nail art detail photograph",
  },
];

const films = [
  {
    id: "f1",
    title: "Hydra Facial Glow",
    category: "Skin",
    src: `${CL}/video/upload/v1797607892/Hydra_Facial_ijzwso.mp4`,
    poster: `${CL}/video/upload/v1797607892/Hydra_Facial_ijzwso.jpg`,
    alt: "Hydra facial treatment film",
  },
  {
    id: "f2",
    title: "Nail Artistry",
    category: "Nails",
    src: `${CL}/video/upload/v1797607840/Nails_g0cf6w.mp4`,
    poster: `${CL}/video/upload/v1797607840/Nails_g0cf6w.jpg`,
    alt: "Nail artistry film",
  },
];

const categories = [
  "All",
  ...new Set(galleryItems.map((item) => item.category)),
];

const INITIAL_COUNT = 6;

const tilts = [
  "-rotate-2 md:-rotate-3",
  "rotate-1 translate-y-3 md:rotate-2 md:translate-y-6",
  "-rotate-1 md:-rotate-1 md:translate-y-2",
  "rotate-2 translate-y-3 md:rotate-3 md:translate-y-0",
  "-rotate-1 md:-rotate-2 md:translate-y-8",
  "rotate-1 translate-y-3 md:rotate-1 md:translate-y-2",
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171412]";

/* ------------------------------------------------------------------ */
/*  04 — Image gallery                                                 */
/* ------------------------------------------------------------------ */

function ImageGallery() {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState(null);

  const dialogRef = useRef(null);
  const touchX = useRef(null);

  const items =
    category === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === category);

  const visibleItems = expanded ? items : items.slice(0, INITIAL_COUNT);
  const hasMore = items.length > INITIAL_COUNT;

  const open = index !== null;
  const selected = open ? items[index] : null;

  const move = (step) => {
    setIndex((current) => {
      if (current === null || items.length <= 1) return current;
      return (current + step + items.length) % items.length;
    });
  };

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = () => {
    dialogRef.current?.close();
  };

  const changeCategory = (name) => {
    setCategory(name);
    setIndex(null);
    setExpanded(false);
  };

  return (
    <>
      {/* Shutter reveal keyframes */}
      <style>{`
        @keyframes shutterReveal {
          0% {
            opacity: 0;
            clip-path: inset(0 50% 0 50%);
            transform: translateY(-12px) scale(0.96);
          }
          55% { opacity: 1; }
          100% {
            opacity: 1;
            clip-path: inset(0 0 0 0);
            transform: translateY(0) scale(1);
          }
        }
        .shutter-reveal {
          animation: shutterReveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: clip-path, transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .shutter-reveal { animation: none; }
        }
      `}</style>

      {/* Section label */}
      <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4 sm:pb-5">
        <p className="text-[9px] uppercase tracking-[0.16em] text-[#B79569] sm:text-[10px] sm:tracking-[0.3em]">
          A Visual Story
        </p>

        <p className="shrink-0 font-display text-base italic text-[#B79569] sm:text-xl">
          04 / The Portfolio
        </p>
      </div>

      {/* Heading */}
      <div className="pt-14 text-center sm:pt-16 lg:pt-20">
        <h2
          id="gallery-title"
          className="font-display text-[clamp(44px,10.5vw,104px)] leading-[0.94] tracking-[-0.045em] sm:leading-[0.92]"
        >
          Every look.
          <span className="block italic text-[#B79569]">A story.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-[420px] text-sm leading-7 text-white/65 sm:mt-7 sm:text-[15px] sm:leading-8">
          A collection of beauty, creativity and little details. Take a
          closer look at the artistry behind every transformation.
        </p>
      </div>

      {/* Category filters */}
      <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-9 sm:gap-3">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => changeCategory(name)}
            className={`min-h-11 rounded-b-md rounded-t-[22px] border px-4 text-[9px] uppercase tracking-[0.13em] transition-colors duration-300 sm:px-5 sm:text-[10px] sm:tracking-[0.15em] ${
              category === name
                ? "border-[#B79569] bg-[#B79569] text-[#171412]"
                : "border-white/20 text-white/70 hover:border-[#B79569] hover:text-[#B79569]"
            } ${focusRing}`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <ul
        className={`mx-auto mt-10 grid gap-x-3 gap-y-9 pb-4 sm:mt-12 sm:gap-x-6 sm:gap-y-12 md:gap-x-10 md:gap-y-14 lg:mt-16 ${
          items.length === 1
            ? "max-w-[320px] grid-cols-1"
            : "grid-cols-2 md:grid-cols-3"
        }`}
      >
        {visibleItems.map((item, i) => {
          const isExtra = i >= INITIAL_COUNT;
          const revealClass = isExtra ? "shutter-reveal" : "";
          const revealStyle = isExtra
            ? { animationDelay: `${(i - INITIAL_COUNT) * 90}ms` }
            : undefined;

          return (
            <li
              key={item.id}
              className={`relative min-w-0 transition-transform duration-500 hover:z-10 focus-within:z-10 motion-safe:hover:translate-y-0 motion-safe:hover:rotate-0 motion-safe:hover:scale-105 ${tilts[i % tilts.length]}`}
            >
              <div className={`relative ${revealClass}`} style={revealStyle}>
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 z-10 h-5 w-12 -translate-x-1/2 -rotate-3 bg-[#B79569]/80 shadow-sm sm:-top-3 sm:h-6 sm:w-16"
                />

                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View ${item.title}, ${item.category}`}
                  className={`block w-full bg-[#F5EFE6] p-1.5 pb-2.5 text-center text-[#211C18] shadow-2xl shadow-black/50 sm:p-2 sm:pb-3 md:p-3 md:pb-4 ${focusRing}`}
                >
                  <span className="block aspect-[4/5] overflow-hidden rounded-t-full bg-[#C9B6A5]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                  </span>

                  <span className="mt-2 block break-words font-display text-sm italic leading-tight sm:mt-3 sm:text-base md:text-xl">
                    {item.title}
                  </span>

                  <span className="mt-1 block text-[8px] uppercase tracking-[0.14em] text-[#8C655B] sm:text-[9px] sm:tracking-[0.18em]">
                    {item.category}
                  </span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Show more / fewer */}
      {hasMore && (
        <div className="mt-8 flex justify-center sm:mt-10">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-b-md rounded-t-[22px] border border-[#B79569]/50 px-5 text-[9px] uppercase tracking-[0.16em] text-[#B79569] transition-colors duration-300 hover:border-[#B79569] hover:bg-[#B79569] hover:text-[#171412] sm:gap-3 sm:px-6 sm:text-[10px] sm:tracking-[0.18em] ${focusRing}`}
          >
            {expanded
              ? "Show fewer"
              : `Show more looks (${items.length - INITIAL_COUNT})`}

            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`shrink-0 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}

      <p className="mt-6 text-center text-[9px] uppercase tracking-[0.2em] text-white/45 sm:mt-7 sm:text-[10px] sm:tracking-[0.25em]">
        Tap a photo for a closer look
      </p>

      {/* Image preview dialog */}
      {selected && (
        <dialog
          ref={dialogRef}
          aria-label={`${selected.title} image preview`}
          onClose={() => setIndex(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;

            const dx = e.changedTouches[0].clientX - touchX.current;

            if (Math.abs(dx) > 50) {
              move(dx < 0 ? 1 : -1);
            }

            touchX.current = null;
          }}
          className="m-auto max-h-[94dvh] w-[calc(100vw-2rem)] max-w-[520px] overflow-y-auto border-0 bg-[#F5EFE6] p-2.5 text-[#211C18] shadow-2xl backdrop:bg-[#100E0C]/90 backdrop:backdrop-blur-md sm:p-3"
        >
          <div className="relative">
            <img
              key={selected.id}
              src={selected.image}
              alt={selected.alt}
              className="max-h-[65dvh] min-h-[220px] w-full rounded-t-[100px] bg-[#C9B6A5] object-cover sm:min-h-[280px] sm:rounded-t-[140px]"
            />

            <button
              type="button"
              onClick={close}
              aria-label="Close image preview"
              className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full bg-[#171412]/80 text-white transition-colors hover:bg-[#171412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569]"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 sm:pt-4">
            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous photo"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#B79569] transition-colors hover:bg-[#B79569] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569]"
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
            ) : (
              <span className="w-11" />
            )}

            <div className="min-w-0 text-center" aria-live="polite">
              <h3 className="break-words font-display text-xl italic leading-tight sm:text-2xl">
                {selected.title}
              </h3>

              <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-[#8C655B] sm:text-[9px] sm:tracking-[0.2em]">
                {selected.category} · {index + 1} / {items.length}
              </p>
            </div>

            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next photo"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#B79569] transition-colors hover:bg-[#B79569] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569]"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            ) : (
              <span className="w-11" />
            )}
          </div>
        </dialog>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  05 — Films (videos) — film-strip styling                           */
/* ------------------------------------------------------------------ */

function SprocketStrip() {
  return (
    <div
      aria-hidden="true"
      className="h-2 w-full sm:h-2.5"
      style={{
        backgroundImage:
          "linear-gradient(90deg, transparent 0 6px, rgba(183,149,105,0.45) 6px 14px, transparent 14px 24px)",
        backgroundSize: "24px 5px",
        backgroundRepeat: "repeat-x",
        backgroundPosition: "0 center",
      }}
    />
  );
}

function VideoCard({
  film,
  index,
  isActive,
  muted,
  onEnter,
  onEnded,
  onToggleMute,
  registerRef,
}) {
  return (
    <article
      className="group relative min-w-0"
      onMouseEnter={() => onEnter(index)}
      onClick={() => onEnter(index)}
    >
      <div
        className={`relative overflow-hidden rounded-md bg-black shadow-xl shadow-black/50 ring-1 transition-all duration-500 ${
          isActive ? "ring-[#B79569]/70" : "ring-white/10"
        }`}
      >
        <video
          ref={(el) => registerRef(film.id, el)}
          src={film.src}
          poster={film.poster}
          playsInline
          preload="auto"
          onEnded={() => onEnded(index)}
          aria-label={film.alt}
          className="aspect-[3/4] w-full bg-black object-cover"
        />

        {/* Mute / unmute — top right corner */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute(film.id);
          }}
          aria-label={muted ? `Unmute ${film.title}` : `Mute ${film.title}`}
          className={`absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-[#171412]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#171412] sm:h-9 sm:w-9 ${focusRing}`}
        >
          {muted ? (
            <VolumeX size={14} aria-hidden="true" />
          ) : (
            <Volume2 size={14} aria-hidden="true" />
          )}
        </button>

        {/* Idle play badge */}
        {!isActive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center bg-gradient-to-t from-[#100E0C]/70 via-transparent to-transparent"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#171412]/60 text-[#B79569] ring-1 ring-[#B79569]/60 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <Play size={16} aria-hidden="true" fill="currentColor" />
            </span>
          </span>
        )}

        {/* Now playing */}
        {isActive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1.5 rounded-full bg-[#171412]/80 px-2.5 py-1 text-[7px] uppercase tracking-[0.18em] text-[#B79569] backdrop-blur-sm sm:text-[8px]"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B79569]" />
            Now playing
          </span>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-2 border-t border-white/10 pt-2.5">
        <div className="min-w-0">
          <h3 className="break-words font-display text-sm italic leading-tight sm:text-base md:text-lg">
            {film.title}
          </h3>

          <p className="mt-0.5 text-[7px] uppercase tracking-[0.16em] text-white/40 sm:text-[8px] sm:tracking-[0.18em]">
            {film.category} · Film
          </p>
        </div>

        <span className="shrink-0 font-display text-sm italic text-[#B79569]/60 sm:text-base">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}

function VideoShowcase() {
  const videoRefs = useRef({});
  const [playingIndex, setPlayingIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const [muted, setMuted] = useState(() =>
    Object.fromEntries(films.map((f) => [f.id, true]))
  );

  const registerRef = (id, el) => {
    if (el) videoRefs.current[id] = el;
    else delete videoRefs.current[id];
  };

  // Sync muted + start/stop playback whenever the active film changes.
  useEffect(() => {
    films.forEach((film, i) => {
      const el = videoRefs.current[film.id];
      if (!el) return;

      el.muted = muted[film.id];

      if (i === playingIndex) {
        if (el.ended) el.currentTime = 0;
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    });
  }, [playingIndex, muted, tick]);

  const handleEnter = (i) => {
    setPlayingIndex(i);
    setTick((t) => t + 1);
  };

  // Sequential autoplay: when the active film ends, move to the next one.
  const handleEnded = (i) => {
    if (i === playingIndex) {
      setPlayingIndex((i + 1) % films.length);
    }
  };

  const toggleMute = (filmId) => {
    setMuted((prev) => ({ ...prev, [filmId]: !prev[film.id] }));
  };

  return (
    <>
      {/* Section label */}
      <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4 sm:pb-5">
        <p className="text-[9px] uppercase tracking-[0.16em] text-[#B79569] sm:text-[10px] sm:tracking-[0.3em]">
          Moving Pictures
        </p>

        <p className="shrink-0 font-display text-base italic text-[#B79569] sm:text-xl">
          05 / In Motion
        </p>
      </div>

      {/* Heading */}
      <div className="pt-12 text-center sm:pt-14 lg:pt-16">
        <h2
          id="films-title"
          className="font-display text-[clamp(40px,9vw,88px)] leading-[0.94] tracking-[-0.04em]"
        >
          Beauty,
          <span className="block italic text-[#B79569]">in motion.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-[380px] text-sm leading-7 text-white/60 sm:mt-6 lg:text-[15px] lg:leading-8">
          Short films from the chair — textures, techniques and the quiet
          transformations a still frame never quite catches.
        </p>
      </div>

      {/* Film strip */}
      <div className="mx-auto mt-10 w-full max-w-[640px] overflow-hidden rounded-lg bg-[#0F0D0B] shadow-2xl shadow-black/60 ring-1 ring-white/10 sm:mt-12 lg:mt-14">
        <SprocketStrip />

        <div className="grid grid-cols-2 gap-3 px-3 py-3 sm:gap-5 sm:px-5 sm:py-5">
          {films.map((film, i) => (
            <VideoCard
              key={film.id}
              film={film}
              index={i}
              isActive={playingIndex === i}
              muted={muted[film.id]}
              onEnter={handleEnter}
              onEnded={handleEnded}
              onToggleMute={toggleMute}
              registerRef={registerRef}
            />
          ))}
        </div>

        <SprocketStrip />
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Gallery (images + films, one section)                              */
/* ------------------------------------------------------------------ */

export default function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden bg-[#171412] text-[#F5EFE6]"
    >
      {/* Background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#B79569]/10 blur-[120px] sm:h-[600px] sm:w-[600px] sm:blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[60%] h-[380px] w-[380px] rounded-full bg-[#B79569]/8 blur-[120px] sm:h-[520px] sm:w-[520px] sm:blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        {/* 04 / The Portfolio — images */}
        <ImageGallery />

        {/* Separation */}
        <div
          aria-hidden="true"
          className="my-14 flex items-center gap-4 sm:my-20 lg:my-24"
        >
          <span className="h-px flex-1 bg-white/15" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#B79569]/70" />
          <span className="h-px flex-1 bg-white/15" />
        </div>

        {/* 05 / In Motion — videos */}
        <VideoShowcase />

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 sm:mt-16 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-2xl italic sm:text-3xl">
              Your moment could be next.
            </p>

            <p className="mt-2 text-xs text-white/60">
              Let's create something beautiful together.
            </p>
          </div>

          <a
            href="#contact"
            className={`group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-b-md rounded-t-[28px] bg-[#B79569] px-6 text-center text-[9px] uppercase tracking-[0.15em] text-[#171412] transition-colors hover:bg-[#C9A97E] sm:w-auto sm:px-8 sm:text-[10px] sm:tracking-[0.18em] ${focusRing}`}
          >
            Book Your Appointment

            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}