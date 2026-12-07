import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
        404 · Page Not Found
      </span>
      <h1 className="mt-3 font-serif text-5xl font-semibold text-[#1C1917]">
        This pin has wandered off.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
        The villa or page you&apos;re looking for isn&apos;t here anymore, or
        the link might be mistyped.
      </p>
      <div className="mt-7 flex gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#1C1917] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B45309]"
        >
          Back to Home
        </Link>
        <Link
          href="/villas"
          className="rounded-full border border-[#E7E0D8] bg-white px-6 py-3 text-sm font-medium text-[#1C1917] hover:bg-[#F4EFE9]"
        >
          Explore Villas
        </Link>
      </div>
    </div>
  );
}
