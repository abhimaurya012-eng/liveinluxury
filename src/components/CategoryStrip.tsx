"use client";

import Link from "next/link";

const CATEGORIES = [
  "All",
  "Pool Villa",
  "Beachfront",
  "Heritage",
  "Hillside",
  "Forest",
  "Desert",
];

export function CategoryStrip({
  activeCategory = "All",
  basePath = "/villas",
}: {
  activeCategory?: string;
  basePath?: string;
}) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
      {CATEGORIES.map((cat) => {
        const isActive =
          activeCategory.toLowerCase() === cat.toLowerCase() ||
          (cat === "All" && !activeCategory);
        const href =
          cat === "All"
            ? basePath
            : `${basePath}?category=${encodeURIComponent(cat)}`;

        return (
          <Link
            key={cat}
            href={href}
            className={`shrink-0 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
              isActive
                ? "bg-[#1C1917] text-[#FAF8F5] shadow-sm"
                : "border border-[#E7E0D8] bg-white text-[#44403C] hover:border-[#C89B6E] hover:bg-[#F4EFE9]"
            }`}
          >
            {cat}
          </Link>
        );
      })}
    </div>
  );
}
