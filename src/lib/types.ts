export type VillaAspectRatio = "portrait" | "tall" | "square" | "landscape";

export type RoomCategory =
  | "Exterior & Pool"
  | "Living Room"
  | "Bedroom"
  | "Kitchen"
  | "Bathroom"
  | "Dining & Lawn";

export const ROOM_CATEGORIES: RoomCategory[] = [
  "Exterior & Pool",
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
  "Dining & Lawn",
];

export interface VillaImage {
  url: string;
  caption?: string;
  roomCategory?: RoomCategory;
  aspectRatio: VillaAspectRatio;
}

export interface VillaLocation {
  city: string;
  state: string;
  country: string;
  address?: string;
}

export type VillaCategory =
  | "Beachfront"
  | "Hillside"
  | "Heritage"
  | "Forest"
  | "Pool Villa"
  | "Desert";

export interface VillaDTO {
  _id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  location: VillaLocation;
  category: VillaCategory;
  pricePerNight: number;
  cleaningFee: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  highlights: string[];
  houseRules: string[];
  images: VillaImage[];
  featured: boolean;
  status: "active" | "draft";
  savesCount: number;
  createdAt?: string;
}

export interface BookingDTO {
  _id: string;
  bookingRef: string;
  villaId: string;
  villaTitle: string;
  villaSlug: string;
  villaImage: string;
  villaLocation: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  cleaningFee: number;
  taxes: number;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  bookingStatus: "confirmed" | "pending" | "cancelled";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt?: string;
}

export interface SiteReview {
  name: string;
  stay: string;
  nights: string;
  quote: string;
}

export interface SiteGalleryPhoto {
  url: string;
  caption: string;
}

export interface SiteVideoTour {
  id: string;
  title: string;
  location: string;
  duration: string;
  poster: string;
  videoUrl: string;
}

export interface SiteSettingsDTO {
  heroBadge: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroImage: string;
  contactEmail: string;
  contactPhone: string;
  footerAbout: string;
  galleryPhotos: SiteGalleryPhoto[];
  videoTours: SiteVideoTour[];
  reviews: SiteReview[];
}
