import Image from "next/image";
import Link from "next/link";

const business = {
  brand: "Sasta Travel & Tours",
  founder: "M. Abubakar",
  role: "CEO & Co-Founder",

  phoneDisplay: "+92-307-6459488",
  phoneHref: "tel:+923076459488",

  whatsappHref: "https://wa.me/923076459488",


  email: "info.sastatravel009@gmail.com",
  emailHref: "mailto:info.sastatravel009@gmail.com",

  address: "1002, 10th Floor Eden Heights, Jail Road, Gulberg III, Lahore",
};

const quickLinks = [
  { href: "/", label: "Flights" },
  { href: "/visa", label: "Visa Services" },
  { href: "/umrah", label: "Umrah Packages" },
  { href: "/holidays", label: "Holiday Tours" },
  { href: "/contact", label: "Contact Us" },
];

const services = [
  "Flight Booking Assistance",
  "Visa Consultation",
  "Umrah Package Planning",
  "Holiday Trip Customization",
];

const socialLinks = [
  {
    href: "https://wa.me/923076459488",
    label: "WhatsApp",
  },
  {
    href: "https://www.instagram.com/?utm_source=copilot.com",
    label: "Instagram",
  },
  {
    href: "#",
    label: "Facebook",
  },
  {
    href: "https://www.tiktok.com/?utm_source=copilot.com",
    label: "TikTok",
  },
];

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-white/10 bg-black/40 backdrop-blur">
      <div className="container-main section-space-sm">

        {/* Glow line */}
        <div className="mb-6 h-px w-full bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent" />

        <div className="surface grid gap-10 p-6 md:grid-cols-3 md:p-8">

          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3">

              <Image
                src="/sst-logo.png"
                alt="Sasta Travel & Tours"
                width={48}
                height={48}
              />

              <div>
                <p className="text-lg font-bold text-white">
                  {business.brand}
                </p>

                <p className="text-sm text-yellow-400">
                  Trusted Travel Services
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-white/70">
              Professional travel services including flights, visa guidance,
              Umrah planning, and customized holiday packages with reliable
              WhatsApp support.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={business.whatsappHref}
                target="_blank"
                className="btn-primary text-sm"
              >
                WhatsApp Us
              </a>

              <a
                href={business.phoneHref}
                className="btn-secondary text-sm"
              >
                Call Now
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href === "#" ? "_self" : "_blank"}
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 hover:border-yellow-400/40 hover:text-yellow-400"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/60">
              Quick Links
            </h4>

            <div className="mt-6 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="footer-link text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <h4 className="mt-10 text-sm font-semibold uppercase tracking-widest text-white/60">
              Services
            </h4>

            <div className="mt-6 flex flex-col gap-3">
              {services.map((service) => (
                <p key={service} className="text-sm text-white/70">
                  {service}
                </p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/60">
              Contact
            </h4>

            <div className="mt-6 space-y-4 text-sm text-white/70">

              <div>
                <p className="font-medium text-white">Founder</p>
                <p>
                  {business.founder} — {business.role}
                </p>
              </div>

              <div>
                <p className="font-medium text-white">
                  Phone / WhatsApp
                </p>

                <a
                  href={business.phoneHref}
                  className="hover:text-yellow-400"
                >
                  {business.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="font-medium text-white">Email</p>

                <a
                  href={business.emailHref}
                  className="break-all hover:text-yellow-400"
                >
                  {business.email}
                </a>
              </div>

              <div>
                <p className="font-medium text-white">Office</p>

                <p className="leading-7">
                  {business.address}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} {business.brand}. 
          </p>

          <p>
            Premium Travel Inquiry Platform
          </p>

        </div>
      </div>
    </footer>
  );
}