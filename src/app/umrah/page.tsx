"use client";

import { useMemo, useState } from "react";

type RoomType = {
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

const ROOM_TYPES: RoomType[] = [
  {
    id: "quad",
    name: "Quad Sharing",
    multiplier: 1,
    description: "Best for budget-friendly group travel.",
  },
  {
    id: "triple",
    name: "Triple Sharing",
    multiplier: 1.14,
    description: "Balanced option for small groups and families.",
  },
  {
    id: "double",
    name: "Double Sharing",
    multiplier: 1.32,
    description: "More comfort and privacy for couples or close family.",
  },
  {
    id: "private",
    name: "Private Room",
    multiplier: 1.58,
    description: "Premium private stay with maximum comfort.",
  },
];

const ADDONS: AddOn[] = [
  {
    id: "visa",
    label: "Visa Assistance",
    price: 18000,
    description: "Guidance and assistance for Umrah visa process.",
  },
  {
    id: "transport",
    label: "Transport Included",
    price: 14000,
    description: "Airport, hotel, and intercity transport support.",
  },
  {
    id: "ziyarat",
    label: "Ziyarat Tour",
    price: 9000,
    description: "Guided Ziyarat plan during your stay.",
  },
  {
    id: "zamzam",
    label: "Zamzam Assistance",
    price: 4500,
    description: "Support for Zamzam arrangements where applicable.",
  },
  {
    id: "laundry",
    label: "Laundry Support",
    price: 3500,
    description: "Basic laundry handling for longer stays.",
  },
  {
    id: "meal",
    label: "Meal Plan Support",
    price: 12000,
    description: "Meal support planning for selected stay duration.",
  },
];

function formatPKR(value: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

function getDistanceMultiplier(distanceKm: number) {
  if (distanceKm <= 5) return 1.42;
  if (distanceKm <= 10) return 1.32;
  if (distanceKm <= 20) return 1.22;
  if (distanceKm <= 35) return 1.12;
  if (distanceKm <= 50) return 1.04;
  if (distanceKm <= 70) return 0.97;
  return 0.9;
}

function getDistanceLabel(distanceKm: number) {
  if (distanceKm <= 5) return "Very close to Haram";
  if (distanceKm <= 10) return "Close range stay";
  if (distanceKm <= 20) return "Comfortable walking / short transfer range";
  if (distanceKm <= 35) return "Balanced distance option";
  if (distanceKm <= 50) return "Budget-friendly moderate distance";
  if (distanceKm <= 70) return "Farther but economical";
  return "Economy long-distance option";
}

function getRecommendation({
  adults,
  nights,
  roomName,
  distanceKm,
}: {
  adults: number;
  nights: number;
  roomName: string;
  distanceKm: number;
}) {
  if (adults >= 4 && distanceKm >= 35) {
    return "Best value for groups";
  }

  if (roomName.toLowerCase().includes("private")) {
    return "Premium comfort choice";
  }

  if (nights >= 10 && distanceKm >= 20) {
    return "Balanced stay for longer duration";
  }

  return "Popular Umrah planning option";
}

export default function UmrahPage() {
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [travelMonth, setTravelMonth] = useState("");

  const [adults, setAdults] = useState("2");
  const [nights, setNights] = useState("7");
  const [distanceKm, setDistanceKm] = useState(15);
  const [selectedRoomId, setSelectedRoomId] = useState("quad");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["visa"]);

  const adultsCount = Math.max(1, Number(adults || "1"));
  const nightsCount = Math.max(1, Number(nights || "1"));

  const selectedRoom = useMemo(
    () => ROOM_TYPES.find((room) => room.id === selectedRoomId) ?? ROOM_TYPES[0],
    [selectedRoomId]
  );

  const distanceMultiplier = useMemo(
    () => getDistanceMultiplier(distanceKm),
    [distanceKm]
  );

  const addonsPerPerson = useMemo(() => {
    return ADDONS.filter((addon) => selectedAddons.includes(addon.id)).reduce(
      (sum, addon) => sum + addon.price,
      0
    );
  }, [selectedAddons]);

  const basePerPerson = useMemo(() => {
    const baseNightRate = 12500;
    const roomAdjusted = baseNightRate * selectedRoom.multiplier;
    const stayAdjusted = roomAdjusted * nightsCount;
    const distanceAdjusted = stayAdjusted * distanceMultiplier;
    return Math.round(distanceAdjusted + addonsPerPerson);
  }, [selectedRoom, nightsCount, distanceMultiplier, addonsPerPerson]);

  const totalEstimate = basePerPerson * adultsCount;

  const recommendation = useMemo(
    () =>
      getRecommendation({
        adults: adultsCount,
        nights: nightsCount,
        roomName: selectedRoom.name,
        distanceKm,
      }),
    [adultsCount, nightsCount, selectedRoom.name, distanceKm]
  );

  const validation = useMemo(() => {
    if (!fullName.trim()) return "Please enter full name.";
    if (!phone.trim()) return "Please enter phone / WhatsApp number.";
    if (!travelMonth.trim()) return "Please enter preferred travel month.";
    if (adultsCount < 1) return "Adults must be at least 1.";
    if (nightsCount < 1) return "Nights must be at least 1.";
    return "";
  }, [fullName, phone, travelMonth, adultsCount, nightsCount]);

  const whatsappMessage = useMemo(() => {
    const addonLabels = ADDONS.filter((item) =>
      selectedAddons.includes(item.id)
    ).map((item) => `- ${item.label}`);

    const lines = [
      "Assalam o Alaikum, I need an Umrah package estimate.",
      "",
      `Client Name: ${fullName || "(not provided)"}`,
      `City: ${city || "(not provided)"}`,
      `Phone / WhatsApp: ${phone || "(not provided)"}`,
      `Preferred Travel Month: ${travelMonth || "(not provided)"}`,
      "",
      `Adults: ${adultsCount}`,
      `Nights: ${nightsCount}`,
      `Room Type: ${selectedRoom.name}`,
      `Distance from Haram: ${distanceKm} km`,
      `Distance Note: ${getDistanceLabel(distanceKm)}`,
      "",
      `Per Person Estimate: ${formatPKR(basePerPerson)}`,
      `Total Estimate: ${formatPKR(totalEstimate)}`,
      "",
      "Selected Add-ons:",
      ...(addonLabels.length ? addonLabels : ["- None"]),
      "",
      `Recommendation: ${recommendation}`,
    ];

    return lines.join("\n");
  }, [
    fullName,
    city,
    phone,
    travelMonth,
    adultsCount,
    nightsCount,
    selectedRoom.name,
    distanceKm,
    basePerPerson,
    totalEstimate,
    selectedAddons,
    recommendation,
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
          {/* Intro */}
          <div className="mb-10">
            <div className="badge-soft">
              <span className="accent-dot" />
              Premium Umrah Package Builder
            </div>

            <h1 className="section-title mt-5 text-white">
              Plan Your Perfect Umrah Journey with Sasta Travel & Tours
            </h1>

            <p className="section-copy mt-4">
              Experience a smooth and comfortable Umrah planning process. Select your room type, stay duration,
               distance from Haram, and additional services to
               create a personalized Umrah package with a clear live estimate and dedicated support.
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
            {/* Left Content */}
            <div className="space-y-6">
              {/* Client Details */}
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
                      placeholder="Enter full name"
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

                  <div>
                    <label className="label-base">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lahore"
                      className="input-base"
                    />
                  </div>

                  <div>
                    <label className="label-base">Preferred Travel Month</label>
                    <input
                      type="text"
                      value={travelMonth}
                      onChange={(e) => setTravelMonth(e.target.value)}
                      placeholder="e.g. Ramadan / December / Rabi ul Awwal"
                      className="input-base"
                    />
                  </div>
                </div>
              </div>

              {/* Stay Basics */}
              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 02
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Stay details
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="label-base">Adults</label>
                    <input
                      type="number"
                      min={1}
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                      className="input-base"
                    />
                  </div>

                  <div>
                    <label className="label-base">Nights</label>
                    <input
                      type="number"
                      min={1}
                      value={nights}
                      onChange={(e) => setNights(e.target.value)}
                      className="input-base"
                    />
                  </div>
                </div>
              </div>

              {/* Room Type */}
              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 03
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Choose room type
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {ROOM_TYPES.map((room) => {
                    const active = selectedRoomId === room.id;

                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`rounded-[24px] border p-5 text-left transition ${
                          active
                            ? "border-yellow-400/30 bg-yellow-400/10"
                            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {room.name}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/65">
                              {room.description}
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

              {/* Distance Slider */}
              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 04
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Set distance from Haram
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Move the slider from <span className="text-yellow-300">0 km</span> to{" "}
                    <span className="text-yellow-300">100 km</span> to match your
                    comfort and budget preference.
                  </p>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Selected Distance
                      </p>
                      <p className="mt-2 text-3xl font-extrabold text-yellow-300">
                        {distanceKm} km
                      </p>
                    </div>

                    <div className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm font-semibold text-yellow-300">
                      {getDistanceLabel(distanceKm)}
                    </div>
                  </div>

                  <div className="mt-6">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={distanceKm}
                      onChange={(e) => setDistanceKm(Number(e.target.value))}
                      className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-yellow-400"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-white/45">
                    <span>0 km</span>
                    <span>25 km</span>
                    <span>50 km</span>
                    <span>75 km</span>
                    <span>100 km</span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-white/65">
                    Shorter distance usually increases cost, while larger distance
                    helps reduce the package estimate.
                  </p>
                </div>
              </div>

              {/* Add-ons */}
              <div className="surface rounded-[28px] p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                    Step 05
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Add optional services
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

            {/* Right Summary */}
            <div className="space-y-6 xl:sticky xl:top-24 xl:self-start">
              <div className="surface rounded-[28px] p-6 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Package Summary
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                      Room Type
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      {selectedRoom.name}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                        Adults
                      </p>
                      <p className="mt-2 text-base font-semibold text-white">
                        {adultsCount}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                        Nights
                      </p>
                      <p className="mt-2 text-base font-semibold text-white">
                        {nightsCount}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                      Distance from Haram
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      {distanceKm} km
                    </p>
                    <p className="mt-2 text-sm text-white/65">
                      {getDistanceLabel(distanceKm)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                      Recommendation
                    </p>
                    <p className="mt-2 text-base font-semibold text-yellow-300">
                      {recommendation}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-white/65">Per Person Estimate</p>
                      <p className="font-semibold text-white">
                        {formatPKR(basePerPerson)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="text-sm text-white/65">Adults</p>
                      <p className="font-semibold text-white">{adultsCount}</p>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-white">
                          Total Estimate
                        </p>
                        <p className="text-xl font-extrabold text-yellow-300">
                          {formatPKR(totalEstimate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {validation ? (
                    <div className="rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">
                      {validation}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-green-400/20 bg-green-400/10 p-4 text-sm text-green-200">
                      Your Umrah inquiry is ready to send on WhatsApp.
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
                    Send Umrah Inquiry on WhatsApp
                  </a>
                </div>
              </div>

              <div className="surface rounded-[28px] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                  Quick Notes
                </p>

                <div className="mt-4 space-y-3 text-sm leading-7 text-white/68">
                  <p>• Hotels closer to Haram offer greater convenience and may have higher rates..</p>
                  <p>• Extended stays and upgraded room types will increase the estimated package cost.</p>
                  <p>• Additional services can enhance your overall Umrah travel experience.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}