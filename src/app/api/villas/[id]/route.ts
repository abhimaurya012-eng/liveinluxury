import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { Villa } from "@/models/Villa";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();
    const updated = await Villa.findByIdAndUpdate(id, body, { new: true });
    if (!updated) {
      return NextResponse.json({ error: "Villa not found" }, { status: 404 });
    }
    return NextResponse.json({ villa: updated });
  } catch (err) {
    console.error("Update villa error:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const deleted = await Villa.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Villa not found" }, { status: 404 });
    }
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("Delete villa error:", err);
    return NextResponse.json({ error: "Delete failed" }, { status: 400 });
  }
}
