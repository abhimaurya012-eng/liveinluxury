import { SiteSettingsDTO } from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettingsDTO = {
  heroBadge: "Curated Private Estates Across India",
  heroTitle: "Villas straight out of your",
  heroHighlight: "dream board.",
  heroSubtitle:
    "Handpicked architectural sanctuaries in Lonavala, Alibaug, Goa, and Udaipur. Select your dates, guest count, and reserve instantly.",
  heroImage:
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85",
  contactEmail: "concierge@liveinluxury.in",
  contactPhone: "+91 98200 00000",
  footerAbout:
    "An editorial collection of private architectural villas, heritage havelis, and coastal sanctuaries across India. Curated for slow living, effortless stays, and timeless design.",
  galleryPhotos: [
    {
      url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
      caption: "Saltwater Infinity Edge · Assagao, Goa",
    },
    {
      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
      caption: "Linen & Lime-Plaster Living · Alibaug",
    },
    {
      url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
      caption: "Sandstone Courtyard · Udaipur",
    },
    {
      url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
      caption: "Travertine Dining Pavilion · Mandwa",
    },
    {
      url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=900&q=80",
      caption: "Twilight Verandah · Lonavala",
    },
    {
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      caption: "Minimalist Timber & Stone · Coorg",
    },
  ],
  videoTours: [
    {
      id: "v1",
      title: "Morning Light at Villa Solitude",
      location: "Assagao, Goa",
      duration: "0:42",
      poster:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
      videoUrl:
        "https://assets.mixkit.co/videos/preview/mixkit-swimming-pool-of-a-luxury-villa-42653-large.mp4",
    },
    {
      id: "v2",
      title: "Coastal Dusk in Casa Aurelia",
      location: "Alibaug, Maharashtra",
      duration: "0:58",
      poster:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      videoUrl:
        "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-modern-luxury-house-with-pool-42654-large.mp4",
    },
    {
      id: "v3",
      title: "Monsoon Mist in Lonavala",
      location: "Tungarli Ridge, Lonavala",
      duration: "0:36",
      poster:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
      videoUrl:
        "https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-pool-and-palm-trees-42652-large.mp4",
    },
    {
      id: "v4",
      title: "Courtyard Stillness in Udaipur",
      location: "Badi Lake, Udaipur",
      duration: "0:49",
      poster:
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      videoUrl:
        "https://assets.mixkit.co/videos/preview/mixkit-sunlight-through-palm-trees-by-a-pool-42655-large.mp4",
    },
  ],
  reviews: [
    {
      name: "Aarav & Meera Kapoor",
      stay: "Villa Solitude · Assagao, Goa",
      nights: "4 Nights · 6 Guests",
      quote:
        "Every corner felt like a curated Pinterest board come to life. From the morning frangipani by the saltwater pool to the in-house chef's Goan feast, it was effortless.",
    },
    {
      name: "Rohan Malhotra",
      stay: "Casa Aurelia · Alibaug",
      nights: "3 Nights · 8 Guests",
      quote:
        "We took the speedboat from Mandwa and were poolside in twenty minutes. The architecture, sunken firepit at sunset, and hospitality were unmatched.",
    },
    {
      name: "Ananya Singhania",
      stay: "The Aravalli Haveli · Udaipur",
      nights: "5 Nights · 6 Guests",
      quote:
        "Waking up to the mist over the Aravallis from a sandstone courtyard was unforgettable. Booking took two minutes and the concierge handled everything.",
    },
    {
      name: "Vikram & Rhea Nair",
      stay: "Mistwood Estate · Coorg",
      nights: "3 Nights · 4 Guests",
      quote:
        "Coffee mist rolling straight across the infinity pool at sunrise. Quiet, private, and designed with so much warmth.",
    },
    {
      name: "Kabir Deshmukh",
      stay: "Cliffside Sanctuary · Lonavala",
      nights: "2 Nights · 8 Guests",
      quote:
        "Hosted a family milestone weekend above Pawna valley. The cantilevered deck and private cinema made it feel like our own boutique resort.",
    },
  ],
};
