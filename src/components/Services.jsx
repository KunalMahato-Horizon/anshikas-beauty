"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const CL = "https://res.cloudinary.com/dla8tkflq";

const services = [
  {
    number: "01",
    title: "Bridal & Occasion",
    subtitle: "Makeup artistry",
    description:
      "Celebrate your special moments with beautiful, thoughtfully created looks.",
    image: `${CL}/image/upload/v1797607844/Bride-1_aa4z2f.jpg`,
    imageAlt: "Bridal makeup portrait by Anshika",
    groups: [
      {
        heading: "Makeup",
        items: [
          ["HD Makeup", "₹8,000"],
          ["HD Waterproof", "₹10,000"],
          ["Airbrush", "₹12,000"],
        ],
      },
    ],
  },
  {
    number: "02",
    title: "Hair Styling",
    subtitle: "Style & care",
    description:
      "From elegant styling to everyday hair transformations.",
    image: `${CL}/image/upload/v1797607844/Bride-3_jtqpod.jpg`,
    imageAlt: "Hair styling by Anshika",
    groups: [
      {
        heading: "Hair Cutting",
        items: [
          ["Straight Cut", "₹40"],
          ["Front Cut", "₹60"],
          ["U Cut", "₹80"],
          ["V Cut", "₹180"],
          ["Layer Cut", "₹210"],
          ["Step Cut", "₹350"],
          ["Layer With Step", "₹350"],
          ["Signature Cut", "₹350"],
          ["Graduate Cut", "₹350"],
          ["Butterfly Cut", "₹400"],
        ],
      },
      {
        heading: "Hair Treatment",
        items: [
          ["One Strips Highlighter", "₹210"],
          ["Hair Spa (according to length)", "₹800"],
          ["Dandruff Treatment", "₹1,200"],
          ["Hair Fall Treatment", "₹1,500"],
          ["Half Hair Colour", "₹2,000"],
          ["Global Hair Highlight Colour", "₹2,500"],
          ["Permanent Hair Straightening", "₹5,000"],
        ],
      },
    ],
  },
  {
    number: "03",
    title: "Skin Rituals",
    subtitle: "Skincare & glow",
    description:
      "Discover beauty treatments designed around your skincare needs.",
    image: `${CL}/video/upload/v1797607892/Hydra_Facial_ijzwso.jpg`,
    imageAlt: "Hydra facial treatment by Anshika",
    groups: [
      {
        heading: "Cleanup",
        items: [
          ["Fruit Cleanup", "₹200"],
          ["Papaya Cleanup", "₹200"],
          ["Gold Cleanup", "₹350"],
          ["Lotus Professional Cleanup", "₹500"],
        ],
      },
      {
        heading: "Facial",
        items: [
          ["Fruit Facial", "₹300"],
          ["Papaya Facial", "₹350"],
          ["VLCC Pearl", "₹400"],
          ["VLCC Gold", "₹450"],
          ["VLCC Diamond", "₹450"],
          ["Nature's Pearl", "₹700"],
          ["Nature's Gold", "₹850"],
          ["Lotus Diamond Facial", "₹1,200"],
          ["Lotus Professional Facial", "₹1,500"],
          ["O3+ Professional Facial", "₹1,500"],
          ["Hydra Facial", "₹1,500 onwards"],
          ["Wrinkles Treatment", "₹2,000"],
          ["Pimple Treatment", "₹2,000"],
          ["Anti-ageing Treatment", "₹2,000"],
        ],
      },
      {
        heading: "Bleach & D-Tan",
        items: [
          ["Herbal Bleach", "₹150"],
          ["Gold / Diamond Bleach", "₹200"],
          ["Lotus Professional Bleach", "₹200"],
          ["Nature's Bleach", "₹250"],
          ["Cheryl's Anti-Ageing Bleach", "₹400"],
          ["D-Tan — VLCC Wellness", "₹200"],
          ["D-Tan — Raaga", "₹300"],
          ["D-Tan — O3+", "₹350"],
        ],
      },
    ],
  },
  {
    number: "04",
    title: "Body Essentials",
    subtitle: "Threading · Waxing · Nails",
    description:
      "The finer details — threading, waxing and nail care to complete your look.",
    image: `${CL}/image/upload/v1797607844/Nails-1_t7zboc.jpg`,
    imageAlt: "Nail art and body care by Anshika",
    groups: [
      {
        heading: "Threading",
        items: [
          ["Upper Lips", "₹10"],
          ["Eyebrow", "₹30"],
          ["Eyebrow + Forehead", "₹40"],
        ],
      },
      {
        heading: "Waxing",
        columns: ["Area", "Regular", "Rica"],
        items: [
          ["Upper Lips", "₹30", "—"],
          ["Forehead", "₹50", "—"],
          ["Under Arms", "₹80", "—"],
          ["Half Hand", "₹150", "—"],
          ["Full Face", "₹200", "—"],
          ["Full Hand", "₹250", "₹550"],
          ["Half Leg", "₹200", "₹600"],
          ["Full Leg", "₹450", "—"],
        ],
      },
      {
        heading: "Manicure, Pedicure & Body Polishing",
        items: [
          ["Manicure", "₹500"],
          ["Pedicure", "₹600"],
          ["Full Body Polishing", "₹2,500"],
        ],
      },
    ],
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171412]";

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */

function ServiceCard({ service, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(service)}
      aria-label={`View price list for ${service.title}`}
      className={`group flex h-full w-full min-w-0 flex-col rounded-b-lg rounded-t-full border border-[#B79569]/30 p-2 transition-colors duration-500 hover:border-[#B79569] ${focusRing}`}
    >

      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-[#302720]">

        <img
          src={service.image}
          alt={service.imageAlt}
          width={900}
          height={1200}
          sizes="(max-width: 767px) 76vw, (max-width: 1279px) 40vw, 24vw"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-110"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171412]/70 via-transparent to-transparent"
        />

        {/* Category label */}
        <span className="absolute bottom-3 left-1/2 max-w-[90%] -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-[#171412]/50 px-3 py-1.5 text-[8px] uppercase tracking-[0.13em] text-white backdrop-blur-sm sm:bottom-4 sm:px-4 sm:text-[9px] sm:tracking-[0.16em]">
          {service.subtitle}
        </span>

      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-2 pb-3 pt-5 text-center sm:px-3 sm:pt-6">

        <span className="text-[9px] tracking-[0.25em] text-[#B79569] sm:text-[10px]">
          {service.number}
        </span>

        <h3 className="mt-2 font-display text-[clamp(21px,5vw,28px)] leading-tight sm:text-2xl lg:text-[26px]">
          {service.title}
        </h3>

        <p className="mx-auto mt-2 max-w-[260px] text-[12px] leading-6 text-white/65 sm:text-[13px]">
          {service.description}
        </p>

        {/* Price list link */}
        <div className="mt-auto pt-5">

          <span className="flex min-h-11 items-center justify-center gap-2 rounded-b-md rounded-t-[22px] border border-[#B79569]/60 px-2 text-[9px] uppercase tracking-[0.14em] transition-colors duration-300 group-hover:bg-[#B79569] group-hover:text-[#171412] sm:text-[10px] sm:tracking-[0.18em]">
            View Prices

            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>

        </div>

      </div>

    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Price group (inside the popup)                                     */
/* ------------------------------------------------------------------ */

function PriceGroup({ group }) {
  const hasColumns = Array.isArray(group.columns) && group.columns.length === 3;

  return (
    <div className="mt-6 first:mt-5">

      <p className="border-b border-[#B79569]/40 pb-2 text-[9px] uppercase tracking-[0.22em] text-[#B79569]">
        {group.heading}
      </p>

      <ul className="mt-1">

        {hasColumns && (
          <li className="flex items-center justify-between gap-3 border-b border-white/5 py-1.5 text-[8px] uppercase tracking-[0.15em] text-white/40">

            <span>{group.columns[0]}</span>

            <span className="flex shrink-0 gap-4">
              <span className="w-14 text-right">{group.columns[1]}</span>
              <span className="w-14 text-right">{group.columns[2]}</span>
            </span>

          </li>
        )}

        {group.items.map((row) => (
          <li
            key={row[0]}
            className="flex items-center justify-between gap-3 border-b border-white/5 py-2 text-[13px] sm:text-sm"
          >

            <span className="min-w-0 text-white/75">
              {row[0]}
            </span>

            {hasColumns ? (
              <span className="flex shrink-0 gap-4 tabular-nums text-[#B79569]">
                <span className="w-14 text-right">{row[1]}</span>
                <span className="w-14 text-right">{row[2]}</span>
              </span>
            ) : (
              <span className="shrink-0 tabular-nums text-[#B79569]">
                {row[1]}
              </span>
            )}

          </li>
        ))}

      </ul>

    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function Services() {
  const [active, setActive] = useState(null);
  const dialogRef = useRef(null);

  const open = active !== null;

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

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-hidden bg-[#171412] text-[#F5EFE6]"
    >

      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[300px] w-[300px] rounded-full bg-[#8C655B]/15 blur-[110px] sm:h-[500px] sm:w-[500px] sm:blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 md:px-10 lg:px-16 lg:py-28">

        {/* Section header */}
        <div className="mb-10 flex items-center justify-between gap-3 border-b border-white/15 pb-5 sm:mb-14 lg:mb-16">

          <p className="text-[9px] uppercase tracking-[0.2em] text-[#B79569] sm:text-[10px] sm:tracking-[0.3em]">
            What We Do
          </p>

          <p className="shrink-0 font-display text-base italic text-[#B79569] sm:text-xl">
            02 / Our Services
          </p>

        </div>

        {/* Introduction */}
        <div className="mx-auto max-w-[850px] text-center">

          <h2
            id="services-title"
            className="font-display text-[clamp(40px,10vw,76px)] leading-[0.95] tracking-[-0.045em] sm:text-[clamp(58px,8vw,92px)]"
          >
            The art of

            <span className="mt-1 block italic text-[#B79569]">
              feeling beautiful.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-[480px] text-[13px] leading-7 text-white/65 sm:mt-6 sm:text-[15px] sm:leading-8">
            Every detail matters. Explore our beauty experiences and discover
            the little things that make you feel extraordinary.
          </p>

        </div>

        {/* Mobile swipe hint */}
        <p className="mt-9 text-center text-[9px] uppercase tracking-[0.2em] text-white/50 md:hidden">
          Swipe to explore
          <span aria-hidden="true" className="ml-2 text-[#B79569]">
            →
          </span>
        </p>

        {/* Service cards */}
        <ul className="-mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:scroll-px-8 sm:gap-5 sm:px-8 md:mx-auto md:mt-14 md:grid md:max-w-[680px] md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:max-w-[800px] lg:gap-8 xl:max-w-none xl:grid-cols-4 xl:gap-5 xl:pb-12">

          {services.map((service) => (
            <li
              key={service.number}
              className="w-[78%] max-w-[300px] shrink-0 snap-start sm:w-[65%] md:w-auto md:max-w-none xl:even:translate-y-12"
            >
              <ServiceCard service={service} onOpen={setActive} />
            </li>
          ))}

        </ul>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 sm:mt-16 sm:flex-row sm:gap-8 lg:mt-20 lg:pt-10">

          <div className="min-w-0 text-center sm:text-left">

            <p className="font-display text-2xl italic sm:text-3xl">
              Your beauty, your expression.
            </p>

            <p className="mt-2 text-[11px] leading-6 text-white/60 sm:text-xs">
              Have something special in mind? Let's talk.
            </p>

          </div>

          <a
            href="#contact"
            className={`group inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-4 rounded-b-md rounded-t-[28px] bg-[#B79569] px-7 text-[9px] uppercase tracking-[0.17em] text-[#171412] transition-colors duration-300 hover:bg-[#C9A97E] sm:w-auto sm:px-8 sm:text-[10px] sm:tracking-[0.2em] ${focusRing}`}
          >
            Let's Talk Beauty

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </a>

        </div>

      </div>

      {/* Price list dialog */}
      {active && (
        <dialog
          ref={dialogRef}
          aria-label={`${active.title} price list`}
          onClose={() => setActive(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="m-auto max-h-[92dvh] w-[calc(100vw-2rem)] max-w-[540px] overflow-y-auto rounded-xl border border-[#B79569]/30 bg-[#1D1916] p-5 text-[#F5EFE6] shadow-2xl backdrop:bg-[#100E0C]/90 backdrop:backdrop-blur-md sm:p-8"
        >

          <div className="relative">

            {/* Close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close price list"
              className="absolute -right-1 -top-1 grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-[#B79569] hover:text-[#171412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569]"
            >
              <X size={18} aria-hidden="true" />
            </button>

            {/* Header */}
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#B79569]">
              {active.number} · Price List
            </p>

            <h3 className="mt-2 pr-10 font-display text-3xl italic leading-tight sm:text-4xl">
              {active.title}
            </h3>

            <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-white/45 sm:text-xs">
              {active.subtitle}
            </p>

            {/* Price groups */}
            {active.groups.map((group) => (
              <PriceGroup key={group.heading} group={group} />
            ))}

            {/* Footer CTA */}
            <div className="mt-8 flex flex-col-reverse items-stretch gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-[10px] leading-5 text-white/45 sm:max-w-[55%]">
                Prices may vary with hair length, product choice and service.
              </p>

              <a
                href="#contact"
                onClick={close}
                className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-b-md rounded-t-[24px] bg-[#B79569] px-6 text-[10px] uppercase tracking-[0.17em] text-[#171412] transition-colors hover:bg-[#C9A97E] ${focusRing}`}
              >
                Enquire Now

                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </a>

            </div>

          </div>

        </dialog>
      )}

    </section>
  );
}