export type Submission =
  | { type: "rsvp"; name: string; attending: boolean; guests: number; invitedAs?: string }
  | { type: "wish"; name: string; message: string; invitedAs?: string };

/** Sends an RSVP or wish to /api/submit. Resolves to an error message, or null on success. */
export async function submitToSheet(data: Submission): Promise<string | null> {
  try {
    const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const json = await res.json().catch(() => null);
    return res.ok && json?.ok ? null : json?.error || "Something went wrong. Please try again.";
  } catch {
    return "No connection. Please check your internet and try again.";
  }
}
