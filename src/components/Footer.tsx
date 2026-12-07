import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E7E0D8] bg-[#F4EFE9]/70">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <BrandLogo />
            <p className="max-w-md text-sm leading-relaxed text-[#57534E]">
              An editorial collection of private architectural villas, heritage
              havelis, and coastal sanctuaries across India. Curated for slow
              living, effortless stays, and timeless design.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-[#1C1917] mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-[#57534E]">
              <li>
                <Link href="/villas" className="hover:text-[#1C1917]">
                  All Luxury Villas
                </Link>
              </li>
              <li>
                <Link
                  href="/villas?category=Pool%20Villa"
                  className="hover:text-[#1C1917]"
                >
                  Private Pool Villas
                </Link>
              </li>
              <li>
                <Link
                  href="/villas?category=Beachfront"
                  className="hover:text-[#1C1917]"
                >
                  Beachfront Escapes
                </Link>
              </li>
              <li>
                <Link
                  href="/villas?category=Heritage"
                  className="hover:text-[#1C1917]"
                >
                  Heritage Havelis
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-[#1C1917] mb-3">
              Guest Services
            </h4>
            <ul className="space-y-2 text-sm text-[#57534E]">
              <li>
                <Link href="/saved" className="hover:text-[#1C1917]">
                  Saved Moodboard
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-[#1C1917]">
                  Find My Booking
                </Link>
              </li>
              <li>
                <Link href="/concierge" className="hover:text-[#1C1917]">
                  Private Concierge
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#1C1917]">
                  Host / Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E7E0D8] pt-6 text-xs text-[#78716C] sm:flex-row">
          <p>© 2026 liveinluxury. All rights reserved.</p>
          <p>Crafted with architectural stillness · Instant Razorpay Checkout</p>
        </div>
      </div>
    </footer>
  );
}
