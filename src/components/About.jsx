
"use client";

// Replace both images with Anshika's own photos before launch.
const images = {
  makeup:
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1100&q=85",
  salon:
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=85",
};

const values = [
  {
    number: "01",
    title: "Artistry",
    description: "Beauty expressed through creativity and detail.",
  },
  {
    number: "02",
    title: "Care",
    description: "A welcoming experience that puts you first.",
  },
  {
    number: "03",
    title: "Learning",
    description: "Discovering skills and the art of beauty.",
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE6]";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-[#F5EFE6] text-[#211C18]"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 md:px-10 lg:px-16 lg:py-28">

        {/* Section header */}
        <div className="mb-10 flex items-center justify-between gap-3 border-b border-[#211C18]/15 pb-5 sm:mb-14 lg:mb-16">

          <p className="text-[9px] uppercase tracking-[0.2em] text-[#8C655B] sm:text-[10px] sm:tracking-[0.3em]">
            A Little About Us
          </p>

          <p className="shrink-0 font-display text-base italic text-[#8C655B] sm:text-xl">
            01 / The Story
          </p>

        </div>

        {/* Main composition */}
        <div className="grid grid-cols-1 items-center gap-y-10 sm:gap-y-12 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-0 xl:gap-x-20">

          {/* Heading */}
          <div className="relative z-10 min-w-0 w-full text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">

            <p className="mb-5 flex items-center justify-center gap-3 text-[9px] uppercase tracking-[0.25em] text-[#8C655B] sm:text-[10px] sm:tracking-[0.3em] lg:justify-start">

              <span className="h-px w-8 bg-[#B79569]" />

              More Than Beauty

              <span className="h-px w-8 bg-[#B79569] lg:hidden" />

            </p>

            <h2
              id="about-title"
              className="font-display text-[clamp(46px,11vw,76px)] leading-[0.94] tracking-[-0.045em] sm:text-[clamp(64px,9vw,88px)] lg:text-[clamp(58px,6vw,86px)] xl:text-[clamp(70px,6.5vw,96px)]"
            >
              Beauty is
              <br />

              personal<span className="text-[#B79569]">.</span>
              <br />

              <span className="italic text-[#8C655B]">
                So are we.
              </span>
            </h2>

          </div>

          {/* Image composition */}
          <div className="relative z-10 mx-auto mb-8 mt-3 w-full max-w-[340px] sm:mb-10 sm:max-w-[400px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:my-0 lg:max-w-[390px] xl:max-w-[440px]">

            {/* Decorative border */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 -translate-y-2 rounded-t-full border border-[#B79569]/70 sm:translate-x-3 sm:-translate-y-3"
            />

            {/* Main image */}
            <figure className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-[#D7C7B5]">

              <img
                src={images.makeup}
                alt="Sample professional beauty and makeup photography"
                width={900}
                height={1125}
                sizes="(max-width: 639px) 85vw, (max-width: 1023px) 70vw, 40vw"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171412]/65 via-transparent to-transparent"
              />

              <figcaption className="absolute bottom-5 right-4 w-[55%] text-right text-white sm:bottom-9 sm:right-8 sm:w-[48%]">

                <span className="block text-[8px] uppercase tracking-[0.16em] text-white/75 sm:text-[9px] sm:tracking-[0.2em]">
                  The Anshika's Experience
                </span>

                <span className="mt-2 block font-display text-xl italic leading-tight sm:text-3xl">
                  Made with care.
                </span>

              </figcaption>

            </figure>

            {/* Floating salon image */}
            <div className="absolute -bottom-9 -left-3 w-[35%] rounded-t-full border-4 border-[#F5EFE6] bg-white p-1 shadow-xl sm:-bottom-10 sm:-left-7 sm:w-[38%] sm:border-[5px] lg:-left-9 xl:-left-12">

              <img
                src={images.salon}
                alt="Sample beauty salon interior"
                width={600}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-t-full object-cover"
              />

              <p className="py-2 text-center font-display text-sm italic text-[#211C18] sm:text-lg">
                Your space.
              </p>

            </div>

          </div>

          {/* Description and buttons */}
          <div className="relative z-10 min-w-0 w-full text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">

            <div className="mx-auto max-w-[470px] space-y-4 text-[14px] leading-7 text-[#655D55] sm:text-base sm:leading-8 lg:mx-0 lg:mt-8">

              <p>
                At Anshika's, we believe beauty is more than just a look.
                It's about confidence, self-expression and feeling comfortable
                in your own skin.
              </p>

              <p>
                From thoughtfully created makeovers to opportunities to learn
                professional beauty skills, we're here to celebrate the many
                ways beauty can be expressed.
              </p>

            </div>

            {/* CTAs */}
            <div className="mx-auto mt-8 flex w-full max-w-[420px] flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:mx-0 lg:max-w-none lg:justify-start">

              <a
                href="#services"
                className={`group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-b-md rounded-t-[26px] bg-[#211C18] px-6 py-3 text-[9px] uppercase tracking-[0.16em] text-[#F5EFE6] transition-colors hover:bg-[#8C655B] sm:w-auto sm:px-7 sm:text-[10px] sm:tracking-[0.18em] ${focusRing}`}
              >
                Discover Our Services

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>

              </a>

              <a
                href="#academy"
                className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-b-md rounded-t-[26px] border border-[#B79569] px-6 py-3 text-[9px] uppercase tracking-[0.16em] transition-colors hover:bg-white sm:w-auto sm:px-7 sm:text-[10px] sm:tracking-[0.18em] ${focusRing}`}
              >
                Explore Academy

                <span aria-hidden="true">
                  ↗
                </span>

              </a>

            </div>

          </div>

        </div>

        {/* Philosophy */}
        <div className="mt-24 sm:mt-28 lg:mt-36">

          <div className="mb-8 text-center sm:mb-10">

            <p className="text-[9px] uppercase tracking-[0.22em] text-[#8C655B] sm:text-[10px] sm:tracking-[0.25em]">
              Our Philosophy
            </p>

            <h3 className="mt-2 font-display text-3xl italic sm:text-4xl">
              What defines us.
            </h3>

          </div>

          <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">

            {values.map((value) => (
              <li
                key={value.number}
                className="group flex min-w-0 items-center gap-5 rounded-b-lg rounded-t-[42px] border border-[#B79569]/40 px-5 py-6 transition-colors duration-500 hover:border-[#171412] hover:bg-[#171412] sm:px-6 sm:py-7 md:flex-col md:gap-0 md:rounded-t-full md:px-5 md:pb-10 md:pt-14 md:text-center lg:pt-16"
              >

                <span className="grid h-12 w-10 shrink-0 place-items-center rounded-t-full border border-[#B79569] text-[10px] tracking-[0.15em] text-[#8C655B] transition-colors duration-500 group-hover:text-[#B79569]">

                  {value.number}

                </span>

                <div className="min-w-0">

                  <h4 className="font-display text-2xl transition-colors duration-500 group-hover:text-[#F5EFE6] md:mt-5 md:text-3xl">
                    {value.title}
                  </h4>

                  <p className="mt-1 text-[12px] leading-6 text-[#655D55] transition-colors duration-500 group-hover:text-[#F5EFE6]/70 sm:text-[13px] md:mx-auto md:mt-2 md:max-w-[220px]">
                    {value.description}
                  </p>

                </div>

              </li>
            ))}

          </ul>

        </div>

      </div>
    </section>
  );
}
