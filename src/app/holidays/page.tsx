"use client";

import { useEffect, useMemo, useState } from "react";

type Destination = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  duration: string;
  image: string;
  photographer: string;
  photographerLink: string;
  unsplashLink: string;
};

const offerBadges = [
  "Romantic Escapes",
  "Couple Specials",
  "Luxury Holidays",
  "Best Photo Spots",
];

const whyChooseUs = [
  {
    title: "Curated Romantic Destinations",
    text: "Every country is presented with a dreamy visual direction and premium holiday feel.",
  },
  {
    title: "Offer-Based Planning",
    text: "Perfect for Eid offers, honeymoon specials, seasonal escapes, and couple-friendly packages.",
  },
  {
    title: "Fast WhatsApp Conversion",
    text: "Users can move from inspiration to inquiry in seconds with a direct WhatsApp flow.",
  },
];

export default function HolidaysPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState("All");

  useEffect(() => {
    let active = true;

    async function loadImages() {
      try {
        const res = await fetch("/api/holiday-images", { cache: "no-store" });
        const data = await res.json();

        if (active && data?.destinations) {
          setDestinations(data.destinations);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadImages();

    return () => {
      active = false;
    };
  }, []);

  const countryTabs = useMemo(() => {
    const names = destinations.map((item) => item.name);
    return ["All", ...names];
  }, [destinations]);

  const filteredDestinations = useMemo(() => {
    if (selectedCountry === "All") return destinations;
    return destinations.filter((item) => item.name === selectedCountry);
  }, [destinations, selectedCountry]);

  return (
    <main className="page-shell">
      {/* Hero */}
      <section className="section-space pb-10">
        <div className="container-main">
          <div className="surface overflow-hidden rounded-[34px]">
            <div className="grid gap-0 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="relative min-h-[520px] p-8 md:p-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(250,204,21,0.12),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]" />

                <div className="relative z-10 max-w-2xl">
                  <div className="badge-soft">
                    <span className="accent-dot" />
                    International Holiday Offers
                  </div>

                  <h1 className="hero-title mt-6 text-white">
                    Romantic journeys, unforgettable views, and premium holiday experiences
                  </h1>

                  <p className="section-copy mt-6">
                    A dreamy holiday page built for luxury offers, couple escapes,
                    iconic destinations, and visual inspiration that feels fresh and premium.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {offerBadges.map((badge) => (
                      <div
                        key={badge}
                        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75"
                      >
                        {badge}
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-wrap gap-3">
                    <a
                      href="https://wa.me/923076459488"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      Get Holiday Quote
                    </a>

                    <a
                      href="/contact"
                      className="btn-secondary"
                    >
                      Contact Us
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[520px]">
                {destinations[0]?.image ? (
                  <img
                    src={destinations[0].image}
                    alt={destinations[0].name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-white/5 text-white/40">
                    Loading destination image...
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

                {destinations[0] && (
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="inline-flex rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-2 text-xs font-semibold text-yellow-300">
                      Featured Destination
                    </div>

                    <h2 className="mt-4 text-3xl font-extrabold text-white">
                      {destinations[0].name}
                    </h2>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/75">
                      {destinations[0].tagline}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="section-space-sm pt-0">
        <div className="container-main">
          <div className="flex flex-wrap gap-3">
            {countryTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedCountry(tab)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedCountry === tab
                    ? "border border-yellow-400/20 bg-yellow-400/10 text-yellow-300"
                    : "border border-white/10 bg-white/5 text-white/75 hover:border-white/20 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Grid */}
      <section className="section-space-sm pt-2">
        <div className="container-main">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
              Curated Destinations
            </p>
            <h2 className="section-title mt-3 text-white">
              Romantic holiday offers across iconic countries
            </h2>
            <p className="section-copy mt-4">
              This section is built to showcase different countries, their most-loved visual identity,
              and premium offer-style presentation for users who want inspiration before inquiry.
            </p>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="surface-2 h-[430px] animate-pulse rounded-[28px]"
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredDestinations.map((item) => (
                <article
                  key={item.id}
                  className="surface-2 card-hover overflow-hidden rounded-[28px]"
                >
                  <div className="relative h-[280px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />

                    <div className="absolute left-5 top-5 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-2 text-xs font-semibold text-yellow-300">
                      {item.price}
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                        {item.duration}
                      </p>
                      <h3 className="mt-2 text-3xl font-extrabold text-white">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-7 text-white/68">
                      {item.tagline}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={`https://wa.me/923076459488?text=${encodeURIComponent(
                          `Assalam o Alaikum, I want a holiday offer for ${item.name}. Please share details.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                      >
                        Get Offer
                      </a>

                      <a
                        href="/contact"
                        className="btn-secondary"
                      >
                        Customize Trip
                      </a>
                    </div>

                    <p className="mt-5 text-xs leading-6 text-white/45">
                      Photo by{" "}
                      <a
                        href={item.photographerLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-yellow-300 hover:underline"
                      >
                        {item.photographer}
                      </a>{" "}
                      on{" "}
                      <a
                        href={item.unsplashLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-yellow-300 hover:underline"
                      >
                        Unsplash
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose */}
      <section className="section-space-sm">
        <div className="container-main">
          <div className="grid gap-6 md:grid-cols-3">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="surface rounded-[28px] p-6">
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/68">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-space pt-4">
        <div className="container-main">
          <div className="surface rounded-[34px] p-8 text-center md:p-12">
            <div className="badge-soft">
              <span className="accent-dot" />
              Couple Offers • Luxury Escapes • Seasonal Specials
            </div>

            <h2 className="section-title mt-5 text-white">
              Turn inspiration into a real holiday plan
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70">
              Use this page to showcase offers, different countries, dreamy travel visuals,
              and premium inquiry flow — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://wa.me/923076459488"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Start on WhatsApp
              </a>

              <a href="/contact" className="btn-secondary">
                Contact for Custom Package
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}