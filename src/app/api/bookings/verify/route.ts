import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { Booking } from "@/models/Booking";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      bookingRef,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      demoMode,
    } = body;

    if (!bookingRef) {
      return NextResponse.json(
        { error: "Missing booking reference." },
        { status: 400 }
      );
    }

    if (!demoMode) {
      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (!secret) {
        return NextResponse.json(
          { error: "Razorpay secret not configured." },
          { status: 500 }
        );
      }

      const expectedSig = crypto
        .createHmac("sha256", secret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (expectedSig !== razorpay_signature) {
        return NextResponse.json(
          { error: "Invalid payment signature.", verified: false },
          { status: 400 }
        );
      }
    }

    if (isMongoConfigured()) {
      await connectDB();
      await Booking.findOneAndUpdate(
        { bookingRef },
        {
          paymentStatus: "paid",
          bookingStatus: "confirmed",
          razorpayOrderId: razorpay_order_id || "DEMO_ORDER",
          razorpayPaymentId: razorpay_payment_id || `DEMO_PAY_${Date.now()}`,
          razorpaySignature: razorpay_signature || "DEMO_SIG",
        }
      );
    } else if (global.demoBookings) {
      const target = global.demoBookings.find((b) => b.bookingRef === bookingRef);
      if (target) {
        target.paymentStatus = "paid";
        target.bookingStatus = "confirmed";
      }
    }

    return NextResponse.json({ verified: true, bookingRef });
  } catch (err) {
    console.error("Verify payment error:", err);
    return NextResponse.json(
      { error: "Payment verification failed." },
      { status: 500 }
    );
  }
}
