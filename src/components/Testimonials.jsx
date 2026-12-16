
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

// Replace with real client feedback.
// Remove sample: true when adding an authentic review.
const testimonials = [
  {
    shade: "Bridal Rose",
    background: "#7A5149",
    lipstick: "#D4807E",
    quote:
      "The entire experience was wonderful. The attention to detail and the way everything came together made me feel truly special.",
    name: "Sample Client",
    service: "Bridal Makeup",
    sample: true,
  },
  {
    shade: "Velvet Wine",
    background: "#4E2228",
    lipstick: "#A8293D",
    quote:
      "I loved the experience. Everything felt comfortable, welcoming and thoughtfully done. Would definitely love to visit again.",
    name: "Sample Client",
    service: "Beauty Services",
    sample: true,
  },
  {
    shade: "First Lesson",
    background: "#171412",
    lipstick: "#C9775B",
    quote:
      "A beautiful experience with so much to learn. The atmosphere made exploring my interest in beauty even more enjoyable.",
    name: "Sample Client",
    service: "Academy Experience",
    sample: true,
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BC92] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      style={{
        backgroundColor: testimonials[active].background,
      }}
      className="relative overflow-hidden text-[#F5EFE6] motion-safe:transition-colors motion-safe:duration-700"
    >
      <div className="mx-auto max-w-[1100px] px-5 py-14 text-center sm:px-8 sm:py-20 lg:px-10 lg:py-28">

        {/* Section label */}
        <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-4 text-left sm:pb-5">
          <p className="text-[9px] uppercase tracking-[0.14em] text-[#F5EFE6]/70 sm:text-[10px] sm:tracking-[0.3em]">
            The Words We Treasure
          </p>

          <p className="shrink-0 font-display text-base italic sm:text-xl">
            05 / Kind Words
          </p>
        </div>

        {/* Heading */}
        <h2
          id="testimonials-title"
          className="mt-12 font-display text-[clamp(36px,8.5vw,76px)] leading-[0.98] tracking-[-0.04em] sm:mt-14 lg:mt-16 lg:leading-[0.95]"
        >
          Every client has
          <span className="block italic text-[#D8BC92]">
            a shade of happy.
          </span>
        </h2>

        {/* Testimonials */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="mt-10 grid min-h-[250px] place-items-center sm:mt-12 sm:min-h-[240px] lg:mt-14"
        >
          {testimonials.map((item, i) => (
            <figure
              key={item.shade}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 w-full motion-safe:transition-all motion-safe:duration-700 ${
                i === active
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-4 opacity-0"
              }`}
            >
              {item.sample && (
                <span className="inline-block rounded-full border border-white/40 px-3 py-1 text-[8px] uppercase tracking-[0.18em] sm:text-[9px] sm:tracking-[0.2em]">
                  Sample review
                </span>
              )}

              <blockquote className="mx-auto mt-5 max-w-[760px] font-display text-[clamp(21px,4.5vw,36px)] italic leading-[1.4]">
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-6 text-[9px] uppercase tracking-[0.16em] text-[#F5EFE6]/75 sm:text-[10px] sm:tracking-[0.22em]">
                {item.name} · {item.service}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Lipstick selector */}
        <p className="mt-9 text-[9px] uppercase tracking-[0.2em] text-[#F5EFE6]/60 sm:mt-12 sm:text-[10px] sm:tracking-[0.25em]">
          Pick a shade
        </p>

        <div className="mx-auto mt-3 flex max-w-[440px] justify-center gap-2 sm:gap-8">
          {testimonials.map((item, i) => {
            const on = i === active;

            return (
              <button
                key={item.shade}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`group flex min-w-0 flex-1 flex-col items-center rounded-2xl px-1 pb-2 pt-2 sm:px-3 ${focusRing}`}
              >
                {/* Lipstick illustration */}
                <span
                  aria-hidden="true"
                  className="flex h-[132px] flex-col items-center justify-end sm:h-[176px]"
                >
                  {/* Lipstick bullet */}
                  <span className="flex h-[58px] w-8 items-end overflow-hidden sm:h-[76px] sm:w-9">
                    <span
                      style={{
                        backgroundColor: item.lipstick,
                        clipPath:
                          "polygon(0 34%, 100% 0, 100% 100%, 0 100%)",
                      }}
                      className={`block h-full w-full rounded-t-xl shadow-[inset_-9px_0_12px_rgba(0,0,0,0.25)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.3,1.3,.5,1)] ${
                        on
                          ? "translate-y-0"
                          : "translate-y-[58%] group-hover:translate-y-[38%]"
                      }`}
                    />
                  </span>

                  {/* Gold collar */}
                  <span className="block h-6 w-10 rounded-t-sm bg-gradient-to-r from-[#8D6F45] via-[#EBD4A8] to-[#8D6F45] sm:h-8 sm:w-11" />

                  {/* Lipstick body */}
                  <span className="block h-[50px] w-11 rounded-b-lg rounded-t-sm bg-gradient-to-r from-[#0C0A09] via-[#3B332D] to-[#0C0A09] ring-1 ring-white/15 sm:h-[68px] sm:w-[52px]" />
                </span>

                {/* Shade name */}
                <span
                  className={`mt-3 break-words font-display text-[13px] italic leading-tight transition-opacity sm:text-base ${
                    on ? "opacity-100" : "opacity-60"
                  }`}
                >
                  {item.shade}
                </span>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className={`group mx-auto mt-10 flex min-h-14 w-full items-center justify-center gap-4 rounded-b-md rounded-t-[28px] bg-[#F5EFE6] px-6 text-[9px] uppercase tracking-[0.16em] text-[#211C18] transition-colors hover:bg-[#D8BC92] sm:mt-12 sm:w-fit sm:px-8 sm:text-[10px] sm:tracking-[0.2em] ${focusRing}`}
        >
          Find your shade

          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}
