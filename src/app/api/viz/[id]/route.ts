import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDb();
    const doc = await db.collection("visualizations").findOne({ slug: id });

    if (!doc) {
      return NextResponse.json({ error: "Visualization not found" }, { status: 404 });
    }

    return NextResponse.json({ html: doc.html, createdAt: doc.createdAt });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
