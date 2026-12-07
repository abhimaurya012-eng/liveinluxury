import Link from "next/link";
import { Sparkles, Plane, Utensils, CalendarHeart } from "lucide-react";

export default function ConciergePage() {
  const services = [
    {
      icon: Utensils,
      title: "Private Chefs & Sommeliers",
      desc: "Regional tasting menus, poolside barbecues, and bespoke cellar pairings arranged in-villa.",
    },
    {
      icon: Plane,
      title: "Seamless Transfers",
      desc: "Chauffeur-driven sedans, Mandwa speedboats, and private helicopter charters directly to your estate.",
    },
    {
      icon: CalendarHeart,
      title: "Intimate Celebrations",
      desc: "Milestone birthdays, micro-weddings, and curated wellness retreats styled to your aesthetic.",
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE9] px-3.5 py-1 text-xs font-medium text-[#B45309]">
          <Sparkles className="h-3.5 w-3.5" />
          liveinluxury Concierge
        </span>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
          Tailored Stays, Effortless Living
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#57534E]">
          Every reservation includes access to our dedicated hospitality desk.
          Simply add your preferences while booking any villa, and our team
          curates the rest.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-3xl border border-[#E7E0D8] bg-white p-7 shadow-xs"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4EFE9] text-[#B45309]">
              <s.icon className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-[#1C1917]">
              {s.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              {s.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-3xl bg-[#1C1917] p-8 text-center text-[#FAF8F5] sm:p-12">
        <h3 className="font-serif text-3xl font-semibold">
          Ready to plan your escape?
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#D6CDC2]">
          Browse our architectural villas, pick your dates, and include your
          special requests at checkout.
        </p>
        <Link
          href="/villas"
          className="mt-6 inline-flex items-center rounded-full bg-[#FAF8F5] px-7 py-3 text-sm font-semibold text-[#1C1917] hover:bg-[#E7C39A]"
        >
          Explore All Villas
        </Link>
      </div>
    </div>
  );
}
