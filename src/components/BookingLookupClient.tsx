"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Calendar, Users, MapPin, CheckCircle2, Clock, XCircle } from "lucide-react";
import { BookingDTO } from "@/lib/types";
import { formatINR } from "@/lib/format";

export function BookingLookupClient() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";

  const [query, setQuery] = useState(initialRef);
  const [bookings, setBookings] = useState<BookingDTO[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const performLookup = async (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/bookings/lookup?q=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to fetch bookings.");
        setBookings([]);
      } else {
        setBookings(data.bookings || []);
      }
      setSearched(true);
    } catch {
      setError("Network error while looking up booking.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialRef) return;
    let active = true;
    fetch(`/api/bookings/lookup?q=${encodeURIComponent(initialRef.trim())}`)
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!active) return;
        if (!ok) {
          setError(data.error || "Unable to fetch bookings.");
          setBookings([]);
        } else {
          setBookings(data.bookings || []);
        }
        setSearched(true);
      })
      .catch(() => {
        if (active) setError("Network error while looking up booking.");
      });
    return () => {
      active = false;
    };
  }, [initialRef]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(query);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-3xl border border-[#E7E0D8] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-3 sm:pl-5"
      >
        <div className="flex flex-1 items-center gap-2.5">
          <Search className="h-4 w-4 text-[#78716C]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Booking Ref (e.g. LIL-A1B2C3) or Email..."
            required
            className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-[#1C1917] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B45309] disabled:opacity-60"
        >
          {loading ? "Searching..." : "Find Reservation"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {searched && bookings.length === 0 && !error && (
        <div className="mt-8 rounded-3xl border border-dashed border-[#D6CDC2] bg-white/70 p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-[#1C1917]">
            No reservation found
          </p>
          <p className="mt-1 text-sm text-[#78716C]">
            Double-check your booking reference or the email address used during
            checkout.
          </p>
        </div>
      )}

      <div className="mt-8 space-y-5">
        {bookings.map((b) => (
          <div
            key={b._id}
            className="overflow-hidden rounded-3xl border border-[#E7E0D8] bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE9E1] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#78716C]">
                  Booking Ref: <span className="font-mono text-[#1C1917]">{b.bookingRef}</span>
                </p>
                <Link
                  href={`/villas/${b.villaSlug}`}
                  className="mt-1 block font-serif text-2xl font-semibold text-[#1C1917] hover:text-[#B45309]"
                >
                  {b.villaTitle}
                </Link>
                {b.villaLocation && (
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#78716C]">
                    <MapPin className="h-3.5 w-3.5 text-[#B45309]" />
                    {b.villaLocation}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
                    b.bookingStatus === "confirmed"
                      ? "bg-emerald-50 text-emerald-700"
                      : b.bookingStatus === "cancelled"
                      ? "bg-red-50 text-red-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {b.bookingStatus === "confirmed" && (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {b.bookingStatus === "pending" && (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {b.bookingStatus === "cancelled" && (
                    <XCircle className="h-3.5 w-3.5" />
                  )}
                  {b.bookingStatus.toUpperCase()}
                </span>
                <span className="text-xs text-[#78716C]">
                  Payment: <strong className="text-[#1C1917]">{b.paymentStatus}</strong>
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <div>
                <p className="text-xs text-[#78716C]">Check-in</p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#1C1917]">
                  <Calendar className="h-3.5 w-3.5 text-[#B45309]" />
                  {new Date(b.checkIn).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#78716C]">Check-out</p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#1C1917]">
                  <Calendar className="h-3.5 w-3.5 text-[#B45309]" />
                  {new Date(b.checkOut).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#78716C]">Stay & Guests</p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#1C1917]">
                  <Users className="h-3.5 w-3.5 text-[#78716C]" />
                  {b.nights}N · {b.guests} Guests
                </p>
              </div>
              <div>
                <p className="text-xs text-[#78716C]">Total Amount</p>
                <p className="mt-0.5 font-semibold text-[#1C1917]">
                  {formatINR(b.totalAmount)}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-[#FAF8F5] px-4 py-3 text-xs text-[#57534E]">
              Guest: <strong>{b.guestName}</strong> ({b.guestEmail} ·{" "}
              {b.guestPhone})
              {b.specialRequests ? ` · Note: "${b.specialRequests}"` : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
