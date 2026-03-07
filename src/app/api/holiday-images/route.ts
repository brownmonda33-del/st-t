import { NextResponse } from "next/server";

export const revalidate = 60 * 60 * 12;

const destinations = [
  {
    id: "dubai",
    name: "Dubai",
    query: "romantic Dubai skyline at night luxury travel",
    tagline: "Luxury skyline, private stays, and unforgettable evenings.",
    price: "From PKR 145,000",
    duration: "4 Days / 3 Nights",
  },
  {
    id: "turkey",
    name: "Turkey",
    query: "romantic Cappadocia Turkey couple travel balloons",
    tagline: "Fairy-tale views, dreamy mornings, and elegant escapes.",
    price: "From PKR 215,000",
    duration: "6 Days / 5 Nights",
  },
  {
    id: "malaysia",
    name: "Malaysia",
    query: "romantic Kuala Lumpur Malaysia skyline honeymoon",
    tagline: "Modern city lights with tropical luxury.",
    price: "From PKR 165,000",
    duration: "5 Days / 4 Nights",
  },
  {
    id: "thailand",
    name: "Thailand",
    query: "romantic Phuket Thailand beach sunset luxury",
    tagline: "Golden beaches, sunset dinners, and island charm.",
    price: "From PKR 175,000",
    duration: "5 Days / 4 Nights",
  },
  {
    id: "indonesia",
    name: "Indonesia",
    query: "romantic Bali Indonesia resort sunset honeymoon",
    tagline: "Private villas, lush beauty, and calm romantic nights.",
    price: "From PKR 185,000",
    duration: "6 Days / 5 Nights",
  },
  {
    id: "azerbaijan",
    name: "Azerbaijan",
    query: "romantic Baku Azerbaijan night city luxury",
    tagline: "Stylish city breaks with modern romantic vibes.",
    price: "From PKR 135,000",
    duration: "4 Days / 3 Nights",
  },
  {
    id: "maldives",
    name: "Maldives",
    query: "romantic Maldives overwater villa sunset couple",
    tagline: "Pure romance, ocean calm, and premium privacy.",
    price: "From PKR 295,000",
    duration: "5 Days / 4 Nights",
  },
  {
    id: "switzerland",
    name: "Switzerland",
    query: "romantic Switzerland mountains luxury couple travel",
    tagline: "Mountain elegance, scenic rail journeys, and timeless romance.",
    price: "From PKR 340,000",
    duration: "7 Days / 6 Nights",
  },
];

export async function GET() {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json(
      { error: "Missing UNSPLASH_ACCESS_KEY" },
      { status: 500 }
    );
  }

  try {
    const results = await Promise.all(
      destinations.map(async (item) => {
        const url = new URL("https://api.unsplash.com/photos/random");
        url.searchParams.set("query", item.query);
        url.searchParams.set("orientation", "landscape");
        url.searchParams.set("content_filter", "high");

        const res = await fetch(url.toString(), {
          headers: {
            Authorization: `Client-ID ${accessKey}`,
            "Accept-Version": "v1",
          },
          next: { revalidate: 60 * 60 * 12 },
        });

        if (!res.ok) {
          throw new Error(`Unsplash request failed for ${item.name}`);
        }

        const photo = await res.json();

        return {
          ...item,
          image: photo?.urls?.regular || "",
          photographer: photo?.user?.name || "Unsplash",
          photographerLink:
            photo?.user?.links?.html
              ? `${photo.user.links.html}?utm_source=sasta_travel_tours&utm_medium=referral`
              : "https://unsplash.com?utm_source=sasta_travel_tours&utm_medium=referral",
          unsplashLink:
            "https://unsplash.com?utm_source=sasta_travel_tours&utm_medium=referral",
        };
      })
    );

    return NextResponse.json({ destinations: results });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load destination images." },
      { status: 500 }
    );
  }
}