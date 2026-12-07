"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bookmark, Search, CalendarCheck, Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { useSavedVillas } from "./SavedProvider";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { savedIds } = useSavedVillas();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/villas?q=${encodeURIComponent(q)}` : "/villas");
    setMobileOpen(false);
  };

  const navLinks = [
    { href: "/", label: "Discover" },
    { href: "/villas", label: "All Villas" },
    { href: "/bookings", label: "My Bookings" },
    { href: "/concierge", label: "Concierge" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E7E0D8]/80 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Pinterest-style pill search bar */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-md items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-4 py-2 shadow-xs transition-all focus-within:border-[#C89B6E] focus-within:ring-2 focus-within:ring-[#C89B6E]/20"
        >
          <Search className="h-4 w-4 text-[#78716C] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Goa, Udaipur, pool villas..."
            className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs text-[#78716C] hover:text-[#1C1917]"
            >
              Clear
            </button>
          )}
        </form>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#1C1917] text-[#FAF8F5]"
                    : "text-[#44403C] hover:bg-[#EFE9E1]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/saved"
            className={`relative ml-1 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              pathname === "/saved"
                ? "bg-[#B45309] text-white"
                : "border border-[#E7E0D8] bg-white text-[#1C1917] hover:bg-[#F4EFE9]"
            }`}
          >
            <Bookmark className="h-4 w-4" />
            <span>Moodboard</span>
            {savedIds.length > 0 && (
              <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B45309] px-1.5 text-[11px] font-semibold text-white">
                {savedIds.length}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/saved"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E0D8] bg-white text-[#1C1917]"
            aria-label="Saved Moodboard"
          >
            <Bookmark className="h-4 w-4" />
            {savedIds.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B45309] px-1 text-[10px] font-bold text-white">
                {savedIds.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E0D8] bg-white text-[#1C1917]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7E0D8] bg-[#FAF8F5] px-4 py-4 lg:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-3 flex items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-4 py-2.5"
          >
            <Search className="h-4 w-4 text-[#78716C]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations or villas..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </form>
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  pathname === link.href
                    ? "bg-[#1C1917] text-white"
                    : "text-[#1C1917] hover:bg-[#EFE9E1]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/bookings"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-[#78716C] hover:bg-[#EFE9E1]"
            >
              <CalendarCheck className="h-4 w-4" />
              Lookup Reservation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
