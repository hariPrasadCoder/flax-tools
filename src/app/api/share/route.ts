import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  try {
    const { shareId, email } = await req.json();

    if (!shareId || typeof shareId !== "string") {
      return NextResponse.json({ error: "shareId is required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();
    const db = await getDb();

    // Verify visualization exists
    const viz = await db.collection("visualizations").findOne({ slug: shareId });
    if (!viz) {
      return NextResponse.json({ error: "Visualization not found" }, { status: 404 });
    }

    // Attach email to visualization if not already set
    await db.collection("visualizations").updateOne(
      { slug: shareId },
      {
        $set: { email: cleanEmail, sharedAt: new Date() },
        $inc: { shareCount: 1 },
      }
    );

    // Also log this share event for analytics
    await db.collection("share_events").insertOne({
      shareId,
      email: cleanEmail,
      userAgent: req.headers.get("user-agent") || null,
      sharedAt: new Date(),
    });

    // Ensure indexes
    await db.collection("share_events").createIndex({ email: 1 });
    await db.collection("share_events").createIndex({ shareId: 1 });
    await db.collection("share_events").createIndex({ sharedAt: -1 });

    const shareUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/viz/${shareId}`;
    return NextResponse.json({ shareUrl });
  } catch (err: unknown) {
    console.error("Share API error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
