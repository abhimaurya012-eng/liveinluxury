import mongoose, { Schema, Model } from "mongoose";

export interface IVillaImage {
  url: string;
  caption?: string;
  roomCategory?:
    | "Exterior & Pool"
    | "Living Room"
    | "Bedroom"
    | "Kitchen"
    | "Bathroom"
    | "Dining & Lawn";
  aspectRatio: "portrait" | "tall" | "square" | "landscape";
}

export interface IVilla {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  location: {
    city: string;
    state: string;
    country: string;
    address?: string;
  };
  category:
    | "Beachfront"
    | "Hillside"
    | "Heritage"
    | "Forest"
    | "Pool Villa"
    | "Desert";
  pricePerNight: number;
  cleaningFee: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  highlights: string[];
  houseRules: string[];
  images: IVillaImage[];
  featured: boolean;
  status: "active" | "draft";
  savesCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const VillaImageSchema = new Schema<IVillaImage>(
  {
    url: { type: String, required: true },
    caption: { type: String, default: "" },
    roomCategory: {
      type: String,
      enum: [
        "Exterior & Pool",
        "Living Room",
        "Bedroom",
        "Kitchen",
        "Bathroom",
        "Dining & Lawn",
      ],
      default: "Exterior & Pool",
    },
    aspectRatio: {
      type: String,
      enum: ["portrait", "tall", "square", "landscape"],
      default: "portrait",
    },
  },
  { _id: false }
);

const VillaSchema = new Schema<IVilla>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    location: {
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      country: { type: String, default: "India", trim: true },
      address: { type: String, default: "" },
    },
    category: {
      type: String,
      enum: ["Beachfront", "Hillside", "Heritage", "Forest", "Pool Villa", "Desert"],
      required: true,
    },
    pricePerNight: { type: Number, required: true, min: 1 },
    cleaningFee: { type: Number, default: 2500, min: 0 },
    maxGuests: { type: Number, required: true, min: 1 },
    bedrooms: { type: Number, required: true, min: 1 },
    bathrooms: { type: Number, required: true, min: 1 },
    amenities: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    houseRules: { type: [String], default: [] },
    images: { type: [VillaImageSchema], default: [] },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["active", "draft"], default: "active" },
    savesCount: { type: Number, default: 120 },
  },
  { timestamps: true }
);

export const Villa: Model<IVilla> =
  mongoose.models.Villa || mongoose.model<IVilla>("Villa", VillaSchema);
