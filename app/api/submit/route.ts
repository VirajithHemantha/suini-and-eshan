import { NextResponse } from "next/server";
import { invitation as inv } from "../../data";

// Forwards RSVPs and wishes to the Google Apps Script web app (see google-apps-script/Code.gs).
// The GOOGLE_SCRIPT_URL environment variable overrides the built-in URL below.
const SCRIPT_URL =
  process.env.GOOGLE_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbxalQqw7wDhX8li5tO2esQCrgtj6DsNOFYDKV8I7ZPmsjybhTTdi2WSJ2gepsxqD46Reg/exec";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request", 400);
  }

  const name = text(body.name, 100);
  const invitedAs = text(body.invitedAs, 100);
  if (!name) return fail("Please enter your name.", 400);

  let payload: Record<string, unknown>;
  if (body.type === "rsvp") {
    if (typeof body.attending !== "boolean") return fail("Please let us know if you can attend.", 400);
    const guests = body.attending ? Math.min(inv.maxGuests, Math.max(1, Math.round(Number(body.guests) || 1))) : 0;
    payload = { sheet: "RSVP", type: "rsvp", name, attending: body.attending, guests, invitedAs };
  } else if (body.type === "wish") {
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
    if (!message) return fail("Please write a wish.", 400);
    payload = { sheet: "WISHES", type: "wish", name, message, invitedAs };
  } else {
    return fail("Unknown submission type", 400);
  }

  try {
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) return fail("Could not save your response. Please try again.", 502);
    return NextResponse.json({ ok: true });
  } catch {
    return fail("Could not reach the server. Please try again.", 502);
  }
}
