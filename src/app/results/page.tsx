import Link from "next/link";

type SearchParams = {
  from?: string;
  to?: string;
  depart?: string;
  trip?: string;
  pax?: string;
  cabin?: string;
  direct?: string;
};

function formatDate(dateStr?: string) {
  if (!dateStr) return "—";
  // dateStr expected: YYYY-MM-DD
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d.toString().padStart(2, "0")}-${m.toString().padStart(2, "0")}-${y}`;
}

function moneyPKR(n: number) {
  return `PKR ${n.toLocaleString("en-PK")}`;
}

const DEMO_RESULTS = [
  {
    airline: "Emirates",
    code: "EK",
    route: "KHI → DXB",
    departTime: "09:10",
    arriveTime: "11:05",
    duration: "1h 55m",
    stops: "Non-stop",
    price: 118000,
    badge: "Best",
  },
  {
    airline: "Flydubai",
    code: "FZ",
    route: "KHI → DXB",
    departTime: "13:30",
    arriveTime: "15:25",
    duration: "1h 55m",
    stops: "Non-stop",
    price: 98500,
    badge: "Cheapest",
  },
  {
    airline: "Qatar Airways",
    code: "QR",
    route: "KHI → DOH → DXB",
    departTime: "03:40",
    arriveTime: "10:55",
    duration: "7h 15m",
    stops: "1 stop",
    price: 132000,
    badge: "Popular",
  },
  {
    airline: "Turkish Airlines",
    code: "TK",
    route: "KHI → IST → DXB",
    departTime: "05:20",
    arriveTime: "14:30",
    duration: "9h 10m",
    stops: "1 stop",
    price: 149000,
    badge: "Europe/Turkey",
  },
];

export default function ResultsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const from = searchParams.from ?? "KHI";
  const to = searchParams.to ?? "DXB";
  const trip = (searchParams.trip ?? "oneway").toLowerCase(); // oneway | round
  const depart = searchParams.depart ?? "";
  const pax = Number(searchParams.pax ?? "1") || 1;
  const cabin = (searchParams.cabin ?? "Economy").toString();
  const directOnly = (searchParams.direct ?? "0") === "1";

  const headerTitle =
    trip === "round" ? "Round Trip Results" : "One Way Results";

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#0A0F1F] to-black text-white">
      {/* Top Header */}
      <section className="mx-auto max-w-6xl px-4 md:px-8 pt-8 pb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F4C300] text-black text-xs font-semibold px-3 py-1">
              STT • Sasta Tour & Travel
              <span className="opacity-70">|</span>
              <span className="opacity-90">{headerTitle}</span>
            </div>

            <h1 className="mt-4 text-2xl md:text-4xl font-semibold tracking-tight">
              {from} <span className="text-white/60">to</span>{" "}
              <span className="text-[#F4C300]">{to}</span>
            </h1>

            <p className="mt-2 text-sm text-white/70">
              Departure: <span className="text-white">{formatDate(depart)}</span>{" "}
              • Pax: <span className="text-white">{pax}</span>{" "}
              • Cabin: <span className="text-white">{cabin}</span>{" "}
              • Direct:{" "}
              <span className="text-white">{directOnly ? "Yes" : "No"}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10 transition"
            >
              ← Back to Flights
            </Link>

            <a
              href="https://wa.me/920376459488"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[#F4C300] text-black px-4 py-2 text-sm font-semibold hover:opacity-90 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 md:p-5">
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
            <div className="flex-1">
              <p className="text-xs text-white/60">Sort</p>
              <div className="mt-1 flex gap-2 flex-wrap">
                <button className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm hover:bg-white/10 transition">
                  Cheapest
                </button>
                <button className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm hover:bg-white/10 transition">
                  Fastest
                </button>
                <button className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm hover:bg-white/10 transition">
                  Best Value
                </button>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-xs text-white/60">Stops</p>
              <div className="mt-1 flex gap-2 flex-wrap">
                <span className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm">
                  {directOnly ? "Direct only" : "All stops"}
                </span>
                <span className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm">
                  Filters (demo)
                </span>
              </div>
            </div>

            <div className="md:text-right">
              <p className="text-xs text-white/60">Found</p>
              <p className="text-sm font-semibold text-white">
                {DEMO_RESULTS.length} options
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results List */}
      <section className="mx-auto max-w-6xl px-4 md:px-8 pb-14">
        <div className="grid gap-4">
          {DEMO_RESULTS.filter((r) =>
            directOnly ? r.stops.toLowerCase().includes("non") : true
          ).map((r) => (
            <div
              key={`${r.code}-${r.departTime}-${r.price}`}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-5 md:p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                {/* Left */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-lg font-semibold">{r.airline}</p>
                    <span className="text-xs text-white/60">({r.code})</span>
                    <span className="ml-0 md:ml-2 inline-flex items-center rounded-full bg-[#F4C300] text-black text-xs font-semibold px-3 py-1">
                      {r.badge}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-white/70">{r.route}</p>

                  <div className="mt-4 flex items-center gap-4 flex-wrap">
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                      <p className="text-xs text-white/60">Depart</p>
                      <p className="text-sm font-semibold">{r.departTime}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                      <p className="text-xs text-white/60">Arrive</p>
                      <p className="text-sm font-semibold">{r.arriveTime}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                      <p className="text-xs text-white/60">Duration</p>
                      <p className="text-sm font-semibold">{r.duration}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                      <p className="text-xs text-white/60">Stops</p>
                      <p className="text-sm font-semibold">{r.stops}</p>
                    </div>
                  </div>
                </div>

                {/* Right */}
                <div className="md:w-[260px] rounded-3xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs text-white/60">Price (per person)</p>
                  <p className="mt-1 text-2xl font-semibold text-[#F4C300]">
                    {moneyPKR(r.price)}
                  </p>

                  <p className="mt-2 text-xs text-white/60">
                    Total ({pax} pax):{" "}
                    <span className="text-white font-semibold">
                      {moneyPKR(r.price * pax)}
                    </span>
                  </p>

                  <button className="mt-4 w-full rounded-2xl bg-white text-black px-4 py-3 text-sm font-semibold hover:opacity-90 transition">
                    Select & Continue
                  </button>

                  <p className="mt-3 text-[11px] text-white/50">
                    Demo results — real API later.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-white/40">
          © STT (Sasta Tour & Travel) — Results
        </p>
      </section>
    </main>
  );
}