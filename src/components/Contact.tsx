"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { properties } from "@/lib/images";
import { TELEGRAM_URL } from "@/lib/contact";
import Button from "./Button";

export default function Contact() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [messageUrl, setMessageUrl] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = [
      "Hello! I would like to submit a request.",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Project: ${data.get("message") || "-"}`,
    ].join("\n");
    const url = `${TELEGRAM_URL}?text=${encodeURIComponent(text)}`;
    setMessageUrl(url);
    window.location.assign(url);
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="grid gap-16 px-gutter py-section md:grid-cols-2"
    >
      <div
        className="relative order-2 h-[50vh] min-h-90 overflow-hidden rounded-sm md:order-1"
        data-reveal
      >
        <Image
          src={properties.salonLumiere.src}
          alt={properties.salonLumiere.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="order-1 flex flex-col gap-8 md:order-2">
        <div className="flex flex-col gap-4" data-reveal>
          <p className="text-xs uppercase tracking-wide2 text-gold">Contact</p>
          <h2 className="font-display text-4xl md:text-5xl">
            Let’s plan your next viewing
          </h2>
          <p className="text-stone">
            Tell us about your project and a vantachile advisor will reply within 24 hours.
          </p>
        </div>

        {messageUrl ? (
          <p
            data-reveal
            className="rounded-sm border border-gold/30 bg-surface p-6 text-ivory"
          >
            Your message is ready. Press Send in Telegram to submit it.{" "}
            <a href={messageUrl} className="text-gold underline">Open Telegram</a>
          </p>
        ) : (
          <form onSubmit={handleSubmit} data-reveal className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <input
                required
                name="name"
                placeholder="Full name"
                className="border-b border-white/20 bg-transparent py-3 text-ivory placeholder:text-stone focus:border-gold focus:outline-none"
              />
              <input
                required
                type="email"
                name="email"
                placeholder="Email"
                className="border-b border-white/20 bg-transparent py-3 text-ivory placeholder:text-stone focus:border-gold focus:outline-none"
              />
            </div>
            <input
              name="phone"
              placeholder="Phone"
              className="border-b border-white/20 bg-transparent py-3 text-ivory placeholder:text-stone focus:border-gold focus:outline-none"
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Your project"
              className="border-b border-white/20 bg-transparent py-3 text-ivory placeholder:text-stone focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="group relative mt-2 inline-flex w-fit items-center gap-3 overflow-hidden rounded-full border border-gold bg-gold px-7 py-3 text-xs font-medium uppercase tracking-wide2 text-ink"
            >
              Send my request
            </button>
          </form>
        )}

        <Button href={TELEGRAM_URL} variant="outline" className="w-fit">
          Telegram
        </Button>
      </div>
    </section>
  );
}
