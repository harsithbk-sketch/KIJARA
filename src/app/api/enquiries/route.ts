import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";

const DATA_DIR = path.join(process.cwd(), "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

const enquirySchema = z.object({
  type: z.enum(["general", "business", "collaboration", "waitlist"]),
  division: z
    .enum(["ecosystem", "technology", "tech-services", "experiences"])
    .default("ecosystem"),
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  organization: z.string().trim().max(140).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Please add a short subject.").max(180),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters so we can respond meaningfully.")
    .max(2500),
  // Honeypot anti-spam field — should always be empty for real users
  website: z.string().max(200).optional().or(z.literal("")),
});

interface StoredEnquiry {
  id: string;
  type: string;
  division: string;
  name: string;
  email: string;
  organization?: string;
  subject: string;
  message: string;
  createdAt: string;
}

// Lightweight in-memory rate limiter (5 submissions per IP per 10 minutes)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateMap.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    rateMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateMap.set(ip, recent);
  return false;
}

function saveEnquiry(record: StoredEnquiry): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing: StoredEnquiry[] = [];
  if (fs.existsSync(ENQUIRIES_FILE)) {
    try {
      existing = JSON.parse(fs.readFileSync(ENQUIRIES_FILE, "utf8")) as StoredEnquiry[];
    } catch {
      existing = [];
    }
  }
  existing.unshift(record);
  const tmp = `${ENQUIRIES_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(existing, null, 2), "utf8");
  fs.renameSync(tmp, ENQUIRIES_FILE);
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions in a short period. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your form details." },
        { status: 400 }
      );
    }

    // Silent success for automated spam bots filling the hidden honeypot field
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: "KJR-RECEIVED",
        message: "Thank you for reaching out to KIJARA.",
      });
    }

    const referenceId = `KJR-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const record: StoredEnquiry = {
      id: referenceId,
      type: parsed.data.type,
      division: parsed.data.division,
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      organization: parsed.data.organization || undefined,
      subject: parsed.data.subject,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
    };

    saveEnquiry(record);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Your enquiry has been recorded. Thank you for your interest in KIJARA — email notifications can be connected via SMTP or a form provider once deployed.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry API error:", err);
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
