"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { TELEGRAM_URL } from "@/lib/contact";
import Button from "./Button";

const FOOTER_LINKS = {
  Explore: [
    { href: "#properties", label: "Featured properties" },
    { href: "#gallery", label: "Gallery" },
    { href: "#why", label: "Why vantachile" },
  ],
  Agency: [
    { href: "#agency", label: "Our team" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ],
};



export default function Footer() {
  const footerRef = useScrollReveal<HTMLElement>();

  return (
    <footer
      ref={footerRef}
      className="border-t border-white/10 px-gutter pb-10 pt-section"
    >
      <div className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-6" data-reveal>
          <span className="font-display text-3xl">
            vantachile
          </span>
          <p className="max-w-xs text-stone">
            Luxury real estate, designed as an experience from the first viewing to the handover of keys.
          </p>
        </div>

        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title} data-reveal className="flex flex-col gap-4">
            <h3 className="text-xs uppercase tracking-wide2 text-gold">{title}</h3>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-hover-btn text-sm normal-case tracking-normal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        data-reveal
        className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between"
      >
        <p className="text-xs text-stone">
          © {new Date().getFullYear()} vantachile. All rights reserved.
        </p>
        <Button href={TELEGRAM_URL}>Telegram</Button>
      </div>
    </footer>
  );
}
