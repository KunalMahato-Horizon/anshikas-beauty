"use client";

import { useEffect, useState } from "react";

const CL = "https://res.cloudinary.com/dla8tkflq";

// All bridal / nail work — one is chosen at random per page load.
const HERO_IMAGES = [
  {
    src: `${CL}/image/upload/v1797607844/Bride-1_aa4z2f.jpg`,
    alt: "Bridal beauty portrait by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607845/Bride-2_znl0pp.jpg`,
    alt: "Soft bridal makeup look by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607844/Bride-3_jtqpod.jpg`,
    alt: "Classic bridal styling portrait by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607845/Bride-4_ljibs6.jpg`,
    alt: "Close-up bridal makeup detail by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607845/Bride-5_eerb2u.jpg`,
    alt: "Radiant bridal glow portrait by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607847/Bride-6_cbt3kl.jpg`,
    alt: "Full bridal ceremony look by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607848/Bride-7_jx3k2r.jpg`,
    alt: "Bridal radiance portrait by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607843/Bride-8_svuxmw.jpg`,
    alt: "Bridal hair and makeup details by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607843/Bride-9_efe65j.jpg`,
    alt: "Bridal portrait with intricate details by Anshika",
    category: "Bridal",
  },
  {
    src: `${CL}/image/upload/v1797607844/Nails-1_t7zboc.jpg`,
    alt: "Nail art detail photograph by Anshika",
    category: "Nails",
  },
];

const MARQUEE_ITEMS = [
  "Bridal Makeup",
  "Hair Couture",
  "Skin Rituals",
  "Nail Art",
  "Beauty Academy",
  "Makeovers",
  "Elegance",
];

// Placeholder figures: replace with verified business information.
const STATS = [
  ["01", "8+", "Years"],
  ["02", "3K+", "Clients"],
  ["03", "4", "Pro courses"],
];

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

