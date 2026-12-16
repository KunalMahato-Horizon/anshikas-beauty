
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

// Replace the Instagram URL with Anshika's actual profile.
const CONTACT = {
  phone: "+919304193443",
  displayPhone: "+91 93041 93443",
  whatsapp: "919304193443",

  instagram: "https://www.instagram.com/sangita_mahato_0746?gwpx=MW81MmhpNXEybndudg==",
  facebook: "https://l.instagram.com/?u=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BgBTXdoiQ%2F&e=AUCtqij8huRqG8sW1SVehFB7GADJwGel4FNoA2lPJcHwkDvaG0E_MnLcuPpSiNV8u-Ah5cfaFmLiXs9gsnKZHxrcPrzLw25oZvhL-v-i06V2FWVRelUjFVCNj2IUqQu9oEJ31w4CNL0HJVbdtv5dDlxR31YlrXRSx6jwuw",

  maps: "https://www.google.com/maps/search/?api=1&query=23.5686235%2C86.3688792",
};

const interests = [
  "Salon Appointment",
  "Bridal Makeup",
  "Beauty Services",
  "Academy Courses",
  "General Enquiry",
];

const details = [
  {
    icon: Phone,
    label: "Call us",
    value: CONTACT.displayPhone,
    href: `tel:${CONTACT.phone}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
    href: `https://wa.me/${CONTACT.whatsapp}`,
    external: true,
  },
  {
    icon: MapPin,
    label: "Find us",
    value: "Chandankiyari, Bokaro, Jharkhand",
    href: CONTACT.maps,
    external: true,
  },
];

const socials = [
  {
    label: "Instagram",
    href: CONTACT.instagram,
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: CONTACT.facebook,
    icon: FaFacebookF,
  },
].filter(
  (social) =>
    social.href &&
    !social.href.includes("your_username")
);

const bubble =
  "w-fit max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-6 text-[#211C18] shadow-sm";

