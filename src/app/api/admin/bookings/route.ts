import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { Booking } from "@/models/Booking";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({
      bookings: global.demoBookings ?? [],
      source: "demo",
    });
  }

  try {
    await connectDB();
    const bookings = await Booking.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ bookings, source: "mongodb" });
  } catch (err) {
    console.error("Admin bookings fetch error:", err);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, bookingStatus } = await req.json();
    if (!id || !["confirmed", "pending", "cancelled"].includes(bookingStatus)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    if (!isMongoConfigured()) {
      const item = (global.demoBookings ?? []).find((b) => b._id === id);
      if (item) item.bookingStatus = bookingStatus;
      return NextResponse.json({ booking: item });
    }

    await connectDB();
    const updated = await Booking.findByIdAndUpdate(
      id,
      { bookingStatus },
      { new: true }
    );
    return NextResponse.json({ booking: updated });
  } catch (err) {
    console.error("Update booking error:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
