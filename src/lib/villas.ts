import { connectDB, isMongoConfigured } from "./mongodb";
import { SAMPLE_VILLAS } from "./sample-villas";
import { VillaDTO } from "./types";
import { Villa } from "@/models/Villa";

export interface VillaFilterParams {
  category?: string;
  query?: string;
  guests?: number;
  featured?: boolean;
  includeDrafts?: boolean;
}

function serializeVilla(doc: Record<string, unknown>): VillaDTO {
  return {
    _id: String(doc._id),
    title: String(doc.title ?? ""),
    slug: String(doc.slug ?? ""),
    tagline: String(doc.tagline ?? ""),
    description: String(doc.description ?? ""),
    location: (doc.location as VillaDTO["location"]) ?? {
      city: "",
      state: "",
      country: "India",
    },
    category: (doc.category as VillaDTO["category"]) ?? "Pool Villa",
    pricePerNight: Number(doc.pricePerNight ?? 0),
    cleaningFee: Number(doc.cleaningFee ?? 0),
    maxGuests: Number(doc.maxGuests ?? 2),
    bedrooms: Number(doc.bedrooms ?? 1),
    bathrooms: Number(doc.bathrooms ?? 1),
    amenities: Array.isArray(doc.amenities) ? doc.amenities.map(String) : [],
    highlights: Array.isArray(doc.highlights) ? doc.highlights.map(String) : [],
    houseRules: Array.isArray(doc.houseRules) ? doc.houseRules.map(String) : [],
    images: Array.isArray(doc.images)
      ? (doc.images as VillaDTO["images"])
      : [],
    featured: Boolean(doc.featured),
    status: (doc.status as "active" | "draft") ?? "active",
    savesCount: Number(doc.savesCount ?? 0),
    createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : undefined,
  };
}

function filterSampleVillas(
  list: VillaDTO[],
  filters: VillaFilterParams
): VillaDTO[] {
  return list.filter((v) => {
    if (!filters.includeDrafts && v.status !== "active") return false;
    if (
      filters.category &&
      filters.category !== "All" &&
      v.category.toLowerCase() !== filters.category.toLowerCase()
    ) {
      return false;
    }
    if (filters.featured && !v.featured) return false;
    if (filters.guests && v.maxGuests < filters.guests) return false;
    if (filters.query && filters.query.trim()) {
      const q = filters.query.toLowerCase().trim();
      const hay = `${v.title} ${v.tagline} ${v.location.city} ${v.location.state} ${v.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export async function getVillas(
  filters: VillaFilterParams = {}
): Promise<{ villas: VillaDTO[]; source: "mongodb" | "sample" }> {
  if (!isMongoConfigured()) {
    return { villas: filterSampleVillas(SAMPLE_VILLAS, filters), source: "sample" };
  }

  try {
    await connectDB();
    const mongoQuery: Record<string, unknown> = {};
    if (!filters.includeDrafts) {
      mongoQuery.status = "active";
    }
    if (filters.category && filters.category !== "All") {
      mongoQuery.category = filters.category;
    }
    if (filters.featured) {
      mongoQuery.featured = true;
    }
    if (filters.guests) {
      mongoQuery.maxGuests = { $gte: filters.guests };
    }
    if (filters.query && filters.query.trim()) {
      const regex = new RegExp(filters.query.trim(), "i");
      mongoQuery.$or = [
        { title: regex },
        { tagline: regex },
        { "location.city": regex },
        { "location.state": regex },
        { category: regex },
      ];
    }

    const docs = await Villa.find(mongoQuery)
      .sort({ featured: -1, createdAt: -1 })
      .lean();

    if (docs.length === 0 && !filters.includeDrafts) {
      // If DB is connected but empty and no drafts requested, check total count
      const total = await Villa.countDocuments();
      if (total === 0) {
        return {
          villas: filterSampleVillas(SAMPLE_VILLAS, filters),
          source: "sample",
        };
      }
    }

    return {
      villas: docs.map((d) => serializeVilla(d as unknown as Record<string, unknown>)),
      source: "mongodb",
    };
  } catch (err) {
    console.error("MongoDB getVillas error, falling back to sample data:", err);
    return { villas: filterSampleVillas(SAMPLE_VILLAS, filters), source: "sample" };
  }
}

export async function getVillaBySlug(slug: string): Promise<VillaDTO | null> {
  if (!isMongoConfigured()) {
    return SAMPLE_VILLAS.find((v) => v.slug === slug) ?? null;
  }

  try {
    await connectDB();
    const doc = await Villa.findOne({ slug }).lean();
    if (doc) {
      return serializeVilla(doc as unknown as Record<string, unknown>);
    }
    const total = await Villa.countDocuments();
    if (total === 0) {
      return SAMPLE_VILLAS.find((v) => v.slug === slug) ?? null;
    }
    return null;
  } catch (err) {
    console.error("MongoDB getVillaBySlug error:", err);
    return SAMPLE_VILLAS.find((v) => v.slug === slug) ?? null;
  }
}
