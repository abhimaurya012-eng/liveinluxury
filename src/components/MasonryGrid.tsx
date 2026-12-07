import { VillaDTO } from "@/lib/types";
import { VillaPinCard } from "./VillaPinCard";

export function MasonryGrid({ villas }: { villas: VillaDTO[] }) {
  if (villas.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#D6CDC2] bg-white/60 px-6 py-16 text-center">
        <p className="font-serif text-2xl font-semibold text-[#1C1917]">
          No villas match this mood yet
        </p>
        <p className="mt-2 text-sm text-[#78716C]">
          Try clearing your filters or exploring another destination.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {villas.map((villa, idx) => (
        <VillaPinCard key={villa._id} villa={villa} index={idx} />
      ))}
    </div>
  );
}
