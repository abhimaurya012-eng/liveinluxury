export interface LocationMeta {
  slug: string;
  name: string;
  state: string;
  tagline: string;
  image: string;
  villaCountLabel: string;
}

export const CURATED_LOCATIONS: LocationMeta[] = [
  {
    slug: "lonavala",
    name: "Lonavala",
    state: "Maharashtra",
    tagline: "Misty Sahyadri ridges, cantilevered pools & monsoon retreats",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Hillside Estates",
  },
  {
    slug: "alibaug",
    name: "Alibaug",
    state: "Maharashtra",
    tagline: "Coastal sanctuaries & private lawns a speedboat away from Mumbai",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Coastal Villas",
  },
  {
    slug: "goa",
    name: "Goa",
    state: "North & South Goa",
    tagline: "Portuguese-Goan courtyards, frangipani lanes & saltwater pools",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Pool Villas",
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    tagline: "Sandstone havelis, marble courtyards & Aravalli lake views",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Heritage Manors",
  },
  {
    slug: "coorg",
    name: "Coorg",
    state: "Karnataka",
    tagline: "Glass-and-cedar hideaways inside misty coffee plantations",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Forest Retreats",
  },
  {
    slug: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    tagline: "Himalayan riverfront villas & private wellness shalas",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Riverfront Stays",
  },
  {
    slug: "pondicherry",
    name: "Pondicherry",
    state: "Puducherry",
    tagline: "Franco-Tamil White Town townhouses with lotus courtyards",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Boutique Villas",
  },
  {
    slug: "jaisalmer",
    name: "Jaisalmer",
    state: "Rajasthan",
    tagline: "Rammed-earth desert pavilions beneath starlit dunes",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    villaCountLabel: "Desert Pavilions",
  },
];

export function getLocationMeta(slug: string): LocationMeta | undefined {
  return CURATED_LOCATIONS.find(
    (loc) => loc.slug.toLowerCase() === slug.toLowerCase()
  );
}
