import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { SAMPLE_VILLAS } from "@/lib/sample-villas";
import { Villa } from "@/models/Villa";

export async function POST() {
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
    let inserted = 0;
    for (const v of SAMPLE_VILLAS) {
      const exists = await Villa.findOne({ slug: v.slug });
      if (!exists) {
        await Villa.create({
          title: v.title,
          slug: v.slug,
          tagline: v.tagline,
          description: v.description,
          location: v.location,
          category: v.category,
          pricePerNight: v.pricePerNight,
          cleaningFee: v.cleaningFee,
          maxGuests: v.maxGuests,
          bedrooms: v.bedrooms,
          bathrooms: v.bathrooms,
          amenities: v.amenities,
          highlights: v.highlights,
          houseRules: v.houseRules,
          images: v.images,
          featured: v.featured,
          status: v.status,
          savesCount: v.savesCount,
        });
        inserted++;
      }
    }
    return NextResponse.json({ inserted });
  } catch (err) {
    console.error("Seed error:", err);
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
}
