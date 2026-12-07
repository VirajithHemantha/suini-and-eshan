"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Link2, MessageSquareText } from "lucide-react";
import { useEffect, useState } from "react";
import { C, F, displayName, invitation as inv, PREFIXES, type Prefix } from "../data";

const field = "w-full rounded-xl px-4 py-3 text-base focus:outline-none focus-visible:ring-2";
const fieldStyle = { fontFamily: F.body, background: C.bg, border: "1px solid rgba(199, 162, 75, 0.45)", color: C.ink, ["--tw-ring-color" as string]: "rgba(199, 162, 75, 0.6)" };
const labelCls = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.18em]";

function buildMessage(name: string, link: string) {
  return `Dear ${name} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${inv.groom} & ${inv.bride}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // fallback for non-secure contexts (e.g. opening the dev server over LAN)
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export default function AdminClient() {
  const [prefix, setPrefix] = useState<Prefix>("Mr.");
  const [name, setName] = useState("");
  const [result, setResult] = useState<{ link: string; message: string; name: string } | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const preview = displayName(prefix, name);

  // the generated link belongs to the inputs it was made from
  useEffect(() => {
    if (result && result.name !== preview) setResult(null);
  }, [preview, result]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(id);
  }, [toast]);

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preview) return setError("Please enter the guest name.");
    setError("");
    const link = `${window.location.origin}/${encodeURIComponent(preview)}`;
    setResult({ link, message: buildMessage(preview, link), name: preview });
  };

  const copy = async (text: string, msg: string) => setToast((await copyText(text)) ? msg : "Copy failed — please copy manually");

  return (
    <main className="min-h-screen px-5 py-10 sm:py-16" style={{ background: C.bg, color: C.ink, fontFamily: F.body }}>
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <p className="mb-2 text-[0.7rem] uppercase tracking-[0.34em]" style={{ fontFamily: F.sans, color: C.gold }}>
            Admin
          </p>
          <h1 style={{ fontFamily: F.deco, color: C.green, fontSize: "clamp(1.5rem,5vw,2.1rem)", letterSpacing: "0.05em" }}>
            {inv.bride} &amp; {inv.groom}
          </h1>
          <p style={{ color: C.muted }}>Invitation link generator</p>
        </header>

        <form onSubmit={generate} className="rounded-2xl p-6 sm:p-8" style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)", boxShadow: "0 24px 50px -36px rgba(70,40,30,0.45)" }}>
          <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
            <div>
              <label htmlFor="prefix" className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Prefix
              </label>
              <select id="prefix" value={prefix} onChange={(e) => setPrefix(e.target.value as Prefix)} className={field} style={fieldStyle}>
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="guest" className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Guest name
              </label>
              <input id="guest" type="text" placeholder="e.g. Sanjaya" value={name} onChange={(e) => setName(e.target.value)} className={field} style={fieldStyle} autoComplete="off" />
            </div>
          </div>

          <div className="mt-5 rounded-xl px-4 py-3" style={{ background: "rgba(74, 97, 81, 0.06)" }}>
            <p className="text-[0.66rem] uppercase tracking-[0.18em]" style={{ fontFamily: F.sans, color: C.muted }}>
              Greeting preview
            </p>
            <p className="mt-1 text-lg" style={{ color: preview ? C.green : C.muted }}>
              {preview ? `Dear ${preview} ❤️` : "Enter a guest name to preview"}
            </p>
          </div>

          {error && (
            <p className="mt-3 text-sm" style={{ color: "#a0453a" }} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5 active:scale-95"
            style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#587261,#3E5341)", color: C.cream }}
          >
            <Link2 className="h-4 w-4" aria-hidden /> Generate Link
          </button>

          <div className="mt-6">
            <p className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
              Generated link
            </p>
            <div className="break-all rounded-xl px-4 py-3 text-[0.95rem]" style={{ ...fieldStyle, color: result ? C.green : C.muted, minHeight: 48 }}>
              {result ? (
                <a href={result.link} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-4">
                  {result.link}
                </a>
              ) : (
                "Click “Generate Link” to create the invitation link"
              )}
            </div>
          </div>

          {result && (
            <div className="mt-5">
              <p className={labelCls} style={{ fontFamily: F.sans, color: C.gold }}>
                Message preview
              </p>
              <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-xl px-4 py-3 text-[0.92rem] leading-relaxed" style={{ ...fieldStyle, fontFamily: F.body }}>
                {result.message}
              </pre>
            </div>
          )}

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <CopyButton disabled={!result} onClick={() => result && copy(result.link, "Link copied!")} icon={<Copy className="h-4 w-4" aria-hidden />}>
              Copy Link Only
            </CopyButton>
            <CopyButton disabled={!result} onClick={() => result && copy(result.message, "Message copied!")} icon={<MessageSquareText className="h-4 w-4" aria-hidden />}>
              Copy Full Message
            </CopyButton>
          </div>
        </form>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm shadow-lg"
              style={{ fontFamily: F.sans, background: C.green, color: C.cream }}
            >
              <Check className="h-4 w-4" aria-hidden /> {toast}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

function CopyButton({ disabled, onClick, icon, children }: { disabled: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-full py-3 text-[0.74rem] font-semibold uppercase tracking-[0.16em] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
      style={{ fontFamily: F.sans, color: C.green, border: `1px solid ${C.gold}`, background: "transparent" }}
    >
      {icon}
      {children}
    </button>
  );
}
