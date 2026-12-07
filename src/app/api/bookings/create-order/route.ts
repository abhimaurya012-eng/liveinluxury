import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { getVillaBySlug } from "@/lib/villas";
import { calculateNights } from "@/lib/format";
import { Booking } from "@/models/Booking";
import { BookingDTO } from "@/lib/types";

declare global {
  var demoBookings: BookingDTO[] | undefined;
}

function generateBookingRef(): string {
  const code = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `LIL-${code}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      villaSlug,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      guestPhone,
      specialRequests,
    } = body;

    if (!villaSlug || !checkIn || !checkOut || !guestName || !guestEmail || !guestPhone) {
      return NextResponse.json(
        { error: "Missing required booking fields." },
        { status: 400 }
      );
    }

    const villa = await getVillaBySlug(String(villaSlug));
    if (!villa) {
      return NextResponse.json({ error: "Villa not found." }, { status: 404 });
    }

    const nights = calculateNights(String(checkIn), String(checkOut));
    if (nights <= 0) {
      return NextResponse.json(
        { error: "Check-out date must be after check-in date." },
        { status: 400 }
      );
    }

    const guestCount = Number(guests);
    if (guestCount < 1 || guestCount > villa.maxGuests) {
      return NextResponse.json(
        { error: `Guest count must be between 1 and ${villa.maxGuests}.` },
        { status: 400 }
      );
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    const accommodationTotal = nights * villa.pricePerNight;
    const cleaningFee = villa.cleaningFee;
    const taxes = Math.round((accommodationTotal + cleaningFee) * 0.12);
    const totalAmount = accommodationTotal + cleaningFee + taxes;
    const bookingRef = generateBookingRef();

    const rzpKeyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const rzpKeySecret = process.env.RAZORPAY_KEY_SECRET;
    const isRazorpayReady = Boolean(rzpKeyId && rzpKeySecret);

    let razorpayOrderId = "";

    if (isRazorpayReady) {
      const razorpay = new Razorpay({
        key_id: rzpKeyId!,
        key_secret: rzpKeySecret!,
      });
      const order = await razorpay.orders.create({
        amount: totalAmount * 100,
        currency: "INR",
        receipt: bookingRef,
        notes: {
          villaTitle: villa.title,
          guestEmail: String(guestEmail),
        },
      });
      razorpayOrderId = order.id;
    }

    if (isMongoConfigured()) {
      await connectDB();

      // Check overlapping confirmed bookings for this villa
      const overlap = await Booking.findOne({
        villaSlug: villa.slug,
        bookingStatus: "confirmed",
        checkIn: { $lt: checkOutDate },
        checkOut: { $gt: checkInDate },
      });

      if (overlap) {
        return NextResponse.json(
          {
            error:
              "Selected dates are already booked for this villa. Please choose different dates.",
          },
          { status: 409 }
        );
      }

      await Booking.create({
        bookingRef,
        villaId: villa._id,
        villaTitle: villa.title,
        villaSlug: villa.slug,
        villaImage: villa.images[0]?.url || "",
        villaLocation: `${villa.location.city}, ${villa.location.state}`,
        guestName: String(guestName).trim(),
        guestEmail: String(guestEmail).trim().toLowerCase(),
        guestPhone: String(guestPhone).trim(),
        specialRequests: String(specialRequests || "").trim(),
        checkIn: checkInDate,
        checkOut: checkOutDate,
        nights,
        guests: guestCount,
        pricePerNight: villa.pricePerNight,
        cleaningFee,
        taxes,
        totalAmount,
        paymentStatus: "pending",
        bookingStatus: "pending",
        razorpayOrderId,
      });
    } else {
      global.demoBookings = global.demoBookings ?? [];
      global.demoBookings.unshift({
        _id: `demo-${Date.now()}`,
        bookingRef,
        villaId: villa._id,
        villaTitle: villa.title,
        villaSlug: villa.slug,
        villaImage: villa.images[0]?.url || "",
        villaLocation: `${villa.location.city}, ${villa.location.state}`,
        guestName: String(guestName).trim(),
        guestEmail: String(guestEmail).trim().toLowerCase(),
        guestPhone: String(guestPhone).trim(),
        specialRequests: String(specialRequests || "").trim(),
        checkIn: checkInDate.toISOString(),
        checkOut: checkOutDate.toISOString(),
        nights,
        guests: guestCount,
        pricePerNight: villa.pricePerNight,
        cleaningFee,
        taxes,
        totalAmount,
        paymentStatus: "pending",
        bookingStatus: "pending",
        razorpayOrderId,
        createdAt: new Date().toISOString(),
      });
    }

    if (isRazorpayReady) {
      return NextResponse.json({
        mode: "razorpay",
        bookingRef,
        orderId: razorpayOrderId,
        amountPaise: totalAmount * 100,
        totalAmount,
        keyId: rzpKeyId,
      });
    }

    return NextResponse.json({
      mode: "demo",
      bookingRef,
      totalAmount,
    });
  } catch (err) {
    console.error("Create booking order error:", err);
    return NextResponse.json(
      { error: "Unable to create booking order." },
      { status: 500 }
    );
  }
}
