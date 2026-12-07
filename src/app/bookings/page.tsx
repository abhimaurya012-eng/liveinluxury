import { Suspense } from "react";
import { BookingLookupClient } from "@/components/BookingLookupClient";

export default function BookingsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
          Guest Reservations
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1917]">
          Find Your Booking
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#57534E]">
          No login required. Enter your booking reference code or the email
          address used during checkout.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto h-32 max-w-3xl animate-pulse rounded-3xl bg-[#EFE9E1]" />
        }
      >
        <BookingLookupClient />
      </Suspense>
    </div>
  );
}
