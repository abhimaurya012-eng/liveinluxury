import mongoose, { Schema, Model, Types } from "mongoose";

export interface IBooking {
  bookingRef: string;
  villaId: Types.ObjectId | string;
  villaTitle: string;
  villaSlug: string;
  villaImage: string;
  villaLocation: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  guests: number;
  pricePerNight: number;
  cleaningFee: number;
  taxes: number;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  bookingStatus: "confirmed" | "pending" | "cancelled";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    bookingRef: { type: String, required: true, unique: true, trim: true },
    villaId: { type: Schema.Types.Mixed, required: true },
    villaTitle: { type: String, required: true },
    villaSlug: { type: String, required: true },
    villaImage: { type: String, default: "" },
    villaLocation: { type: String, default: "" },
    guestName: { type: String, required: true, trim: true },
    guestEmail: { type: String, required: true, trim: true, lowercase: true },
    guestPhone: { type: String, required: true, trim: true },
    specialRequests: { type: String, default: "" },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    nights: { type: Number, required: true, min: 1 },
    guests: { type: Number, required: true, min: 1 },
    pricePerNight: { type: Number, required: true },
    cleaningFee: { type: Number, default: 0 },
    taxes: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    bookingStatus: {
      type: String,
      enum: ["confirmed", "pending", "cancelled"],
      default: "pending",
    },
    razorpayOrderId: { type: String, default: "" },
    razorpayPaymentId: { type: String, default: "" },
    razorpaySignature: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);
