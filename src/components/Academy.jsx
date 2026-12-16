
import { ArrowDown, ArrowUpRight } from "lucide-react";

// Replace with the real courses and Anshika's own photos.
const courses = [
  {
    number: "01",
    title: "Makeup Artistry",
    description: "Explore the creativity behind professional makeup.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85",
    alt: "Sample makeup photography",
    card: "bg-[#F5EFE6] text-[#211C18]",
    accent: "text-[#8C655B]",
  },
  {
    number: "02",
    title: "Hair & Styling",
    description: "Discover techniques, styles and hair artistry.",
    image:
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=85",
    alt: "Sample hair styling photography",
    card: "bg-[#8C655B] text-[#F5EFE6]",
    accent: "text-[#F5EFE6]",
  },
  {
    number: "03",
    title: "Beauty Fundamentals",
    description: "Build your understanding of beauty and personal care.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    alt: "Sample skincare photography",
    card: "bg-[#171412] text-[#F5EFE6]",
    accent: "text-[#B79569]",
  },
];

// Mobile uses smaller offsets to keep the cards visible.
// Larger screens retain the original stacked-card effect.
const stickyTop = [
  "top-[76px] sm:top-[88px] lg:top-[88px]",
  "top-[92px] sm:top-[112px] lg:top-[112px]",
  "top-[108px] sm:top-[136px] lg:top-[136px]",
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569] focus-visible:ring-offset-4 focus-visible:ring-offset-[#E9DED3]";

export default function Academy() {
  // Avoid overflow-hidden here: it would break sticky positioning.
  return (
    <section
      id="academy"
      aria-labelledby="academy-title"
      className="bg-[#E9DED3] text-[#211C18]"
    >
      <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        {/* Section label */}
        <div className="flex items-center justify-between gap-3 border-b border-[#211C18]/15 pb-4 sm:pb-5">
          <p className="text-[9px] uppercase tracking-[0.16em] text-[#8C655B] sm:text-[10px] sm:tracking-[0.3em]">
            The Beauty Academy
          </p>

          <p className="shrink-0 font-display text-base italic text-[#8C655B] sm:text-xl">
            03 / Learn &amp; Grow
          </p>
        </div>

        {/* Intro */}
        <div className="py-14 text-center sm:py-16 lg:py-20">
          <h2
            id="academy-title"
            className="font-display text-[clamp(42px,10vw,112px)] leading-[0.94] tracking-[-0.045em] sm:leading-[0.9]"
          >
            Your passion.
            <span className="block italic text-[#8C655B]">
              Your art.
            </span>
            Your future<span className="text-[#B79569]">.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[440px] text-sm leading-7 text-[#655D55] sm:mt-7 sm:text-base sm:leading-8">
            Beauty is an art that can be learned, practised and perfected.
            Three paths, one place to begin.
          </p>

          <a
            href="#academy-courses"
            className={`group mt-7 inline-flex min-h-12 items-center justify-center gap-3 border-b border-[#B79569] px-2 text-[10px] uppercase tracking-[0.2em] ${focusRing}`}
          >
            Explore Courses
            <ArrowDown
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>
        </div>

        {/* Course cards */}
        <ul
          id="academy-courses"
          className="flex flex-col gap-[12svh] pb-6 sm:gap-[14svh]"
        >
          {courses.map((course, i) => (
            <li
              key={course.number}
              className={`sticky ${stickyTop[i]}`}
            >
              <article
                className={`${course.card} grid min-w-0 grid-cols-1 overflow-hidden rounded-t-[44px] rounded-b-2xl border border-[#B79569]/40 p-2.5 shadow-[0_-12px_40px_-12px_rgba(23,20,18,0.35)] sm:rounded-t-[64px] sm:p-3 md:min-h-[400px] md:grid-cols-[0.85fr_1.15fr] md:rounded-t-[150px] md:p-4 lg:min-h-[440px] lg:grid-cols-[0.8fr_1.2fr] lg:rounded-t-[220px]`}
              >
                {/* Image */}
                <div className="relative h-[190px] overflow-hidden rounded-t-[36px] bg-[#C9B6A5] sm:h-[240px] sm:rounded-t-[52px] md:h-auto md:min-h-[360px] md:rounded-b-xl md:rounded-t-full">
                  <img
                    src={course.image}
                    alt={course.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Course information */}
                <div className="flex min-w-0 flex-col justify-center px-4 py-7 sm:px-7 sm:py-9 md:px-8 md:py-10 lg:px-12">
                  <div
                    className={`flex flex-wrap items-baseline gap-2 sm:gap-3 ${course.accent}`}
                  >
                    <span className="font-display text-6xl italic leading-none sm:text-7xl md:text-8xl">
                      {course.number}
                    </span>

                    <span className="text-[9px] uppercase tracking-[0.2em] sm:text-[10px] sm:tracking-[0.25em]">
                      / 03 Courses
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(28px,5vw,48px)] leading-tight">
                    {course.title}
                  </h3>

                  <p className="mt-3 max-w-[380px] text-sm leading-7 opacity-75 sm:text-base">
                    {course.description}
                  </p>

                  <a
                    href="#contact"
                    className={`mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-b-md rounded-t-[24px] border border-current px-4 text-center text-[9px] uppercase tracking-[0.15em] transition-colors duration-300 hover:bg-[#B79569] hover:text-[#171412] sm:w-fit sm:px-6 sm:text-[10px] sm:tracking-[0.18em] ${focusRing}`}
                  >
                    Ask about this course
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Admission ticket */}
        <a
          href="#contact"
          className={`group mx-auto mt-14 flex w-full max-w-[900px] flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-[#5B4430]/10 transition-transform duration-500 motion-safe:hover:-rotate-1 sm:mt-20 md:mt-24 md:flex-row ${focusRing}`}
        >
          <span className="flex-1 px-5 py-8 text-center sm:px-8 sm:py-10 md:px-10 md:text-left">
            <span className="block text-[9px] uppercase tracking-[0.24em] text-[#8C655B] sm:text-[10px] sm:tracking-[0.3em]">
              Admit one · Future artist
            </span>

            <span className="mt-3 block font-display text-[clamp(26px,5vw,40px)] italic leading-tight">
              Ready to turn your passion into a profession?
            </span>

            <span className="mt-3 block text-xs leading-6 text-[#655D55]">
              “Every expert was once a beginner.”
            </span>
          </span>

          <span className="relative flex min-h-[180px] flex-col items-center justify-center gap-4 rounded-b-2xl border-t-2 border-dashed border-[#E9DED3] bg-[#211C18] px-8 py-7 text-[#F5EFE6] sm:min-h-[200px] md:min-h-0 md:w-[240px] md:shrink-0 md:rounded-l-none md:rounded-r-2xl md:border-l-2 md:border-t-0 lg:w-[260px]">
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-3 hidden h-6 w-6 rounded-full bg-[#E9DED3] md:block"
            />

            <span
              aria-hidden="true"
              className="absolute -right-3 -top-3 hidden h-6 w-6 rounded-full bg-[#E9DED3] md:block"
            />

            <span
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 hidden h-6 w-6 rounded-full bg-[#E9DED3] md:block"
            />

            <span
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 hidden h-6 w-6 rounded-full bg-[#E9DED3] md:block"
            />

            <span className="grid h-16 w-12 place-items-center rounded-t-full border border-[#B79569] font-display text-2xl italic text-[#B79569]">
              A
            </span>

            <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] transition-colors group-hover:text-[#B79569]">
              Enquire now
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
