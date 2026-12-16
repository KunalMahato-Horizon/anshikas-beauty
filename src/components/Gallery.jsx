
"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=85`;

// Sample photos. Replace with Anshika's actual work.
const galleryItems = [
  {
    id: "01",
    title: "The Bridal Edit",
    category: "Bridal",
    image: unsplash("1487412720507-e7ab37603c6f"),
    alt: "Sample bridal beauty portrait",
  },
  {
    id: "02",
    title: "The Art of Makeup",
    category: "Makeup",
    image: unsplash("1522335789203-aabd1fc54bc9"),
    alt: "Sample professional makeup photography",
  },
  {
    id: "03",
    title: "Hair Expressions",
    category: "Hair",
    image: unsplash("1560869713-7d0a29430803"),
    alt: "Sample hair styling photography",
  },
  {
    id: "04",
    title: "A Moment of Glow",
    category: "Skin",
    image: unsplash("1570172619644-dfd03ed5d881"),
    alt: "Sample skincare treatment photography",
  },
  {
    id: "05",
    title: "Details Matter",
    category: "Nails",
    image: unsplash("1604654894610-df63bc536371"),
    alt: "Sample nail art photography",
  },
  {
    id: "06",
    title: "Beauty in Practice",
    category: "Academy",
    image: unsplash("1560066984-138dadb4c035"),
    alt: "Sample salon and academy photography",
  },
];

const categories = [
  "All",
  ...new Set(galleryItems.map((item) => item.category)),
];

// Smaller movements on mobile, original artistic tilts on larger screens.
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

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(null);

  const dialogRef = useRef(null);
  const touchX = useRef(null);

  const items =
    category === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === category);

  const open = index !== null;
  const selected = open ? items[index] : null;

  const move = (step) => {
    setIndex((current) => {
      if (current === null || items.length <= 1) return current;
      return (current + step + items.length) % items.length;
    });
  };

  // Open native dialog and lock background scrolling.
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
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden bg-[#171412] text-[#F5EFE6]"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#B79569]/10 blur-[120px] sm:h-[600px] sm:w-[600px] sm:blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-28">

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
            <span className="block italic text-[#B79569]">
              A story.
            </span>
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
          className={`mx-auto mt-10 grid gap-x-3 gap-y-9 pb-8 sm:mt-12 sm:gap-x-6 sm:gap-y-12 md:gap-x-10 md:gap-y-14 lg:mt-16 ${
            items.length === 1
              ? "max-w-[320px] grid-cols-1"
              : "grid-cols-2 md:grid-cols-3"
          }`}
        >
          {items.map((item, i) => (
            <li
              key={item.id}
              className={`relative min-w-0 transition-transform duration-500 hover:z-10 focus-within:z-10 motion-safe:hover:translate-y-0 motion-safe:hover:rotate-0 motion-safe:hover:scale-105 ${tilts[i % tilts.length]}`}
            >
              {/* Decorative tape */}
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
            </li>
          ))}
        </ul>

        <p className="mt-5 text-center text-[9px] uppercase tracking-[0.2em] text-white/45 sm:mt-6 sm:text-[10px] sm:tracking-[0.25em]">
          Tap a photo for a closer look
        </p>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 sm:mt-14 md:flex-row">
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
          {/* Preview image */}
          <div className="relative">
            <img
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

          {/* Preview information and navigation */}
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
    </section>
  );
}
