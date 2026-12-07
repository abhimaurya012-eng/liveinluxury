import mongoose, { Schema, Model } from "mongoose";
import { SiteSettingsDTO } from "@/lib/types";

const SiteSettingsSchema = new Schema<SiteSettingsDTO>(
  {
    heroBadge: { type: String, default: "Curated Private Estates Across India" },
    heroTitle: { type: String, default: "Villas straight out of your" },
    heroHighlight: { type: String, default: "dream board." },
    heroSubtitle: {
      type: String,
      default:
        "Handpicked architectural sanctuaries in Lonavala, Alibaug, Goa, and Udaipur. Select your dates, guest count, and reserve instantly.",
    },
    heroImage: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85",
    },
    contactEmail: { type: String, default: "concierge@liveinluxury.in" },
    contactPhone: { type: String, default: "+91 98200 00000" },
    footerAbout: {
      type: String,
      default:
        "An editorial collection of private architectural villas, heritage havelis, and coastal sanctuaries across India. Curated for slow living, effortless stays, and timeless design.",
    },
    galleryPhotos: {
      type: [
        {
          url: { type: String, required: true },
          caption: { type: String, default: "" },
        },
      ],
      default: [],
    },
    videoTours: {
      type: [
        {
          id: { type: String, required: true },
          title: { type: String, required: true },
          location: { type: String, required: true },
          duration: { type: String, default: "0:45" },
          poster: { type: String, required: true },
          videoUrl: { type: String, required: true },
        },
      ],
      default: [],
    },
    reviews: {
      type: [
        {
          name: { type: String, required: true },
          stay: { type: String, required: true },
          nights: { type: String, default: "" },
          quote: { type: String, required: true },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

export const SiteSettings: Model<SiteSettingsDTO> =
  mongoose.models.SiteSettings ||
  mongoose.model<SiteSettingsDTO>("SiteSettings", SiteSettingsSchema);
