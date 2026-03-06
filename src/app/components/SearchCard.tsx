"use client";

import { useMemo, useState } from "react";

type TripType = "one-way" | "round-trip";

const WHATSAPP_NUMBER = "923076459488";

const cabinOptions = [
  "Economy",
  "Premium Economy",
  "Business",
  "First Class",
];

const popularRoutes = [
  { from: "Lahore", to: "Dubai" },
  { from: "Karachi", to: "Jeddah" },
  { from: "Islamabad", to: "Istanbul" },
  { from: "Lahore", to: "Kuala Lumpur" },
];

export default function SearchCard() {
  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [cabinClass, setCabinClass] = useState("Economy");

  const isRoundTrip = tripType === "round-trip";
  const passengerCount = Number(passengers || "1");

  const validation = useMemo(() => {
    if (!from.trim()) return "Please enter departure city.";
    if (!to.trim()) return "Please enter destination city.";
    if (!departureDate) return "Please select departure date.";
    if (isRoundTrip && !returnDate) return "Please select return date.";
    if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
      return "Departure and destination cannot be the same.";
    }
    if (isRoundTrip && returnDate && departureDate && returnDate < departureDate) {
      return "Return date cannot be earlier than departure date.";
    }
    if (!passengerCount || passengerCount < 1) {
      return "Passenger count must be at least 1.";
    }
    return "";
  }, [from, to, departureDate, returnDate, isRoundTrip, passengerCount]);

  const summaryText = useMemo(() => {
    return `${from || "Departure"} → ${to || "Destination"} • ${
      isRoundTrip ? "Round Trip" : "One Way"
    } • ${passengerCount} Passenger${passengerCount > 1 ? "s" : ""} • ${cabinClass}`;
  }, [from, to, isRoundTrip, passengerCount, cabinClass]);

  const whatsappMessage = useMemo(() => {
    const lines = [
      "Assalam o Alaikum, I want a flight quote.",
      "",
      `Trip Type: ${isRoundTrip ? "Round Trip" : "One Way"}`,
      `From: ${from || "(not provided)"}`,
      `To: ${to || "(not provided)"}`,
      `Departure Date: ${departureDate || "(not provided)"}`,
      `Return Date: ${isRoundTrip ? returnDate || "(not provided)" : "Not required"}`,
      `Passengers: ${passengerCount || 1}`,
      `Cabin Class: ${cabinClass}`,
    ];

    return lines.join("\n");
  }, [
    isRoundTrip,
    from,
    to,
    departureDate,
    returnDate,
    passengerCount,
    cabinClass,
  ]);

  const whatsappLink = useMemo(() => {
    const text = encodeURIComponent(whatsappMessage);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }, [whatsappMessage]);

  function handleSwap() {
    setFrom(to);
    setTo(from);
  }

  function applyPopularRoute(route: { from: string; to: string }) {
    setFrom(route.from);
    setTo(route.to);
  }

  return (
    <div className="space-y-6">
      {/* Trip Type */}
      <div>
        <p className="label-base">Trip Type</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setTripType("one-way")}
            className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
              tripType === "one-way"
                ? "border-yellow-400/30 bg-yellow-400/10 text-yellow-300"
                : "border-white/10 bg-white/5 text-white/75 hover:border-white/20 hover:text-white"
            }`}
          >
            One Way
          </button>

          <button
            type="button"
            onClick={() => setTripType("round-trip")}
            className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
              tripType === "round-trip"
                ? "border-yellow-400/30 bg-yellow-400/10 text-yellow-300"
                : "border-white/10 bg-white/5 text-white/75 hover:border-white/20 hover:text-white"
            }`}
          >
            Round Trip
          </button>
        </div>
      </div>

      {/* Route */}
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <div>
          <label className="label-base">From</label>
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="e.g. Lahore"
            className="input-base"
          />
        </div>

        <div className="flex justify-center md:pb-1">
          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-yellow-400/25 hover:text-yellow-300"
            aria-label="Swap departure and destination"
            title="Swap"
          >
            ⇄
          </button>
        </div>

        <div>
          <label className="label-base">To</label>
          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="e.g. Dubai"
            className="input-base"
          />
        </div>
      </div>

      {/* Dates */}
      <div className={`grid gap-4 ${isRoundTrip ? "md:grid-cols-2" : "md:grid-cols-1"}`}>
        <div>
          <label className="label-base">Departure Date</label>
          <input
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            className="input-base"
          />
        </div>

        {isRoundTrip && (
          <div>
            <label className="label-base">Return Date</label>
            <input
              type="date"
              value={returnDate}
              min={departureDate || undefined}
              onChange={(e) => setReturnDate(e.target.value)}
              className="input-base"
            />
          </div>
        )}
      </div>

      {/* Passengers + Cabin */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="label-base">Passengers</label>
          <input
            type="number"
            min={1}
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="input-base"
          />
        </div>

        <div>
          <label className="label-base">Cabin Class</label>
          <select
            value={cabinClass}
            onChange={(e) => setCabinClass(e.target.value)}
            className="select-base"
          >
            {cabinOptions.map((option) => (
              <option key={option} value={option} className="bg-[#0f0f12]">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Popular routes */}
      <div>
        <p className="label-base">Popular Routes</p>
        <div className="flex flex-wrap gap-2">
          {popularRoutes.map((route) => (
            <button
              key={`${route.from}-${route.to}`}
              type="button"
              onClick={() => applyPopularRoute(route)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 transition hover:border-yellow-400/25 hover:text-yellow-300"
            >
              {route.from} → {route.to}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Inquiry Summary
            </p>
            <p className="mt-2 text-sm font-medium text-white/85">{summaryText}</p>
          </div>

          <div className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-2 text-xs font-semibold text-yellow-300">
            Quick WhatsApp Quote
          </div>
        </div>

        {validation ? (
          <p className="mt-4 text-sm text-red-300">{validation}</p>
        ) : (
          <p className="mt-4 text-sm text-white/60">
            Your details are ready to be sent for a faster flight quote.
          </p>
        )}
      </div>

      {/* CTA */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={validation ? "#" : whatsappLink}
          target={validation ? "_self" : "_blank"}
          rel="noreferrer"
          onClick={(e) => {
            if (validation) e.preventDefault();
          }}
          className={`btn-primary flex-1 ${validation ? "pointer-events-auto opacity-60" : ""}`}
        >
          Get Quote on WhatsApp
        </a>

        <button
          type="button"
          onClick={() => {
            setTripType("round-trip");
            setFrom("");
            setTo("");
            setDepartureDate("");
            setReturnDate("");
            setPassengers("1");
            setCabinClass("Economy");
          }}
          className="btn-secondary flex-1 sm:flex-none"
        >
          Reset Form
        </button>
      </div>
    </div>
  );
}