import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { getSiteSettings } from "@/lib/site-settings";
import { SiteSettings } from "@/models/SiteSettings";

export async function GET() {
  const settings = await getSiteSettings();
  const rzpReady = Boolean(
    (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) &&
      process.env.RAZORPAY_KEY_SECRET
  );
  return NextResponse.json({
    settings,
    integrations: {
      mongodb: isMongoConfigured(),
      cloudinary: isCloudinaryConfigured(),
      razorpay: rzpReady,
    },
  });
}

export async function PUT(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured in .env.local." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const body = await req.json();
    const existing = await SiteSettings.findOne();
    let saved;
    if (existing) {
      saved = await SiteSettings.findByIdAndUpdate(existing._id, body, {
        new: true,
      });
    } else {
      saved = await SiteSettings.create(body);
    }
    return NextResponse.json({ settings: saved });
  } catch (err) {
    console.error("Save site settings error:", err);
    return NextResponse.json(
      { error: "Failed to save site settings." },
      { status: 400 }
    );
  }
}
