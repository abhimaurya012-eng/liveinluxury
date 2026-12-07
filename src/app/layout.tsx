import type { Metadata } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SavedProvider } from "@/components/SavedProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "liveinluxury — Curated Architectural Villas & Private Stays",
  description:
    "Discover and book handpicked luxury villas, beachfront estates, and heritage havelis across India. Pinterest-inspired editorial stays.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#1C1917]">
        <SavedProvider>
          <Suspense
            fallback={
              <header className="h-18 w-full border-b border-[#E7E0D8]/80 bg-[#FAF8F5]/90" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </SavedProvider>
      </body>
    </html>
  );
}
