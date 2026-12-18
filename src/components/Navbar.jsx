"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Academy", href: "#academy" },
  { label: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const [hovered, setHovered] = useState(null);
  const [arch, setArch] = useState(null);
  const [hidden, setHidden] = useState(false);

  const lastY = useRef(0);
  const listRef = useRef(null);
  const linkRefs = useRef({});
  const progressRef = useRef(null);
  const menuButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);
  const target = hovered ?? active;

  // Track active section, scroll direction and page progress
  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);

      // Hide on scroll down, reveal on scroll up
      if (y < 80) {
        setHidden(false);
        lastY.current = y;
      } else if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current);
        lastY.current = y;
      }

      // Scroll progress
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      if (progressRef.current) {
        const progress =
          max > 0 ? Math.min(y / max, 1) : 0;

        progressRef.current.style.transform =
          `scaleX(${progress})`;
      }

      // Active section
      let current = "#top";

      for (const { href } of [
        ...navLinks,
        { href: "#contact" },
      ]) {
        const section = document.querySelector(href);

        if (
          section &&
          section.getBoundingClientRect().top <=
            window.innerHeight * 0.35
        ) {
          current = href;
        }
      }

      setActive(current);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Position the desktop arch behind the active or hovered link
  useEffect(() => {
    const measure = () => {
      const element = linkRefs.current[target];

      setArch(
        element
          ? {
              left: element.offsetLeft,
              width: element.offsetWidth,
            }
          : null
      );
    };

    measure();

    const observer = new ResizeObserver(measure);

    if (listRef.current) {
      observer.observe(listRef.current);
    }

    return () => observer.disconnect();
  }, [target]);

  // Mobile menu behaviour
  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const onBreakpointChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    firstMobileLinkRef.current?.focus();

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [menuOpen]);

  // Return focus to the menu button after closing
  const handleCloseMenu = () => {
    closeMenu();
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <style>{`
        html {
          scroll-padding-top: 76px;
        }

        @media (prefers-reduced-motion: no-preference) {
          html {
            scroll-behavior: smooth;
          }
        }
      `}</style>

      <header
        className={`sticky top-0 z-50 border-b border-white/10 bg-[#171412]/95 backdrop-blur-xl focus-within:translate-y-0 motion-safe:transition-transform motion-safe:duration-300 ${
          hidden && !menuOpen
            ? "-translate-y-full"
            : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-16"
        >
          {/* Brand */}
          <a
            href="#top"
            onClick={closeMenu}
            aria-label="Anshika's Beauty Salon, back to top"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <Logo className="h-[50px] w-auto shrink-0 text-gold transition-transform duration-500 motion-safe:group-hover:-translate-y-0.5" />

            <span className="flex min-w-0 flex-col">
              <span className="font-display text-[clamp(22px,5.5vw,28px)] italic leading-none text-ivory">
                Anshika's
              </span>
              <span className="mt-1.5 whitespace-nowrap text-[6px] uppercase tracking-[0.17em] text-ivory/50 sm:text-[7px] sm:tracking-[0.23em]">
                Beauty · Makeover · Academy
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div
            ref={listRef}
            onMouseLeave={() => setHovered(null)}
            className="relative hidden self-end lg:flex"
          >
            {arch && (
              <span
                aria-hidden="true"
                style={{
                  left: arch.left,
                  width: arch.width,
                }}
                className="pointer-events-none absolute bottom-0 h-[58px] rounded-t-full border border-b-2 border-gold/50 border-b-gold bg-gradient-to-t from-gold/20 to-transparent motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.3,1.25,.5,1)]"
              />
            )}

            {navLinks.map((link) => (
              <a
                key={link.href}
                ref={(element) => {
                  linkRefs.current[link.href] = element;
                }}
                href={link.href}
                aria-current={
                  active === link.href ? "location" : undefined
                }
                onMouseEnter={() => setHovered(link.href)}
                onFocus={() => setHovered(link.href)}
                onBlur={() => setHovered(null)}
                className={`relative flex h-[58px] items-end px-3 pb-4 text-[9px] uppercase tracking-[0.12em] transition-colors duration-300 xl:px-5 xl:text-[10px] xl:tracking-[0.17em] ${
                  target === link.href
                    ? "text-gold"
                    : "text-ivory/65"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-b-md rounded-t-full bg-gold px-4 pb-3 pt-4 text-[9px] uppercase tracking-[0.14em] text-[#171412] transition-colors duration-300 hover:bg-[#C9A97E] lg:inline-flex xl:px-7 xl:tracking-[0.18em]"
          >
            <span>
              Book
              <span className="hidden xl:inline">
                {" "}Appointment
              </span>
            </span>

            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-b-md rounded-t-full border border-gold/50 text-ivory transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#171412] lg:hidden"
          >
            {menuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
        </nav>

        {/* Scroll Progress */}
        <span
          ref={progressRef}
          aria-hidden="true"
          style={{ transform: "scaleX(0)" }}
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-gold"
        />
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto overscroll-contain bg-[#171412] px-5 sm:px-6 motion-safe:transition-[clip-path,visibility] motion-safe:duration-500 lg:hidden ${
          menuOpen
            ? "visible [clip-path:circle(150%_at_90%_0%)]"
            : "invisible [clip-path:circle(0%_at_90%_0%)]"
        }`}
      >
        <div className="mx-auto flex min-h-full max-w-[520px] flex-col py-6 sm:py-8">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-2"
          >
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                ref={
                  index === 0
                    ? firstMobileLinkRef
                    : null
                }
                href={link.href}
                onClick={handleCloseMenu}
                aria-current={
                  active === link.href ? "location" : undefined
                }
                tabIndex={menuOpen ? 0 : -1}
                style={{
                  transitionDelay: menuOpen
                    ? `${120 + index * 60}ms`
                    : "0ms",
                }}
                className={`flex min-h-[58px] items-center gap-4 rounded-l-full border px-5 motion-safe:transition-all motion-safe:duration-500 sm:px-6 ${
                  menuOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0"
                } ${
                  active === link.href
                    ? "border-gold/50 bg-gold/10 text-gold"
                    : "border-transparent text-ivory"
                }`}
              >
                <span className="text-[10px] tracking-[0.2em] text-gold/70">
                  0{index + 1}
                </span>

                <span className="font-display text-[clamp(26px,7vw,32px)] italic">
                  {link.label}
                </span>

                <ArrowUpRight
                  size={18}
                  className="ml-auto shrink-0 text-gold"
                />
              </a>
            ))}
          </nav>

          {/* Mobile CTA and Location */}
          <div className="mt-auto pt-8">
            <a
              href="#contact"
              onClick={handleCloseMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="flex min-h-14 items-center justify-center gap-3 rounded-b-md rounded-t-[28px] bg-gold px-5 text-center text-[10px] uppercase tracking-[0.2em] text-[#171412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-[#171412]"
            >
              Book Appointment
              <ArrowUpRight size={14} />
            </a>

            <p className="mt-5 text-center text-[9px] uppercase tracking-[0.2em] text-ivory/35">
              Chandankiyari · Bokaro · Jharkhand
            </p>
          </div>
        </div>
      </div>
    </>
  );
}