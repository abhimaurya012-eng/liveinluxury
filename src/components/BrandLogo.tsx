"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function BrandLogo({ className = "" }: { className?: string }) {
  const [hasCustomLogo, setHasCustomLogo] = useState(false);

  useEffect(() => {
    const img = new window.Image();
    img.src = "/logo.png";
    img.onload = () => setHasCustomLogo(true);
    img.onerror = () => setHasCustomLogo(false);
  }, []);

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group select-none ${className}`}
    >
      {hasCustomLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo.png"
          alt="liveinluxury"
          className="h-9 w-auto object-contain"
        />
      ) : (
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1917] text-[#FAF8F5] font-serif text-lg tracking-wider transition-transform duration-300 group-hover:scale-105">
          L
        </span>
      )}
      <div className="flex flex-col leading-none">
        <span className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917]">
          liveinluxury
        </span>
        <span className="text-[9px] uppercase tracking-[0.26em] text-[#78716C]">
          Curated Villas
        </span>
      </div>
    </Link>
  );
}
