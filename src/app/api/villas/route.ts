import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { getVillas } from "@/lib/villas";
import { Villa } from "@/models/Villa";
import { slugify } from "@/lib/format";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const includeDrafts = searchParams.get("includeDrafts") === "true";

  if (includeDrafts) {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const result = await getVillas({
    category: searchParams.get("category") ?? undefined,
    query: searchParams.get("q") ?? undefined,
    guests: searchParams.get("guests")
      ? Number(searchParams.get("guests"))
      : undefined,
    includeDrafts,
  });

  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured in .env.local." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const body = await req.json();

    const baseSlug = slugify(body.title || "luxury-villa");
    let slug = body.slug ? slugify(body.slug) : baseSlug;
    const existing = await Villa.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const villa = await Villa.create({
      title: body.title,
      slug,
      tagline: body.tagline,
      description: body.description,
      location: body.location,
      category: body.category,
      pricePerNight: Number(body.pricePerNight),
      cleaningFee: Number(body.cleaningFee ?? 2500),
      maxGuests: Number(body.maxGuests),
      bedrooms: Number(body.bedrooms),
      bathrooms: Number(body.bathrooms),
      amenities: Array.isArray(body.amenities) ? body.amenities : [],
      highlights: Array.isArray(body.highlights) ? body.highlights : [],
      houseRules: Array.isArray(body.houseRules) ? body.houseRules : [],
      images: Array.isArray(body.images) ? body.images : [],
      featured: Boolean(body.featured),
      status: body.status === "draft" ? "draft" : "active",
    });

    return NextResponse.json({ villa }, { status: 201 });
  } catch (err) {
    console.error("Create villa error:", err);
    return NextResponse.json(
      { error: "Failed to create villa. Check required fields." },
      { status: 400 }
    );
  }
}
