"use client";

import { useMemo, useState } from "react";

const BUSINESS = {
  brand: "Sasta Travel & Tours",
  founder: "M. Abubakar",
  role: "CEO & Co-Founder",
  phoneDisplay: "+92-307-6459488",
  phoneHref: "tel:+923076459488",
  whatsappNumber: "923076459488",
  whatsappHref: "https://wa.me/923076459488",
  email: "info.sastatravel009@gmail.com",
  emailHref: "mailto:info.sastatravel009@gmail.com",
  address: "1002, 10th Floor Eden Heights, Jail Road, Gulberg III, Lahore",
  hours: "Mon - Sat • 10:00 AM to 8:00 PM",
};

const SERVICES = [
  "Flights",
  "Visa Services",
  "Umrah Packages",
  "Holiday Tours",
  "General Inquiry",
];

const trustPoints = [
  "Quick WhatsApp response",
  "Professional travel guidance",
  "Transparent communication",
  "Custom travel planning",
];

function buildWhatsappLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Flights");
  const [message, setMessage] = useState("");

  const validation = useMemo(() => {
    if (!fullName.trim()) return "Please enter your full name.";
    if (!phone.trim()) return "Please enter your phone / WhatsApp number.";
    if (!service.trim()) return "Please select a service.";
    if (!message.trim()) return "Please write your message.";
    return "";
  }, [fullName, phone, service, message]);

  const whatsappMessage = useMemo(() => {
    const lines = [
      "Assalam o Alaikum, I want to contact Sasta Travel & Tours.",
      "",
      `Name: ${fullName || "(not provided)"}`,
      `Phone / WhatsApp: ${phone || "(not provided)"}`,
      `Email: ${email || "(not provided)"}`,
      `Service Needed: ${service || "(not provided)"}`,
      "",
      "Message:",
      message || "(not provided)",
    ];

    return lines.join("\n");
  }, [fullName, phone, email, service, message]);

  const whatsappLink = useMemo(
    () => buildWhatsappLink(whatsappMessage),
    [whatsappMessage]
  );

  return (
    <main className="page-shell">
      <section className="section-space">
        <div className="container-main">
          {/* Header */}
          <div className="mb-10">
            <div className="badge-soft">
              <span className="accent-dot" />
              Contact Sasta Travel & Tours
            </div>

            <h1 className="section-title mt-5 text-white">
              Start Your Journey With Trusted Travel Experts
            </h1>

            <p className="section-copy mt-4">
              Whether you need flights, visa guidance, Umrah arrangements, or custom holiday packages, our team is here to help you every step of the way.z
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            {/* Left Side */}
            <div className="space-y-6">
              {/* Quick Contact Cards */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="surface-2 rounded-[26px] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-4 block text-xl font-bold text-white transition hover:text-yellow-300"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Call us directly or message us on WhatsApp for quick travel
                    support.
                  </p>
                </div>

                <div className="surface-2 rounded-[26px] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Email
                  </p>
                  <a
                    href={BUSINESS.emailHref}
                    className="mt-4 block break-all text-lg font-bold text-white transition hover:text-yellow-300"
                  >
                    {BUSINESS.email}
                  </a>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Share your detailed inquiry by email for follow-up and
                    travel planning support.
                  </p>
                </div>

                <div className="surface-2 rounded-[26px] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Office Address
                  </p>
                  <p className="mt-4 text-lg font-bold text-white">
                    {BUSINESS.address}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Visit our office for direct consultation and premium travel
                    guidance.
                  </p>
                </div>

                <div className="surface-2 rounded-[26px] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Working Hours
                  </p>
                  <p className="mt-4 text-lg font-bold text-white">
                    {BUSINESS.hours}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    We aim to respond quickly during business hours and support
                    urgent travel inquiries.
                  </p>
                </div>
              </div>

              {/* Founder / Business Card */}
              <div className="surface rounded-[28px] p-6 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Business Information
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                      Founder
                    </p>
                    <p className="mt-2 text-xl font-bold text-white">
                      {BUSINESS.founder}
                    </p>
                    <p className="mt-1 text-sm text-yellow-300">
                      {BUSINESS.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Section */}
              <div className="surface rounded-[28px] p-6 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Why Contact Us
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {trustPoints.map((point) => (
                    <div
                      key={point}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/80"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Form */}
            <div className="space-y-6">
              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Send Inquiry
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Tell us what you need
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Fill in your details and send your inquiry on WhatsApp for
                    faster support.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="label-base">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="input-base"
                    />
                  </div>

                  <div>
                    <label className="label-base">Phone / WhatsApp</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0300xxxxxxx"
                      className="input-base"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="label-base">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email (optional)"
                      className="input-base"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="label-base">Service Needed</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="select-base"
                    >
                      {SERVICES.map((item) => (
                        <option
                          key={item}
                          value={item}
                          className="bg-[#0f0f12]"
                        >
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="label-base">Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your inquiry here..."
                      className="textarea-base"
                    />
                  </div>
                </div>

                <div className="mt-6 rounded-[22px] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                    Inquiry Preview
                  </p>

                  <div className="mt-3 space-y-2 text-sm text-white/70">
                    <p>
                      <span className="text-white">Name:</span>{" "}
                      {fullName || "—"}
                    </p>
                    <p>
                      <span className="text-white">Service:</span>{" "}
                      {service || "—"}
                    </p>
                    <p>
                      <span className="text-white">Phone:</span>{" "}
                      {phone || "—"}
                    </p>
                  </div>

                  {validation ? (
                    <p className="mt-4 text-sm text-red-300">{validation}</p>
                  ) : (
                    <p className="mt-4 text-sm text-green-300">
                      Your contact inquiry is ready to send.
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={validation ? "#" : whatsappLink}
                    target={validation ? "_self" : "_blank"}
                    rel="noreferrer"
                    onClick={(e) => {
                      if (validation) e.preventDefault();
                    }}
                    className={`btn-primary flex-1 ${validation ? "opacity-60" : ""}`}
                  >
                    Send on WhatsApp
                  </a>

                  <a
                    href={BUSINESS.phoneHref}
                    className="btn-secondary flex-1 sm:flex-none"
                  >
                    Call Now
                  </a>
                </div>
              </div>

              {/* Final CTA */}
              <div className="surface rounded-[28px] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Quick Support
                </p>

                <p className="mt-4 text-sm leading-7 text-white/68">
                  For flights, visa guidance, Umrah planning, or holiday tours,
                  the fastest way to contact us is through WhatsApp.
                </p>

                <div className="mt-5">
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    Open WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}