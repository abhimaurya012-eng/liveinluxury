"use client";

import { useState } from "react";
import { Calendar, Users, ShieldCheck, Sparkles, CheckCircle2, Loader2 } from "lucide-react";
import { VillaDTO } from "@/lib/types";
import { calculateNights, formatINR } from "@/lib/format";
import Link from "next/link";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function BookingWidget({ villa }: { villa: VillaDTO }) {
  const today = new Date().toISOString().split("T")[0];
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [demoModal, setDemoModal] = useState<{
    bookingRef: string;
    totalAmount: number;
  } | null>(null);

  const nights = calculateNights(checkIn, checkOut);
  const accommodationTotal = nights * villa.pricePerNight;
  const cleaningFee = nights > 0 ? villa.cleaningFee : 0;
  const taxes = nights > 0 ? Math.round((accommodationTotal + cleaningFee) * 0.12) : 0;
  const totalAmount = accommodationTotal + cleaningFee + taxes;

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (nights <= 0) {
      setError("Please select valid check-in and check-out dates.");
      return;
    }
    if (!guestName.trim() || !guestEmail.trim() || !guestPhone.trim()) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/bookings/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          villaId: villa._id,
          villaSlug: villa.slug,
          checkIn,
          checkOut,
          guests,
          guestName,
          guestEmail,
          guestPhone,
          specialRequests,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to initiate booking.");
        setLoading(false);
        return;
      }

      // If Razorpay is configured, open Razorpay Checkout
      if (data.mode === "razorpay" && data.orderId && data.keyId) {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          setError("Failed to load Razorpay payment gateway. Please try again.");
          setLoading(false);
          return;
        }

        const rzp = new window.Razorpay({
          key: data.keyId,
          amount: data.amountPaise,
          currency: "INR",
          name: "liveinluxury",
          description: `${villa.title} · ${nights} night(s)`,
          order_id: data.orderId,
          prefill: {
            name: guestName,
            email: guestEmail,
            contact: guestPhone,
          },
          theme: {
            color: "#1C1917",
          },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            const verifyRes = await fetch("/api/bookings/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                bookingRef: data.bookingRef,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.verified) {
              setConfirmedRef(data.bookingRef);
            } else {
              setError(verifyData.error || "Payment verification failed.");
            }
            setLoading(false);
          },
          modal: {
            ondismiss: () => {
              setLoading(false);
            },
          },
        });

        rzp.open();
        return;
      }

      // Demo / Test Mode when Razorpay keys are not yet in .env.local
      setDemoModal({
        bookingRef: data.bookingRef,
        totalAmount: data.totalAmount,
      });
      setLoading(false);
    } catch {
      setError("Network error while creating booking. Please try again.");
      setLoading(false);
    }
  };

  const handleConfirmDemoPayment = async () => {
    if (!demoModal) return;
    setLoading(true);
    try {
      const res = await fetch("/api/bookings/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingRef: demoModal.bookingRef,
          demoMode: true,
        }),
      });
      const data = await res.json();
      if (res.ok && data.verified) {
        setConfirmedRef(demoModal.bookingRef);
        setDemoModal(null);
      } else {
        setError(data.error || "Could not confirm booking.");
      }
    } catch {
      setError("Verification request failed.");
    } finally {
      setLoading(false);
    }
  };

  if (confirmedRef) {
    return (
      <div className="rounded-3xl border border-[#E7E0D8] bg-white p-7 shadow-lg">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1917]">
          Reservation Confirmed
        </h3>
        <p className="mt-1 text-sm text-[#57534E]">
          Your stay at <span className="font-semibold">{villa.title}</span> is
          booked for {nights} night{nights > 1 ? "s" : ""} ({guests} guests).
        </p>

        <div className="mt-5 rounded-2xl bg-[#FAF8F5] p-4 border border-[#E7E0D8]">
          <p className="text-[11px] uppercase tracking-widest text-[#78716C]">
            Booking Reference
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-[#1C1917]">
            {confirmedRef}
          </p>
          <p className="mt-2 text-xs text-[#78716C]">
            Total Paid: <strong className="text-[#1C1917]">{formatINR(totalAmount)}</strong>
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            href={`/bookings?ref=${encodeURIComponent(confirmedRef)}`}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#1C1917] px-5 py-3 text-sm font-semibold text-white hover:bg-[#292524]"
          >
            View Booking Receipt
          </Link>
          <button
            type="button"
            onClick={() => setConfirmedRef(null)}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#E7E0D8] px-5 py-2.5 text-xs font-medium text-[#57534E] hover:bg-[#F4EFE9]"
          >
            Book Another Stay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 shadow-lg sm:p-7">
      <div className="flex items-baseline justify-between border-b border-[#EFE9E1] pb-4">
        <div>
          <span className="font-serif text-3xl font-semibold text-[#1C1917]">
            {formatINR(villa.pricePerNight)}
          </span>
          <span className="text-sm text-[#78716C]"> / night</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE9] px-3 py-1 text-xs font-medium text-[#B45309]">
          <Sparkles className="h-3.5 w-3.5" />
          Instant Book
        </span>
      </div>

      <form onSubmit={handleBook} className="mt-5 space-y-4">
        {/* Dates */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
              <Calendar className="h-3 w-3" /> Check-in
            </label>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#C89B6E] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
              <Calendar className="h-3 w-3" /> Check-out
            </label>
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#C89B6E] focus:outline-none"
            />
          </div>
        </div>

        {/* Guests */}
        <div>
          <label className="mb-1 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
            <Users className="h-3 w-3" /> Guests (Max {villa.maxGuests})
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#C89B6E] focus:outline-none"
          >
            {Array.from({ length: villa.maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>

        {/* Guest Contact Details */}
        <div className="space-y-3 border-t border-[#EFE9E1] pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
            Guest Details (No account needed)
          </p>
          <input
            type="text"
            placeholder="Full Name *"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C89B6E] focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address *"
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C89B6E] focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Phone / WhatsApp Number *"
            value={guestPhone}
            onChange={(e) => setGuestPhone(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C89B6E] focus:outline-none"
          />
          <textarea
            rows={2}
            placeholder="Special requests (chef, airport pickup, celebrations...)"
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C89B6E] focus:outline-none"
          />
        </div>

        {/* Price Breakdown */}
        {nights > 0 && (
          <div className="space-y-2 rounded-2xl bg-[#FAF8F5] p-4 text-sm border border-[#E7E0D8]">
            <div className="flex justify-between text-[#57534E]">
              <span>
                {formatINR(villa.pricePerNight)} × {nights} night
                {nights > 1 ? "s" : ""}
              </span>
              <span>{formatINR(accommodationTotal)}</span>
            </div>
            <div className="flex justify-between text-[#57534E]">
              <span>Cleaning & Linen Care</span>
              <span>{formatINR(cleaningFee)}</span>
            </div>
            <div className="flex justify-between text-[#57534E]">
              <span>GST & Luxury Taxes (12%)</span>
              <span>{formatINR(taxes)}</span>
            </div>
            <div className="flex justify-between border-t border-[#E7E0D8] pt-2 text-base font-bold text-[#1C1917]">
              <span>Total</span>
              <span>{formatINR(totalAmount)}</span>
            </div>
          </div>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-all hover:bg-[#B45309] disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : nights > 0 ? (
            `Reserve & Pay ${formatINR(totalAmount)}`
          ) : (
            "Select Dates to Book"
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#78716C]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#B45309]" />
          Secured by Razorpay · Instant booking confirmation
        </p>
      </form>

      {/* Demo Payment Modal (shown when Razorpay keys are not configured yet) */}
      {demoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-800">
              Razorpay Sandbox / Demo Mode
            </span>
            <h4 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
              Complete Test Payment
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              Razorpay keys are not configured in <code>.env.local</code> yet.
              Confirm below to simulate a successful Razorpay payment for{" "}
              <strong>{demoModal.bookingRef}</strong>.
            </p>
            <div className="mt-4 rounded-2xl bg-[#FAF8F5] p-4 border border-[#E7E0D8]">
              <div className="flex justify-between text-sm">
                <span className="text-[#78716C]">Payable Amount</span>
                <span className="font-bold text-[#1C1917]">
                  {formatINR(demoModal.totalAmount)}
                </span>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setDemoModal(null)}
                className="flex-1 rounded-full border border-[#E7E0D8] py-2.5 text-sm font-medium text-[#57534E] hover:bg-[#F4EFE9]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={handleConfirmDemoPayment}
                className="flex-1 rounded-full bg-[#1C1917] py-2.5 text-sm font-semibold text-white hover:bg-[#B45309]"
              >
                {loading ? "Confirming..." : "Simulate Pay Now"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
