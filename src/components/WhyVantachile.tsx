"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { properties } from "@/lib/images";

const REASONS = [
  {
    title: "Local expertise",
    text: "In-depth knowledge of the most sought-after markets, street by street.",
  },
  {
    title: "International network",
    text: "Qualified buyers in France and abroad for targeted exposure.",
  },
  {
    title: "Tailored support",
    text: "One dedicated contact, from private viewing to signature.",
  },
  {
    title: "Confidentiality",
    text: "Transactions handled with the discretion exceptional properties deserve.",
  },
];

export default function WhyVantachile() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!imageRef.current) return;
      gsap.fromTo(
        imageRef.current,
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.4,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 75%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="why"
      ref={sectionRef}
      className="grid gap-16 px-gutter py-section md:grid-cols-2 md:items-center"
    >
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-4" data-reveal>
          <p className="text-xs uppercase tracking-wide2 text-gold">
            Why vantachile
          </p>
          <h2 className="max-w-lg font-display text-4xl md:text-5xl">
            High standards you feel at every step
          </h2>
        </div>
        <dl className="grid gap-8 sm:grid-cols-2">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              data-reveal
              className="flex flex-col gap-2 border-t border-white/10 pt-4"
            >
              <dt className="font-display text-lg text-ivory">{reason.title}</dt>
              <dd className="text-sm text-stone">{reason.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        ref={imageRef}
        className="relative h-[60vh] min-h-105 w-full overflow-hidden rounded-sm"
      >
        <Image
          src={properties.facadeModerne.src}
          alt={properties.facadeModerne.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
