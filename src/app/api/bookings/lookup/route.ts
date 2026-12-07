import { NextRequest, NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { Booking } from "@/models/Booking";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();

  if (!q) {
    return NextResponse.json({ bookings: [] });
  }

  if (!isMongoConfigured()) {
    const list = (global.demoBookings ?? []).filter(
      (b) =>
        b.bookingRef.toLowerCase() === q.toLowerCase() ||
        b.guestEmail.toLowerCase() === q.toLowerCase() ||
        b.guestPhone === q
    );
    return NextResponse.json({ bookings: list });
  }

  try {
    await connectDB();
    const docs = await Booking.find({
      $or: [
        { bookingRef: q.toUpperCase() },
        { guestEmail: q.toLowerCase() },
        { guestPhone: q },
      ],
    })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ bookings: docs });
  } catch (err) {
    console.error("Booking lookup error:", err);
    return NextResponse.json(
      { error: "Failed to lookup bookings." },
      { status: 500 }
    );
  }
}
