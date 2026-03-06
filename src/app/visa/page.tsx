"use client";

import { useMemo, useState } from "react";

type Region = "All" | "Gulf" | "Europe" | "Asia" | "Other";

type Country = {
  id: string;
  name: string;
  region: Region;
  fee: number;
  flag: string;
  popular?: boolean;
};

type VisaType = {
  id: string;
  name: string;
  multiplier: number;
  description: string;
};

type ProcessingType = {
  id: string;
  name: string;
  multiplier: number;
  description: string;
};

type AddOn = {
  id: string;
  label: string;
  price: number;
  description: string;
};

const WHATSAPP_NUMBER = "923076459488";

const COUNTRIES: Country[] = [
  { id: "uae", name: "UAE", region: "Gulf", fee: 18000, flag: "🇦🇪", popular: true },
  { id: "saudi", name: "Saudi Arabia", region: "Gulf", fee: 22000, flag: "🇸🇦", popular: true },
  { id: "qatar", name: "Qatar", region: "Gulf", fee: 20000, flag: "🇶🇦" },
  { id: "oman", name: "Oman", region: "Gulf", fee: 17000, flag: "🇴🇲" },
  { id: "bahrain", name: "Bahrain", region: "Gulf", fee: 16500, flag: "🇧🇭" },
  { id: "kuwait", name: "Kuwait", region: "Gulf", fee: 17500, flag: "🇰🇼" },

  { id: "turkey", name: "Turkey", region: "Europe", fee: 32000, flag: "🇹🇷", popular: true },
  { id: "uk", name: "United Kingdom", region: "Europe", fee: 65000, flag: "🇬🇧" },
  { id: "schengen", name: "Schengen", region: "Europe", fee: 78000, flag: "🇪🇺", popular: true },
  { id: "italy", name: "Italy", region: "Europe", fee: 72000, flag: "🇮🇹" },
  { id: "germany", name: "Germany", region: "Europe", fee: 74000, flag: "🇩🇪" },
  { id: "france", name: "France", region: "Europe", fee: 75000, flag: "🇫🇷" },

  { id: "malaysia", name: "Malaysia", region: "Asia", fee: 21000, flag: "🇲🇾", popular: true },
  { id: "thailand", name: "Thailand", region: "Asia", fee: 19500, flag: "🇹🇭" },
  { id: "china", name: "China", region: "Asia", fee: 28500, flag: "🇨🇳" },
  { id: "japan", name: "Japan", region: "Asia", fee: 52000, flag: "🇯🇵" },
  { id: "singapore", name: "Singapore", region: "Asia", fee: 24000, flag: "🇸🇬" },
  { id: "azerbaijan", name: "Azerbaijan", region: "Asia", fee: 18500, flag: "🇦🇿" },

  { id: "usa", name: "United States", region: "Other", fee: 95000, flag: "🇺🇸", popular: true },
  { id: "canada", name: "Canada", region: "Other", fee: 88000, flag: "🇨🇦" },
  { id: "australia", name: "Australia", region: "Other", fee: 90000, flag: "🇦🇺" },
];

const VISA_TYPES: VisaType[] = [
  {
    id: "visit",
    name: "Visit Visa",
    multiplier: 1,
    description: "Best for tourism, family visits, and short-term travel.",
  },
  {
    id: "business",
    name: "Business Visa",
    multiplier: 1.18,
    description: "Suitable for meetings, events, and commercial travel.",
  },
  {
    id: "student",
    name: "Student Visa",
    multiplier: 1.28,
    description: "For study-related applications and admission support cases.",
  },
];

const PROCESSING_TYPES: ProcessingType[] = [
  {
    id: "standard",
    name: "Standard",
    multiplier: 1,
    description: "Balanced option for most applicants.",
  },
  {
    id: "priority",
    name: "Priority",
    multiplier: 1.22,
    description: "Faster handling for urgent travel plans.",
  },
  {
    id: "express",
    name: "Express",
    multiplier: 1.4,
    description: "Premium urgent support where available.",
  },
];

const ADDONS: AddOn[] = [
  {
    id: "appointment",
    label: "Appointment Booking",
    price: 4500,
    description: "Support for scheduling embassy or visa center appointments.",
  },
  {
    id: "documents",
    label: "Document Review",
    price: 5500,
    description: "Detailed check for your visa file before submission.",
  },
  {
    id: "cover-letter",
    label: "Cover Letter / Application Drafting",
    price: 4000,
    description: "Professionally drafted application support documents.",
  },
  {
    id: "travel-insurance",
    label: "Travel Insurance Assistance",
    price: 3500,
    description: "Basic assistance for required travel insurance planning.",
  },
  {
    id: "bank-statement",
    label: "Financial File Guidance",
    price: 6000,
    description: "Support on bank statement and financial documentation.",
  },
];

