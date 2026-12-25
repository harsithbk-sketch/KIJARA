import { NextResponse } from "next/server";
import { DIVISIONS, SITE_CONTENT } from "@/lib/content";

export async function GET() {
  return NextResponse.json({
    ok: true,
    brand: SITE_CONTENT.brandName,
    stage: "early-stage-foundation",
    divisions: DIVISIONS.map((d) => d.slug),
    timestamp: new Date().toISOString(),
  });
}
