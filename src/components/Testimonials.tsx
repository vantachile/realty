"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { portraits, properties } from "@/lib/images";

const TESTIMONIALS = [
  {
    quote:
      "vantachile understood exactly what we were looking for. The sale was fully confidential, with flawless support.",
    author: "Henri D.",
    role: "Owner, Neuilly-sur-Seine",
    image: portraits.clientHenri,
  },
  {
    quote:
      "A network of qualified buyers and real market insight: we sold our villa at the right price in six weeks.",
    author: "Elena M.",
    role: "Seller, Saint-Tropez",
    image: portraits.clientElena,
  },
  {
    quote:
      "The team anticipated every step of our purchase, down to the smallest paperwork detail.",
    author: "Yanis K.",
    role: "Investor",
    image: portraits.clientYanis,
  },
  {
    quote:
      "An experience worthy of the home we were seeking: rare, precise, human.",
    author: "Amélie R.",
    role: "Buyer, Paris 16th arr.",
    image: portraits.clientAmelie,
  },
];

export default function Testimonials() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative overflow-hidden px-gutter py-section"
    >
      <div className="absolute inset-0 -z-10 opacity-25">
        <Image
          src={properties.interieurLuxe.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mb-16 flex flex-col gap-4" data-reveal>
        <p className="text-xs uppercase tracking-wide2 text-gold">Testimonials</p>
        <h2 className="mask-text max-w-3xl font-display text-4xl text-ivory md:text-6xl">
          They trusted us
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {TESTIMONIALS.map((testimonial) => (
          <figure
            key={testimonial.author}
            data-reveal
            className="flex flex-col gap-6 rounded-sm border border-white/10 bg-surface/60 p-8 backdrop-blur-sm"
          >
            <blockquote className="font-display text-xl leading-snug text-ivory">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="flex items-center gap-4">
              <div className="relative h-12 w-12 overflow-hidden rounded-full">
                <Image
                  src={testimonial.image.src}
                  alt={testimonial.image.alt}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-ivory">{testimonial.author}</p>
                <p className="text-xs text-stone">{testimonial.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