function formatPKR(value: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

function getChecklist(visaTypeId: string) {
  const base = [
    "Valid passport",
    "Passport-size photographs",
    "CNIC copy",
    "Basic travel details",
  ];

  if (visaTypeId === "business") {
    return [...base, "Company documents", "Invitation letter", "Business profile"];
  }

  if (visaTypeId === "student") {
    return [...base, "Admission letter", "Academic documents", "Financial proof"];
  }

  return [...base, "Hotel booking / stay details", "Travel history if available"];
}

const regionTabs: Region[] = ["All", "Gulf", "Europe", "Asia", "Other"];

export default function VisaPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const [selectedRegion, setSelectedRegion] = useState<Region>("All");
  const [search, setSearch] = useState("");

  const [selectedCountryId, setSelectedCountryId] = useState("uae");
  const [selectedVisaTypeId, setSelectedVisaTypeId] = useState("visit");
  const [selectedProcessingId, setSelectedProcessingId] = useState("standard");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const selectedCountry = useMemo(
    () => COUNTRIES.find((country) => country.id === selectedCountryId) ?? COUNTRIES[0],
    [selectedCountryId]
  );

  const selectedVisaType = useMemo(
    () => VISA_TYPES.find((item) => item.id === selectedVisaTypeId) ?? VISA_TYPES[0],
    [selectedVisaTypeId]
  );

  const selectedProcessing = useMemo(
    () =>
      PROCESSING_TYPES.find((item) => item.id === selectedProcessingId) ??
      PROCESSING_TYPES[0],
    [selectedProcessingId]
  );

  const visibleCountries = useMemo(() => {
    return COUNTRIES.filter((country) => {
      const matchRegion =
        selectedRegion === "All" ? true : country.region === selectedRegion;
      const matchSearch = country.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchRegion && matchSearch;
    });
  }, [selectedRegion, search]);

  const addonsTotal = useMemo(() => {
    return ADDONS.filter((addon) => selectedAddons.includes(addon.id)).reduce(
      (sum, addon) => sum + addon.price,
      0
    );
  }, [selectedAddons]);

  const baseEstimate = useMemo(() => {
    return Math.round(
      selectedCountry.fee *
        selectedVisaType.multiplier *
        selectedProcessing.multiplier
    );
  }, [selectedCountry, selectedVisaType, selectedProcessing]);

  const totalEstimate = baseEstimate + addonsTotal;

  const checklist = useMemo(
    () => getChecklist(selectedVisaTypeId),
    [selectedVisaTypeId]
  );

  const validation = useMemo(() => {
    if (!fullName.trim()) return "Please enter client full name.";
    if (!phone.trim()) return "Please enter phone / WhatsApp number.";
    if (!selectedCountryId) return "Please select a destination country.";
    return "";
  }, [fullName, phone, selectedCountryId]);

  const whatsappMessage = useMemo(() => {
    const selectedAddonLabels = ADDONS.filter((item) =>
      selectedAddons.includes(item.id)
    ).map((item) => `- ${item.label}`);

    const lines = [
      "Assalam o Alaikum, I need visa assistance.",
      "",
      `Client Name: ${fullName || "(not provided)"}`,
      `Phone / WhatsApp: ${phone || "(not provided)"}`,
      `City: ${city || "(not provided)"}`,
      "",
      `Destination: ${selectedCountry.flag} ${selectedCountry.name}`,
      `Region: ${selectedCountry.region}`,
      `Visa Type: ${selectedVisaType.name}`,
      `Processing: ${selectedProcessing.name}`,
      "",
      `Base Estimate: ${formatPKR(baseEstimate)}`,
      `Add-ons Total: ${formatPKR(addonsTotal)}`,
      `Estimated Total: ${formatPKR(totalEstimate)}`,
      "",
      "Selected Add-ons:",
      ...(selectedAddonLabels.length ? selectedAddonLabels : ["- None"]),
      "",
      "Required Documents:",
      ...checklist.map((item) => `- ${item}`),
    ];

    return lines.join("\n");
  }, [
    fullName,
    phone,
    city,
    selectedCountry,
    selectedVisaType,
    selectedProcessing,
    baseEstimate,
    addonsTotal,
    totalEstimate,
    selectedAddons,
    checklist,
  ]);

  const whatsappLink = useMemo(() => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
  }, [whatsappMessage]);

  function toggleAddon(addonId: string) {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((item) => item !== addonId)
        : [...prev, addonId]
    );
  }

  return (
    <main className="page-shell">
      <section className="section-space">
        <div className="container-main">
          <div className="mb-10">
            <div className="badge-soft">
              <span className="accent-dot" />
              Premium Visa Assistance
            </div>

            <h1 className="section-title mt-5 text-white">
              Smart Visa Planning Made Simple
            </h1>

            <p className="section-copy mt-4">
             Select your destination, visa type, processing speed,
            and additional support services to receive a clear estimate before submitting your inquiry via WhatsApp.
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 01
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Client details
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="label-base">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter client full name"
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
                    <label className="label-base">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lahore"
                      className="input-base"
                    />
                  </div>
                </div>
              </div>

              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 02
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Select visa type
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {VISA_TYPES.map((item) => {
                    const active = selectedVisaTypeId === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedVisaTypeId(item.id)}
                        className={`rounded-[24px] border p-5 text-left transition ${
                          active
                            ? "border-yellow-400/30 bg-yellow-400/10"
                            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {item.name}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/65">
                              {item.description}
                            </p>
                          </div>

                          {active && (
                            <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-2.5 py-1 text-[11px] font-semibold text-yellow-300">
                              Selected
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 03
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Choose processing speed
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {PROCESSING_TYPES.map((item) => {
                    const active = selectedProcessingId === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedProcessingId(item.id)}
                        className={`rounded-[24px] border p-5 text-left transition ${
                          active
                            ? "border-yellow-400/30 bg-yellow-400/10"
                            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
                        }`}
                      >
                        <h3 className="text-lg font-bold text-white">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-white/65">
                          {item.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 04
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Select destination country
                  </h2>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {regionTabs.map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSelectedRegion(tab)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                          selectedRegion === tab
                            ? "border border-yellow-400/20 bg-yellow-400/10 text-yellow-300"
                            : "border border-white/10 bg-white/5 text-white/75 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="label-base">Search Country</label>
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search destination country"
                      className="input-base"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {visibleCountries.length > 0 ? (
                      visibleCountries.map((country) => {
                        const active = selectedCountryId === country.id;

                        return (
                          <button
                            key={country.id}
                            type="button"
                            onClick={() => setSelectedCountryId(country.id)}
                            className={`rounded-[24px] border p-5 text-left transition ${
                              active
                                ? "border-yellow-400/30 bg-yellow-400/10"
                                : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-2xl">{country.flag}</span>
                                  <h3 className="text-lg font-bold text-white">
                                    {country.name}
                                  </h3>
                                </div>

                                <p className="mt-2 text-sm text-white/60">
                                  {country.region}
                                </p>
                              </div>

                              {country.popular && (
                                <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-2.5 py-1 text-[11px] font-semibold text-yellow-300">
                                  Popular
                                </span>
                              )}
                            </div>

                            <p className="mt-4 text-sm font-semibold text-white/80">
                              Base from {formatPKR(country.fee)}
                            </p>
                          </button>
                        );
                      })
                    ) : (
                      <div className="rounded-[24px] border border-dashed border-white/15 bg-white/[0.03] p-6 md:col-span-2 xl:col-span-3">
                        <p className="text-sm text-white/65">
                          No country found. Try another search term or change the region.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 05
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Add optional support services
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);

                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`rounded-[24px] border p-5 text-left transition ${
                          active
                            ? "border-yellow-400/30 bg-yellow-400/10"
                            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-base font-bold text-white">
                              {addon.label}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/65">
                              {addon.description}
                            </p>
                          </div>

                          <div className="text-sm font-semibold text-yellow-300">
                            {formatPKR(addon.price)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-6 xl:sticky xl:top-24 xl:self-start">
              <div className="surface rounded-[28px] p-6 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Review Summary
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                      Destination
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      {selectedCountry.flag} {selectedCountry.name}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                        Visa Type
                      </p>
                      <p className="mt-2 text-base font-semibold text-white">
                        {selectedVisaType.name}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                        Processing
                      </p>
                      <p className="mt-2 text-base font-semibold text-white">
                        {selectedProcessing.name}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-white/65">Base Estimate</p>
                      <p className="font-semibold text-white">
                        {formatPKR(baseEstimate)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="text-sm text-white/65">Add-ons</p>
                      <p className="font-semibold text-white">
                        {formatPKR(addonsTotal)}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-white">
                          Estimated Total
                        </p>
                        <p className="text-xl font-extrabold text-yellow-300">
                          {formatPKR(totalEstimate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                      Required Documents
                    </p>

                    <ul className="mt-3 space-y-2 text-sm text-white/70">
                      {checklist.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>

                  {validation ? (
                    <div className="rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">
                      {validation}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-green-400/20 bg-green-400/10 p-4 text-sm text-green-200">
                      Your visa inquiry is ready to send on WhatsApp.
                    </div>
                  )}

                  <a
                    href={validation ? "#" : whatsappLink}
                    target={validation ? "_self" : "_blank"}
                    rel="noreferrer"
                    onClick={(e) => {
                      if (validation) e.preventDefault();
                    }}
                    className={`btn-primary w-full ${validation ? "opacity-60" : ""}`}
                  >
                    Send Visa Inquiry on WhatsApp
                  </a>
                </div>
              </div>

              <div className="surface rounded-[28px] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Quick Notes
                </p>

                <div className="mt-4 space-y-3 text-sm leading-7 text-white/68">
                  <p>• Final charges may vary by embassy rules and document complexity.</p>
                  <p>• Priority and express support depend on destination availability.</p>
                  <p>• This estimate helps clients understand cost before manual follow-up.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}