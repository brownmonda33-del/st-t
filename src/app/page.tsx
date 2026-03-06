import Link from "next/link";
import SearchCard from "./components/SearchCard";

const trustItems = [
  {
    title: "Fast WhatsApp Response",
    text: "Quick inquiry support for flights, visa, Umrah, and custom tours.",
  },
  {
    title: "Transparent Guidance",
    text: "Clear pricing structure with personalized travel assistance.",
  },
  {
    title: "Trusted Support",
    text: "Professional help for international routes, visa plans, and holiday trips.",
  },
];

const services = [
  {
    title: "Flight Booking",
    text: "Smart inquiry flow for international routes with quick WhatsApp follow-up.",
    href: "/",
    tag: "Best for Air Travel",
  },
  {
    title: "Visa Services",
    text: "Country-based pricing, processing options, and useful add-ons in one place.",
    href: "/visa",
    tag: "High Demand",
  },
  {
    title: "Umrah Packages",
    text: "Hotel, room type, nights, and facilities with real-time estimate flow.",
    href: "/umrah",
    tag: "Premium Planning",
  },
  {
    title: "Holiday Tours",
    text: "Custom holiday planning for families, couples, and groups.",
    href: "/holidays",
    tag: "Custom Trips",
  },
];

const routes = [
  "Karachi → Dubai",
  "Lahore → Jeddah",
  "Islamabad → Riyadh",
  "Karachi → Istanbul",
  "Lahore → Kuala Lumpur",
  "Islamabad → Doha",
];

const highlights = [
  {
    title: "Flights",
    text: "International inquiry flow with smooth WhatsApp conversion.",
  },
  {
    title: "Visa",
    text: "Country selection, processing type, and add-on support.",
  },
  {
    title: "Umrah",
    text: "Package-style estimator with hotel and room planning.",
  },
  {
    title: "Holidays",
    text: "Custom travel experiences built around your budget and comfort.",
  },
];

const whyChooseUs = [
  "Quick WhatsApp support",
  "Modern inquiry experience",
  "Personalized travel assistance",
  "Transparent communication",
  "Smart package planning",
  "Multi-service travel platform",
];

export default function HomePage() {
  return (
    <main className="page-shell">
      {/* Hero */}
      <section className="section-space pb-12">
        <div className="container-main">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="badge-soft">
                <span className="accent-dot" />
                Flights • Visa • Umrah • Holidays
              </div>

              <h1 className="hero-title mt-6 text-white">
                Travel smarter with{" "}
                <span className="accent-text">Sasta Travel & Tours</span>
              </h1>

              <p className="section-copy mt-6">
                Premium travel inquiry platform for flights, visa assistance,
                Umrah packages, and holiday planning — designed for quick
                response, clear communication, and modern booking experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/923076459488"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Get Quote on WhatsApp
                </a>

                <Link href="/contact" className="btn-secondary">
                  Contact Us
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {trustItems.map((item) => (
                  <div
                    key={item.title}
                    className="surface-2 card-hover rounded-3xl p-4"
                  >
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/65">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface rounded-[28px] p-4 md:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
                    Flight Inquiry
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Book your next route with confidence
                  </h2>
                </div>

                <div className="hidden rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-2 text-xs font-semibold text-yellow-300 md:block">
                  Fast Response
                </div>
              </div>

              <SearchCard />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="section-space-sm pt-0">
        <div className="container-main">
          <div className="surface rounded-[28px] p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Popular Routes
                </p>
                <h2 className="section-title mt-3 text-white">
                  Frequently requested international destinations
                </h2>
              </div>

              <p className="max-w-xl text-sm leading-7 text-white/65">
                Explore high-demand routes for Gulf, Europe, Turkey, Saudi, and
                Asia — ideal for quick travel inquiries through WhatsApp.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {routes.map((route) => (
                <div
                  key={route}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/80 transition hover:border-yellow-400/25 hover:text-yellow-300"
                >
                  {route}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-space-sm">
        <div className="container-main">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
              Core Services
            </p>
            <h2 className="section-title mt-3 text-white">
              One platform for your full travel journey
            </h2>
            <p className="section-copy mt-4">
              From flight inquiry to visa planning and Umrah estimation, every
              module is designed to support a premium customer experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="surface-2 card-hover rounded-[26px] p-6"
              >
                <div className="inline-flex rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-2 text-xs font-semibold text-yellow-300">
                  {service.tag}
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/68">
                  {service.text}
                </p>

                <div className="mt-6 text-sm font-semibold text-yellow-400">
                  Explore Service →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-space-sm">
        <div className="container-main">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="surface rounded-[28px] p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                Why This Platform
              </p>
              <h2 className="section-title mt-3 text-white">
                Built for speed, trust, and premium customer experience
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68">
                This project is not just a simple travel website. It is a
                modern inquiry-driven platform that helps convert visitors into
                WhatsApp leads for flights, visa services, Umrah, and holidays.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {whyChooseUs.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/80"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="surface-2 card-hover rounded-[26px] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-yellow-400/20 bg-yellow-400/10 text-sm font-bold text-yellow-300">
                    {item.title.charAt(0)}
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/68">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-space pt-4">
        <div className="container-main">
          <div className="surface rounded-[32px] p-8 text-center md:p-12">
            <div className="badge-soft">
              <span className="accent-dot" />
              Premium Travel Inquiry Platform
            </div>

            <h2 className="section-title mt-5 text-white">
              Ready to plan your next journey?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70">
              Send your flight details, ask for visa guidance, plan your Umrah,
              or request a customized holiday package with trusted WhatsApp
              support.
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

              <Link href="/contact" className="btn-secondary">
                Visit Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}