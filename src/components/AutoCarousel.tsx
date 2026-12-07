"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AutoCarouselProps {
  children: React.ReactNode[];
  intervalMs?: number;
  dark?: boolean;
}

export function AutoCarousel({
  children,
  intervalMs = 3000,
  dark = false,
}: AutoCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.firstElementChild as HTMLElement | null;
    const step = firstChild ? firstChild.offsetWidth + 24 : el.clientWidth;
    el.scrollTo({ left: step * index, behavior: "smooth" });
    setActiveIndex(index);
  };

  const scrollStep = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.firstElementChild as HTMLElement | null;
    const step = firstChild ? firstChild.offsetWidth + 24 : el.clientWidth;

    if (direction === 1) {
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
        setActiveIndex(0);
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
        setActiveIndex((prev) => (prev + 1) % children.length);
      }
    } else {
      if (el.scrollLeft <= 8) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
        setActiveIndex(Math.max(0, children.length - 1));
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
        setActiveIndex((prev) =>
          prev === 0 ? Math.max(0, children.length - 1) : prev - 1
        );
      }
    }
  };

  useEffect(() => {
    if (paused || children.length <= 1) return;
    const id = setInterval(() => {
      scrollStep(1);
    }, intervalMs);
    return () => clearInterval(id);
  });

  const btnClass = dark
    ? "border-white/20 bg-white/10 text-white hover:bg-white/25"
    : "border-[#E7E0D8] bg-white text-[#1C1917] hover:bg-[#F4EFE9]";

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* Controls */}
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollStep(-1)}
          aria-label="Previous"
          className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-xs transition-colors ${btnClass}`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollStep(1)}
          aria-label="Next"
          className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-xs transition-colors ${btnClass}`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Single-row horizontal track: 1 card on mobile, 3 cards on desktop */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {children.map((child, idx) => (
          <div
            key={idx}
            className="w-full shrink-0 snap-start md:w-[calc((100%-3rem)/3)]"
          >
            {child}
          </div>
        ))}
      </div>

      {/* Subtle Progress Dots */}
      {children.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-1.5">
          {children.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? dark
                    ? "w-6 bg-[#E7C39A]"
                    : "w-6 bg-[#1C1917]"
                  : dark
                  ? "w-1.5 bg-white/25 hover:bg-white/50"
                  : "w-1.5 bg-[#D6CDC2] hover:bg-[#A8A29E]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
