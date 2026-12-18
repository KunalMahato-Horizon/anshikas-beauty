import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

import { FaInstagram, FaFacebookF } from "react-icons/fa";

const CL = "https://res.cloudinary.com/dla8tkflq";

// Development details — update social links when provided.
const CONTACT = {
  phone: "+919304193443",
  whatsapp: "919304193443",
  instagram: "",
  facebook: "",
  maps: "https://www.google.com/maps/search/?api=1&query=Anshika%27s+Beauty+Salon+Chandankiyari+Bokaro+Jharkhand",
};

const navigation = [
  { label: "Home", href: "#top" },
  { label: "Our Story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Academy", href: "#academy" },
  { label: "Gallery", href: "#gallery" },
  { label: "Kind Words", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "Instagram", href: CONTACT.instagram, icon: FaInstagram },
  { label: "Facebook", href: CONTACT.facebook, icon: FaFacebookF },
].filter((item) => item.href);

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#171412] text-[#F5EFE6]">

      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 sm:pt-20 lg:px-16 lg:pt-24">

        {/* Editorial Booking Banner */}
        <section className="grid overflow-hidden rounded-b-2xl rounded-t-[65px] border border-[#B79569]/40 bg-[#E9DED3] text-[#211C18] md:grid-cols-[1.15fr_0.85fr] md:rounded-t-[160px]">

          {/* Banner Content */}
          <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:px-16">

            <p className="flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-[#8C655B]">
              <span className="h-px w-8 bg-[#B79569]" />
              Your Beauty Journey
            </p>

            <h2 className="mt-7 font-display text-[clamp(42px,7vw,76px)] leading-[0.9] tracking-[-0.04em]">
              Every ending
              <br />
              <span className="italic text-[#8C655B]">
                is a beginning.
              </span>
            </h2>

            <p className="mt-6 max-w-[390px] text-sm leading-7 text-[#655D55]">
              Your next beautiful moment is waiting.
              Let's make it something worth remembering.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">

              <a
                href="#contact"
                className="group inline-flex min-h-14 items-center justify-center gap-5 bg-[#211C18] px-7 text-[10px] uppercase tracking-[0.18em] text-[#F5EFE6] transition-colors duration-300 hover:bg-[#8C655B]"
              >
                Book an Appointment

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-[9px] uppercase tracking-[0.17em] text-[#655D55] transition-colors hover:text-[#8C655B]"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>

            </div>

          </div>

          {/* Banner Photography */}
          <div className="relative min-h-[300px] overflow-hidden bg-[#5B4439] md:min-h-[450px]">

            <img
              src={`${CL}/image/upload/v1797607848/Bride-7_jx3k2r.jpg`}
              alt="Bridal beauty editorial portrait by Anshika"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[50%_25%] transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/70 via-transparent to-[#171412]/10" />

            <div className="absolute left-7 top-7 border border-white/50 px-4 py-2 backdrop-blur-sm sm:left-10 sm:top-10">

              <p className="text-[8px] uppercase tracking-[0.25em] text-white">
                Anshika's Beauty
              </p>

            </div>

            <div className="absolute bottom-8 left-7 right-7 text-white sm:bottom-12 sm:left-10">

              <p className="text-[9px] uppercase tracking-[0.3em] text-white/70">
                Beauty · Elegance · Confidence
              </p>

              <p className="mt-3 font-display text-4xl italic sm:text-5xl">
                Be beautifully you.
              </p>

            </div>

          </div>

        </section>

        {/* Main Footer */}
        <div className="relative mt-20 grid grid-cols-1 gap-14 border-b border-white/15 pb-16 sm:mt-24 sm:pb-20 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">

          {/* Brand Identity */}
          <div>

            <a
              href="#top"
              aria-label="Anshika's Beauty - Home"
              className="group inline-flex items-center gap-4"
            >

              <span className="relative grid h-16 w-16 place-items-center rounded-full border border-[#B79569]/70 transition-transform duration-500 group-hover:rotate-12">

                <span className="absolute inset-1 rounded-full border border-[#B79569]/25" />

                <span className="font-display text-4xl italic text-[#B79569]">
                  A.
                </span>

              </span>

              <span>
                <span className="block font-display text-3xl tracking-wide">
                  ANSHIKA'S<span className="text-[#B79569]">.</span>
                </span>

                <span className="mt-1.5 block text-[8px] uppercase tracking-[0.2em] text-white/45">
                  Beauty · Makeover · Academy
                </span>
              </span>

            </a>

            <p className="mt-8 max-w-[360px] text-sm leading-8 text-white/50">
              A place where beauty meets creativity, confidence
              finds expression and every transformation tells
              its own story.
            </p>

            <p className="mt-7 font-display text-2xl italic text-[#B79569]">
              The art of being you.
            </p>

            {/* Social Links */}
            {socials.length > 0 && (
              <div className="mt-8 flex gap-3">

                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#B79569] hover:bg-[#B79569] hover:text-[#171412]"
                  >
                    <Icon size={17} />
                  </a>
                ))}

              </div>
            )}

          </div>

          {/* Navigation */}
          <div>

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-7 bg-[#B79569]" />

              <p className="text-[9px] uppercase tracking-[0.25em] text-[#B79569]">
                Explore
              </p>
            </div>

            <nav aria-label="Footer navigation">

              <ul className="grid grid-cols-2 gap-x-5 gap-y-5 lg:grid-cols-1">

                {navigation.map((link, index) => (
                  <li key={link.href}>

                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#B79569]"
                    >

                      <span className="text-[8px] tracking-[0.15em] text-[#B79569]/60">
                        0{index + 1}
                      </span>

                      <span>{link.label}</span>

                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />

                    </a>

                  </li>
                ))}

              </ul>

            </nav>

          </div>

          {/* Contact Information */}
          <div>

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-7 bg-[#B79569]" />

              <p className="text-[9px] uppercase tracking-[0.25em] text-[#B79569]">
                Find & Connect
              </p>
            </div>

            <div className="space-y-6">

              {/* Location */}
              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4"
              >

                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-[#B79569]"
                />

                <span>
                  <span className="block text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Our Location
                  </span>

                  <span className="mt-2 block text-sm leading-6 text-white/65 transition-colors group-hover:text-[#B79569]">
                    Chandankiyari,
                    <br />
                    Bokaro, Jharkhand, India
                  </span>
                </span>

                <ArrowUpRight
                  size={14}
                  className="ml-auto mt-1 shrink-0 text-white/40 transition-colors group-hover:text-[#B79569]"
                />

              </a>

              {/* Phone */}
              <a
                href={`tel:${CONTACT.phone}`}
                className="group flex items-center gap-4"
              >

                <Phone size={18} className="shrink-0 text-[#B79569]" />

                <span>
                  <span className="block text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Call Us
                  </span>

                  <span className="mt-2 block text-sm text-white/65 transition-colors group-hover:text-[#B79569]">
                    +91 93041 93443
                  </span>
                </span>

              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >

                <MessageCircle size={18} className="shrink-0 text-[#B79569]" />

                <span>
                  <span className="block text-[9px] uppercase tracking-[0.18em] text-white/40">
                    WhatsApp
                  </span>

                  <span className="mt-2 block text-sm text-white/65 transition-colors group-hover:text-[#B79569]">
                    Start a Conversation
                  </span>
                </span>

                <ArrowUpRight
                  size={14}
                  className="ml-auto text-white/40 transition-colors group-hover:text-[#B79569]"
                />

              </a>

            </div>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-3 border-b border-[#B79569]/60 pb-2 text-[9px] uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-[#B79569]"
            >
              Send an Enquiry

              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </a>

          </div>

        </div>

        {/* Oversized Brand Signature */}
        <div className="relative overflow-hidden py-10 sm:py-14">

          <p className="select-none text-center font-display text-[clamp(65px,15.5vw,210px)] leading-[0.8] tracking-[-0.065em] text-white/[0.055]">
            ANSHIKA'S
          </p>

          <p className="mt-5 text-center text-[8px] uppercase tracking-[0.35em] text-white/35 sm:text-[9px]">
            Beauty · Makeover · Academy
          </p>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 sm:flex-row">

          <p className="text-center text-[9px] leading-5 text-white/40 sm:text-left">
            © {new Date().getFullYear()} Anshika's Beauty Salon, Makeover & Academy.
            <span className="block sm:inline"> All rights reserved.</span>
          </p>

          <a
            href="#top"
            className="group inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-[#B79569]"
          >
            Back to Top

            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#B79569]/50 text-[#B79569] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#B79569] group-hover:text-[#171412]">
              <ArrowUp size={15} />
            </span>

          </a>

        </div>

      </div>

    </footer>
  );
}