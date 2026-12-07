import { connectDB, isMongoConfigured } from "./mongodb";
import { SiteSettingsDTO } from "./types";
import { SiteSettings } from "@/models/SiteSettings";
import { DEFAULT_SITE_SETTINGS } from "./default-settings";

export { DEFAULT_SITE_SETTINGS };

export async function getSiteSettings(): Promise<SiteSettingsDTO> {
  if (!isMongoConfigured()) {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    await connectDB();
    const doc = await SiteSettings.findOne().lean();
    if (!doc) return DEFAULT_SITE_SETTINGS;
    return {
      heroBadge: doc.heroBadge || DEFAULT_SITE_SETTINGS.heroBadge,
      heroTitle: doc.heroTitle || DEFAULT_SITE_SETTINGS.heroTitle,
      heroHighlight: doc.heroHighlight || DEFAULT_SITE_SETTINGS.heroHighlight,
      heroSubtitle: doc.heroSubtitle || DEFAULT_SITE_SETTINGS.heroSubtitle,
      heroImage: doc.heroImage || DEFAULT_SITE_SETTINGS.heroImage,
      contactEmail: doc.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
      contactPhone: doc.contactPhone || DEFAULT_SITE_SETTINGS.contactPhone,
      footerAbout: doc.footerAbout || DEFAULT_SITE_SETTINGS.footerAbout,
      galleryPhotos:
        doc.galleryPhotos && doc.galleryPhotos.length > 0
          ? doc.galleryPhotos
          : DEFAULT_SITE_SETTINGS.galleryPhotos,
      videoTours:
        doc.videoTours && doc.videoTours.length > 0
          ? doc.videoTours
          : DEFAULT_SITE_SETTINGS.videoTours,
      reviews:
        doc.reviews && doc.reviews.length > 0
          ? doc.reviews
          : DEFAULT_SITE_SETTINGS.reviews,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}
