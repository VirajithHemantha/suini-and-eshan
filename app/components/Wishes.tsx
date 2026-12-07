"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { C, F, invitation as inv } from "../data";
import { submitToSheet } from "../lib/submit";
import { Reveal, SectionTitle } from "./ui";

const label = "text-[0.68rem] uppercase tracking-[0.18em]";
const fieldStyle = { fontFamily: F.body, background: C.bg, border: "1px solid rgba(199, 162, 75, 0.45)", borderRadius: 10, color: C.ink };

/** Collects wishes for the couple. They go straight to the sheet and are never shown on the site. */
export default function Wishes({ guest }: { guest?: string }) {
  const [name, setName] = useState(guest ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!name.trim()) return setError("Please enter your name.");
    if (!message.trim()) return setError("Please write a few words for the couple.");
    setError("");
    setSending(true);
    const err = await submitToSheet({ type: "wish", name: name.trim(), message: message.trim(), invitedAs: guest });
    setSending(false);
    if (err) return setError(err);
    setSent(true);
  };

  return (
    <section id="wishes" className="mx-auto max-w-6xl px-6 py-16 sm:px-7 sm:py-24">
      <SectionTitle eyebrow="Leave a note" first="SEND YOUR" accent="WISHES" />
      <Reveal className="mx-auto -mt-6 max-w-xl">
        <p className="mb-8 text-center" style={{ color: C.muted }}>
          Share a blessing or a few kind words for {inv.bride} &amp; {inv.groom}.
        </p>
        <form onSubmit={submit} className="rounded-[22px] px-6 py-8 sm:px-10" style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)", boxShadow: "0 30px 60px -40px rgba(70,40,30,0.4)" }}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3 py-4 text-center">
                <Heart className="h-9 w-9 fill-current" style={{ color: C.gold }} aria-hidden />
                <p style={{ fontFamily: F.script, color: C.green, fontSize: "2.1rem", lineHeight: 1 }}>Thank you for your wishes</p>
                <p style={{ color: C.muted }}>Your message has been sent to the couple with love.</p>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0 }}>
                <div className="mb-5 flex flex-col gap-1.5">
                  <label htmlFor="wish-name" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                    Your name
                  </label>
                  <input id="wish-name" type="text" required maxLength={100} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 focus:outline-none" style={fieldStyle} />
                </div>
                <div className="mb-5 flex flex-col gap-1.5">
                  <label htmlFor="wish-msg" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                    Your wishes
                  </label>
                  <textarea
                    id="wish-msg"
                    required
                    rows={4}
                    maxLength={1000}
                    placeholder="Write your wishes for the couple…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-y px-4 py-3 focus:outline-none"
                    style={fieldStyle}
                  />
                </div>
                {error && (
                  <p className="mb-4 text-center text-sm" style={{ color: "#a0453a" }} role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[0.8rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-70"
                  style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#587261,#3E5341)", color: C.cream, boxShadow: "0 14px 30px -12px rgba(47,65,55,0.55)" }}
                >
                  {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />}
                  {sending ? "Sending…" : "Send wishes"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </Reveal>
    </section>
  );
}
