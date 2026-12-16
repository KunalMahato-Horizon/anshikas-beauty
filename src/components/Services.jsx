
"use client";

import { ArrowUpRight } from "lucide-react";

// Replace these sample images with Anshika's own photos.
const services = [
  {
    number: "01",
    title: "Bridal & Occasion",
    subtitle: "Makeup artistry",
    description:
      "Celebrate your special moments with beautiful, thoughtfully created looks.",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Sample professional makeup editorial portrait",
  },
  {
    number: "02",
    title: "Hair Styling",
    subtitle: "Style & care",
    description:
      "From elegant styling to everyday hair transformations.",
    image:
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Sample professional hair styling",
  },
  {
    number: "03",
    title: "Skin Rituals",
    subtitle: "Skincare & glow",
    description:
      "Discover beauty treatments designed around your skincare needs.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Sample skincare and facial treatment",
  },
  {
    number: "04",
    title: "Nail Art",
    subtitle: "The finer details",
    description:
      "Add a personal touch with beautiful nail styling and creativity.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=85",
    imageAlt: "Sample nail art and manicure",
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171412]";

function ServiceCard({ service }) {
  return (
    <a
      href="#contact"
      aria-label={`Enquire about ${service.title}`}
      className={`group flex h-full min-w-0 flex-col rounded-b-lg rounded-t-full border border-[#B79569]/30 p-2 transition-colors duration-500 hover:border-[#B79569] ${focusRing}`}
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

        {/* Enquiry link */}
        <div className="mt-auto pt-5">

          <span className="flex min-h-11 items-center justify-center gap-2 rounded-b-md rounded-t-[22px] border border-[#B79569]/60 px-2 text-[9px] uppercase tracking-[0.14em] transition-colors duration-300 group-hover:bg-[#B79569] group-hover:text-[#171412] sm:text-[10px] sm:tracking-[0.18em]">
            Enquire Now

            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>

        </div>

      </div>

    </a>
  );
}

export default function Services() {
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
              <ServiceCard service={service} />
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
    </section>
  );
}