const CSS = `
@keyframes ah-reveal {
  to {
    opacity: 1;
    transform: none;
  }
}

.ah-reveal {
  opacity: 0;
  transform: translateY(22px);
  animation: ah-reveal .95s cubic-bezier(.2,.7,.2,1) forwards;
  animation-delay: var(--d, 0ms);
}

@keyframes ah-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.ah-marquee {
  animation: ah-marquee 34s linear infinite;
}

@keyframes ah-spin {
  to { transform: rotate(360deg); }
}

.ah-spin {
  animation: ah-spin 22s linear infinite;
}

@keyframes ah-zoom {
  from { transform: scale(1.1); }
  to { transform: scale(1); }
}

.ah-zoom {
  animation: ah-zoom 18s ease-in-out infinite alternate;
}

@keyframes ah-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-7px); }
}

.ah-float {
  animation: ah-float 7s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .ah-reveal,
  .ah-marquee,
  .ah-spin,
  .ah-zoom,
  .ah-float {
    animation: none !important;
  }

  .ah-reveal {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#171412]";

export default function Hero() {
  // null until mounted → avoids SSR/CSR hydration mismatch.
  // Once picked, the choice stays fixed until the page is reloaded.
  const [picks, setPicks] = useState(null);

  useEffect(() => {
    const total = HERO_IMAGES.length;

    const main = Math.floor(Math.random() * total);

    // Pick a second, different image for the small floating card.
    let small = Math.floor(Math.random() * (total - 1));
    if (small >= main) small += 1;

    setPicks({ main, small });
  }, []);

  const mainImage = picks ? HERO_IMAGES[picks.main] : null;
  const smallImage = picks ? HERO_IMAGES[picks.small] : null;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#171412] text-ivory"
    >
      <style>{CSS}</style>

      {/* Film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage: GRAIN,
          backgroundSize: "180px 180px",
        }}
      />

      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-[320px] w-[320px] rounded-full bg-gold/20 blur-[110px] sm:h-[560px] sm:w-[560px] sm:blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 right-0 h-[280px] w-[280px] rounded-full bg-[#8C655B]/25 blur-[110px] sm:h-[460px] sm:w-[460px] sm:blur-[140px]"
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 sm:px-8 md:px-10 lg:px-12 xl:px-16">

        {/* Meta bar */}
        <div className="flex items-center justify-between gap-2 border-b border-ivory/10 py-4 sm:py-5">

          <span
            className="ah-reveal text-[7px] uppercase tracking-[0.14em] text-ivory/50 sm:text-[10px] sm:tracking-[0.28em]"
            style={{ "--d": "0ms" }}
          >
            Anshika's — Est. Bokaro
          </span>

          <span
            className="ah-reveal hidden text-[10px] uppercase tracking-[0.28em] text-ivory/45 md:block"
            style={{ "--d": "80ms" }}
          >
            Issue N° 01 · Beauty & Makeover
          </span>

          <span
            className="ah-reveal text-right text-[7px] uppercase tracking-[0.14em] text-ivory/50 sm:text-[10px] sm:tracking-[0.28em]"
            style={{ "--d": "160ms" }}
          >
            Chandankiyari · JH
          </span>

        </div>

        {/* Main composition */}
        <div className="grid flex-1 grid-cols-1 items-start gap-8 py-8 sm:gap-12 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:gap-y-8 lg:py-14 xl:gap-x-12 xl:gap-y-10 xl:py-16">

          {/* Heading */}
          <div className="relative z-10 min-w-0 w-full lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">

            <p
              className="ah-reveal text-[8px] uppercase tracking-[0.26em] text-gold sm:text-[10px] sm:tracking-[0.4em]"
              style={{ "--d": "200ms" }}
            >
              Beauty · Makeover · Academy
            </p>

            <h1
              id="hero-title"
              className="mt-5 font-display leading-[0.88] tracking-[-0.045em]"
            >

              <span
                className="ah-reveal block text-[clamp(40px,10vw,76px)] text-ivory sm:text-[clamp(68px,8vw,100px)] lg:text-[clamp(64px,6.2vw,104px)] xl:text-[clamp(76px,7vw,120px)]"
                style={{ "--d": "280ms" }}
              >
                Beauty,
              </span>

              <span
                className="ah-reveal block pl-[0.12em] text-[clamp(40px,10vw,76px)] italic text-gold sm:pl-[0.25em] sm:text-[clamp(68px,8vw,100px)] lg:text-[clamp(64px,6.2vw,104px)] xl:text-[clamp(76px,7vw,120px)]"
                style={{ "--d": "360ms" }}
              >
                reimagined.
              </span>

            </h1>
          </div>

          {/* Image composition */}
          <div className="relative z-10 min-w-0 w-full lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">

            <div className="relative mx-auto w-full max-w-[340px] pb-12 sm:max-w-[400px] sm:pb-14 lg:max-w-[360px] xl:max-w-[420px]">

              {/* Main arch image — random per page load, then fixed */}
              <figure
                className="ah-reveal relative aspect-[4/5] overflow-hidden rounded-t-[110px] bg-[#2a221c] sm:aspect-[3/4] sm:rounded-t-[200px] lg:rounded-t-[180px] xl:rounded-t-[220px]"
                style={{ "--d": "300ms" }}
              >

                {mainImage && (
                  <img
                    key={mainImage.src}
                    src={mainImage.src}
                    alt={mainImage.alt}
                    width={900}
                    height={1200}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 80vw, 42vw"
                    fetchPriority="high"
                    decoding="async"
                    className="ah-zoom h-full w-full object-cover object-[50%_28%]"
                  />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171412]/80 via-transparent to-[#171412]/10"
                />

                <figcaption className="absolute bottom-5 left-4 max-w-[75%] text-white sm:bottom-8 sm:left-8 sm:max-w-[65%]">

                  <p className="text-[7px] uppercase tracking-[0.2em] text-white/75 sm:text-[9px] sm:tracking-[0.35em]">
                    The Art of Transformation
                  </p>

                  <p className="mt-2 font-display text-lg italic leading-tight sm:text-2xl">
                    Elegance is timeless.
                  </p>

                </figcaption>

              </figure>

              {/* Rotating seal — 50% size */}
              <div
                className="ah-reveal absolute bottom-5 left-[-2px] grid h-[34px] w-[34px] place-items-center rounded-full bg-gold text-[#171412] shadow-2xl sm:bottom-5 sm:-left-4 sm:h-14 sm:w-14 lg:-left-3 xl:-left-5"
                style={{ "--d": "500ms" }}
              >

                <svg
                  viewBox="0 0 120 120"
                  className="ah-spin absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >

                  <defs>
                    <path
                      id="ah-seal"
                      d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                    />
                  </defs>

                  <text
                    className="fill-current text-[7.5px] uppercase"
                    style={{ letterSpacing: "0.16em" }}
                  >
                    <textPath href="#ah-seal" startOffset="0">
                      Anshika's · Beauty · Academy ·
                    </textPath>
                  </text>

                </svg>

                <span className="font-display text-[9px] italic sm:text-xs">
                  A.
                </span>

              </div>

              {/* Floating detail card — a second random image, in black & white */}
              <div
                className="ah-reveal absolute bottom-0 right-1 sm:right-0"
                style={{ "--d": "560ms" }}
              >

                <figure className="ah-float w-[92px] border border-ivory/15 bg-[#2a221c] p-1.5 shadow-2xl sm:w-40">

                  {smallImage && (
                    <img
                      key={smallImage.src}
                      src={smallImage.src}
                      alt={smallImage.alt}
                      width={800}
                      height={640}
                      sizes="(max-width: 639px) 92px, 160px"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[5/4] w-full object-cover object-[50%_30%] grayscale contrast-[1.05]"
                    />
                  )}

                  <figcaption className="px-1 pb-1 pt-2">

                    <p className="font-display text-[13px] italic leading-tight text-ivory sm:text-base">
                      A closer look.
                    </p>

                    <p className="mt-1 text-[6px] uppercase tracking-[0.12em] text-ivory/45 sm:text-[7px] sm:tracking-[0.22em]">
                      {smallImage ? `${smallImage.category} · Detail` : "\u00A0"}
                    </p>

                  </figcaption>

                </figure>

              </div>

            </div>

          </div>

          {/* Description, CTAs and stats */}
          <div className="relative z-10 min-w-0 w-full lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-4">

            <p
              className="ah-reveal max-w-[46ch] text-[13px] leading-7 text-ivory/60 sm:text-sm sm:leading-8 md:text-base"
              style={{ "--d": "440ms" }}
            >
              More than a makeover — a moment to feel confident,
              elegant and unmistakably yourself. Step into Anshika's,
              where every detail is composed for you.
            </p>

            {/* CTAs */}
            <div
              className="ah-reveal mt-7 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-4"
              style={{ "--d": "520ms" }}
            >

              <a
                href="#services"
                className={`group inline-flex min-h-14 w-full items-center justify-center gap-3 bg-gold px-6 py-4 text-[10px] uppercase tracking-[0.16em] text-[#171412] transition-colors hover:bg-[#C9A97E] sm:w-auto sm:px-8 sm:tracking-[0.22em] ${focusRing}`}
              >
                Explore Services

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>

              </a>

              <a
                href="#academy"
                className={`inline-flex min-h-12 items-center justify-center gap-2 py-3 text-[9px] uppercase tracking-[0.14em] text-ivory/75 underline-offset-8 transition-colors hover:text-gold hover:underline sm:justify-start sm:py-4 sm:text-[10px] sm:tracking-[0.22em] ${focusRing}`}
              >
                Enquire About Courses
                <span aria-hidden="true">↗</span>
              </a>

            </div>

            {/* Stats */}
            <div
              className="ah-reveal mt-9 grid w-full max-w-[520px] grid-cols-3 gap-2 border-t border-ivory/10 pt-5 sm:mt-14 sm:gap-4 sm:pt-6"
              style={{ "--d": "600ms" }}
            >

              {STATS.map(([num, value, label]) => (
                <div
                  key={num}
                  className="min-w-0 border-l border-ivory/15 pl-2 sm:pl-3"
                >

                  <span className="block text-[8px] tracking-[0.2em] text-gold sm:text-[9px] sm:tracking-[0.3em]">
                    {num}
                  </span>

                  <span className="mt-1 block font-display text-xl text-ivory sm:text-2xl">
                    {value}
                  </span>

                  <span className="mt-1 block break-words text-[7px] leading-tight uppercase tracking-[0.08em] text-ivory/45 sm:text-[9px] sm:tracking-[0.2em]">
                    {label}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden border-t border-ivory/10 bg-[#120f0d] py-3 sm:py-4">

        <div
          className="ah-marquee flex w-max whitespace-nowrap"
          aria-hidden="true"
        >

          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center"
            >

              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="flex items-center gap-4 px-4 text-[8px] uppercase tracking-[0.2em] text-ivory/55 sm:gap-6 sm:px-6 sm:text-[10px] sm:tracking-[0.3em]"
                >
                  {item}

                  <span aria-hidden="true" className="text-gold">
                    ✦
                  </span>

                </span>
              ))}

            </div>
          ))}

        </div>

        <span className="sr-only">
          Bridal Makeup, Hair Couture, Skin Rituals, Nail Art,
          Beauty Academy, Makeovers and Elegance.
        </span>

      </div>

    </section>
  );
}