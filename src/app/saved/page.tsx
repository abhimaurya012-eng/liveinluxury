import { Suspense } from "react";
import { getVillas } from "@/lib/villas";
import { SavedBoardClient } from "@/components/SavedBoardClient";

async function SavedBoardLoader() {
  const { villas } = await getVillas({});
  return <SavedBoardClient allVillas={villas} />;
}

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-[#E7E0D8] pb-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
          Personal Curation
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1917]">
          Your Villa Moodboard
        </h1>
        <p className="mt-1 text-sm text-[#57534E]">
          Saved pins ready to compare and book whenever your dates are set.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-3xl bg-[#EFE9E1]" />
        }
      >
        <SavedBoardLoader />
      </Suspense>
    </div>
  );
}