const field =
  "w-full rounded-2xl rounded-tr-sm border border-[#B79569]/50 bg-[#FFFDF9] px-4 py-3 text-base text-[#211C18] outline-none transition-shadow placeholder:text-[#655D55]/60 focus:ring-2 focus:ring-[#8C655B]/50";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79569] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE6]";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    interest: interests[0],
    message: "",
  });

  const update = (key) => (event) =>
    setForm((previous) => ({
      ...previous,
      [key]: event.target.value,
    }));

  const handleSubmit = (event) => {
    event.preventDefault();

    const enquiry = [
      "Hello Anshika's Beauty Salon! 👋",
      "",
      `I'm ${form.name.trim()}.`,
      `I'm interested in: ${form.interest}`,
      "",
      form.message.trim() || "I'd like to know more.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(enquiry)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-[#E9DED3] text-[#211C18]"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20 lg:px-16 lg:py-28">

        {/* Section label */}
        <div className="mb-10 flex items-center justify-between gap-3 border-b border-[#211C18]/15 pb-4 sm:pb-5 lg:mb-16">
          <p className="text-[9px] uppercase tracking-[0.16em] text-[#8C655B] sm:text-[10px] sm:tracking-[0.3em]">
            Let's Connect
          </p>

          <p className="shrink-0 font-display text-base italic text-[#8C655B] sm:text-xl">
            06 / Get in Touch
          </p>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16 xl:gap-x-20">

          {/* Heading */}
          <div className="text-center lg:col-start-1 lg:row-start-1 lg:text-left">
            <h2
              id="contact-title"
              className="font-display text-[clamp(40px,9vw,88px)] leading-[0.96] tracking-[-0.045em] lg:text-[clamp(56px,6vw,88px)]"
            >
              Let's make
              <span className="block italic text-[#8C655B]">
                something beautiful.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-[460px] text-sm leading-7 text-[#655D55] sm:text-[15px] sm:leading-8 lg:mx-0">
              Whether you're planning a makeover, looking for a beauty
              experience or interested in learning new skills, we'd love to
              connect with you.
            </p>
          </div>

          {/* WhatsApp form */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-[480px] self-start overflow-hidden rounded-b-3xl rounded-t-[90px] border border-[#B79569]/40 bg-[#F5EFE6] shadow-2xl shadow-[#5B4430]/15 sm:rounded-t-[120px] lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <div className="bg-[#211C18] px-5 pb-5 pt-9 text-center text-[#F5EFE6] sm:px-6 sm:pt-10">
              <span
                aria-hidden="true"
                className="mx-auto grid h-16 w-12 place-items-center rounded-t-full border border-[#B79569] font-display text-2xl italic text-[#B79569]"
              >
                A
              </span>

              <h3 className="mt-3 font-display text-2xl">
                Anshika's
              </h3>

              <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[#B79569] sm:text-[10px] sm:tracking-[0.2em]">
                Chat with us on WhatsApp
              </p>
            </div>

            <div className="space-y-4 p-4 sm:p-6">
              <p className={bubble}>
                Hi! 👋 What can we help you with?
              </p>

              {/* Interest selection */}
              <fieldset>
                <legend className="sr-only">
                  What are you interested in?
                </legend>

                <div className="flex flex-wrap justify-end gap-2">
                  {interests.map((interest) => (
                    <label
                      key={interest}
                      className="flex min-h-11 cursor-pointer items-center rounded-2xl rounded-tr-sm border border-[#B79569]/50 px-3 py-2 text-[12px] transition-colors has-[:checked]:border-[#211C18] has-[:checked]:bg-[#211C18] has-[:checked]:text-[#F5EFE6] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#8C655B] sm:px-4 sm:text-[13px]"
                    >
                      <input
                        type="radio"
                        name="interest"
                        value={interest}
                        checked={form.interest === interest}
                        onChange={update("interest")}
                        className="sr-only"
                      />

                      {interest}
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Name */}
              <label
                htmlFor="contact-name"
                className={`${bubble} block`}
              >
                Lovely! And what's your name?
              </label>

              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Type your name"
                value={form.name}
                onChange={update("name")}
                required
                pattern=".*\S.*"
                className={field}
              />

              {/* Message */}
              <label
                htmlFor="contact-message"
                className={`${bubble} block`}
              >
                Anything else we should know? A date, a look, a question?
              </label>

              <textarea
                id="contact-message"
                rows={3}
                placeholder="Optional"
                value={form.message}
                onChange={update("message")}
                className={`${field} resize-none`}
              />

              {/* Submit */}
              <button
                type="submit"
                className={`group flex min-h-14 w-full items-center justify-center gap-3 rounded-b-2xl rounded-t-[28px] bg-[#211C18] px-4 text-[9px] uppercase tracking-[0.16em] text-[#F5EFE6] transition-colors hover:bg-[#8C655B] sm:text-[10px] sm:tracking-[0.2em] ${focusRing}`}
              >
                Send on WhatsApp

                <Send
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-[10px] leading-5 text-[#655D55] sm:text-[11px]">
                Opens WhatsApp with your message ready. Nothing is sent until
                you press Send.
              </p>
            </div>
          </form>

          {/* Contact details */}
          <div className="mx-auto w-full max-w-[480px] lg:col-start-1 lg:row-start-2 lg:mx-0">
            <ul className="space-y-3">
              {details.map(
                ({ icon: Icon, label, value, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="group flex min-h-[76px] items-center gap-3 rounded-b-xl rounded-t-[32px] border border-[#B79569]/50 p-3 transition-colors duration-300 hover:border-[#211C18] hover:bg-[#211C18] hover:text-[#F5EFE6] sm:gap-4 sm:rounded-t-[36px] sm:p-4"
                    >
                      <span className="grid h-11 w-10 shrink-0 place-items-center rounded-t-full border border-[#B79569] text-[#8C655B] group-hover:text-[#B79569] sm:h-12">
                        <Icon size={17} aria-hidden="true" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[9px] uppercase tracking-[0.16em] opacity-70 sm:text-[10px] sm:tracking-[0.2em]">
                          {label}
                        </span>

                        <span className="mt-1 block break-words text-xs sm:text-sm">
                          {value}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                    </a>
                  </li>
                )
              )}
            </ul>

            <p className="mt-6 flex items-center justify-center gap-2 text-center text-[11px] text-[#655D55] sm:text-xs lg:justify-start lg:text-left">
              <Clock size={15} aria-hidden="true" />
              Message us for timings and availability.
            </p>

            {/* Social links */}
            {socials.length > 0 && (
              <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#8C655B]">
                  Follow our journey
                </p>

                <div className="flex gap-3">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit our ${label} profile`}
                      className={`grid h-12 w-12 place-items-center rounded-full border border-[#B79569] text-[#211C18] transition-colors hover:bg-[#211C18] hover:text-[#B79569] ${focusRing}`}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Google Maps Location */}
        <div className="mt-16 border-t border-[#211C18]/15 pt-12 sm:mt-20 sm:pt-16">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#8C655B]">
                Come visit us
              </p>

              <h3 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
                Find your way to us.
              </h3>

              <p className="mt-2 text-sm text-[#655D55]">
                Chandankiyari, Bokaro, Jharkhand
              </p>
            </div>

            <a
              href={CONTACT.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#8C655B] transition-colors hover:text-[#211C18]"
            >
              Open in Google Maps
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="overflow-hidden rounded-b-3xl rounded-t-[55px] border border-[#B79569]/50 bg-[#F5EFE6] p-2 sm:rounded-t-[80px]">
            <iframe
              title="Anshika's Beauty Salon location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d914.2487469285112!2d86.3688792!3d23.5686235!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f69b056da0f5b3%3A0x1d6779d3e843c641!2sAnshika's%20beauty%20Salon%20%2C%20Makeover%20%26%20Academy!5e0!3m2!1sen!2sin!4v1797423686399!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="rounded-b-2xl rounded-t-[45px] sm:rounded-t-[70px]"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
