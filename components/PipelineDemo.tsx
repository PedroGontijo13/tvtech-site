"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { tintCity } from "@/lib/site";

type Msg = { from: "bot" | "me"; text: string };
type Col = "new" | "talk" | "won";

const QUESTIONS = [
  { text: "Hi Carlos, thanks for asking about brake pads. Which car is it for?", chips: ["VW Gol 2015", "Toyota Corolla 2020", "Another car"] },
  { text: "Got it. Front pads, rear pads or both?", chips: ["Front", "Rear", "Both"] },
];
const CLOSING = "Perfect. A seller will confirm price and pickup in a few minutes.";

const COLS: { id: Col; label: string }[] = [
  { id: "new", label: "New" },
  { id: "talk", label: "In conversation" },
  { id: "won", label: "Won" },
];

export default function PipelineDemo() {
  const [flipped, setFlipped] = useState(false);
  const [col, setCol] = useState<Col | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [step, setStep] = useState(0); // 0,1 = questions pending, 2 = chat finished
  const [answers, setAnswers] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const timers = useRef<number[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => () => { clearTimers(); tintCity(null); }, [clearTimers]);

  // keep the chat scrolled to the newest message (inside the log only, never the page)
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  const botSays = useCallback((text: string, delay = 850) => {
    setTyping(true);
    later(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text }]);
    }, delay);
  }, [later]);

  const sendLead = () => {
    if (flipped) return;
    setFlipped(true);
    tintCity("#22d3ee");
    later(() => setCol("new"), 650);
    later(() => botSays(QUESTIONS[0].text, 900), 1500);
  };

  const answer = (text: string) => {
    const clean = text.trim();
    if (!clean || typing || step > 1) return;
    setMsgs((m) => [...m, { from: "me", text: clean }]);
    setAnswers((a) => [...a, clean]);
    setDraft("");
    if (step === 0) {
      setStep(1);
      botSays(QUESTIONS[1].text);
    } else {
      setStep(2);
      botSays(CLOSING);
      later(() => { setCol("talk"); tintCity("#ff2bd6"); }, 1000);
    }
  };

  const closeDeal = () => {
    setCol("won");
    tintCity("#00ff88");
  };

  const reset = () => {
    clearTimers();
    setFlipped(false); setCol(null); setMsgs([]); setTyping(false);
    setStep(0); setAnswers([]); setDraft("");
    tintCity(null);
  };

  const chips = !typing && step <= 1 && msgs.length > 0 && msgs[msgs.length - 1].from === "bot" ? QUESTIONS[step].chips : [];
  const summary = answers.length === 2 ? `${answers[0]} · ${answers[1]} pads` : answers[0] ?? null;

  return (
    <section id="demo" className="max-w-6xl mx-auto px-6 py-24 md:py-36">
      <div className="max-w-2xl mb-12 bg-background/70 p-5 -ml-5 [text-shadow:0_2px_16px_#000]">
        <h2 className="m-0 font-heading font-black uppercase tracking-[0.04em] text-[clamp(30px,5vw,60px)] leading-[1.02] text-accent">
          One funnel, from click to closed deal
        </h2>
        <p className="mt-5 text-base leading-[1.75] text-foreground/85 max-w-[58ch]">
          A visitor asks for a quote. The lead lands in a CRM. A WhatsApp bot answers in seconds. It is one example of the
          funnels we design and build, and you can run it here.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] items-start">
        {/* ---------- flipping card: site <-> CRM ---------- */}
        <div className="[perspective:1600px]">
          <div
            className={`relative h-[500px] [transform-style:preserve-3d] transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] ${
              flipped ? "[transform:rotateY(180deg)]" : ""
            }`}
          >
            {/* front: the client's website */}
            <div
              className="absolute inset-0 [backface-visibility:hidden] chamfer bg-card border border-border flex flex-col"
              aria-hidden={flipped}
              {...(flipped ? ({ inert: "" } as object) : {})}
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-background/80">
                <span className="w-2.5 h-2.5 rounded-full bg-destructive" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffcc00]" />
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span className="ml-3 flex-1 truncate font-label text-xs text-foreground/60">illustrative client website</span>
              </div>
              <div className="flex-1 p-6 sm:p-10 flex flex-col justify-center gap-6 bg-[radial-gradient(ellipse_at_80%_0%,rgba(34,211,238,.12),transparent_60%)]">
                <span className="font-heading font-bold text-sm tracking-widest uppercase text-accentTertiary">Brake Parts Store</span>
                <h3 className="m-0 font-heading font-black uppercase leading-[1.05] text-[clamp(26px,4vw,46px)]">
                  Brake pads,<br />ready for pickup today
                </h3>
                <p className="m-0 text-sm text-foreground/70 max-w-[42ch]">
                  Tell us your car and we reply on WhatsApp in a few seconds.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={sendLead}
                    className="chamfer-sm bg-accent text-background font-heading font-bold uppercase tracking-widest text-sm px-8 py-4 transition-transform hover:-translate-y-0.5 [animation:hintPulse_2.2s_ease-out_infinite]"
                  >
                    Request a quote
                  </button>
                  <p className="mt-3 text-xs text-foreground/60">Click it. This is what a visitor would do.</p>
                </div>
              </div>
            </div>

            {/* back: the CRM */}
            <div
              className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] chamfer bg-card border border-border flex flex-col"
              aria-hidden={!flipped}
              {...(!flipped ? ({ inert: "" } as object) : {})}
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-background/80">
                <span className="font-heading font-bold text-sm tracking-widest uppercase">CRM · Leads</span>
                <span className="font-label text-xs text-foreground/60">illustrative data</span>
                <button type="button" onClick={reset} className="font-label text-xs text-accentTertiary hover:text-accent underline underline-offset-4">
                  Replay
                </button>
              </div>
              <div className="flex-1 grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-4 overflow-hidden">
                {COLS.map((c) => (
                  <div key={c.id} className={`flex flex-col gap-2 p-2 sm:p-3 border ${c.id === "won" && col === "won" ? "border-accent" : "border-border"} bg-background/60 transition-colors`}>
                    <h3 className="m-0 font-label text-[11px] sm:text-xs uppercase tracking-wide text-foreground/60">{c.label}</h3>
                    {col === c.id && (
                      <div
                        key={c.id}
                        className="border border-accentSecondary bg-muted p-2 sm:p-3 flex flex-col gap-1.5 [animation:leadDrop_.7s_cubic-bezier(.16,1,.3,1)_both]"
                      >
                        <strong className="font-heading text-xs sm:text-sm">Carlos M.</strong>
                        <span className="font-label text-[11px] sm:text-xs text-foreground/70">Brake pads · via website</span>
                        {summary && <span className="font-label text-[11px] sm:text-xs text-accentTertiary">{summary}</span>}
                        {c.id === "talk" && (
                          <button
                            type="button"
                            onClick={closeDeal}
                            className="mt-1 chamfer-sm bg-accent text-background font-heading font-bold uppercase tracking-wide text-[11px] px-2 py-2"
                          >
                            Close deal
                          </button>
                        )}
                        {c.id === "won" && <span className="font-heading font-bold text-xs text-accent">Deal closed</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- the WhatsApp-style bot ---------- */}
        <div className={`chamfer bg-card border border-border flex flex-col h-[500px] transition-opacity duration-500 ${flipped ? "opacity-100" : "opacity-45"}`}>
          <div className="px-4 py-3 border-b border-border bg-background/80 flex items-center justify-between gap-3">
            <span className="font-heading font-bold text-sm tracking-wide uppercase">WhatsApp assistant</span>
            <span className="font-label text-xs text-foreground/60">illustrative</span>
          </div>
          <div ref={logRef} role="log" aria-live="polite" className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {msgs.length === 0 && !typing && (
              <p className="m-auto text-center text-sm text-foreground/60 max-w-[26ch]">
                {flipped ? "The lead just arrived. The bot is getting ready…" : "Waiting for a lead. Click “Request a quote” on the site."}
              </p>
            )}
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed [animation:msgIn_.35s_ease-out_both] ${
                  m.from === "bot" ? "self-start bg-muted text-foreground" : "self-end bg-accent text-background"
                }`}
              >
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="self-start bg-muted px-3.5 py-3 flex gap-1.5" aria-label="Assistant is typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="w-1.5 h-1.5 rounded-full bg-foreground/80 [animation:typingDot_1s_infinite]" style={{ animationDelay: `${d * 0.15}s` }} />
                ))}
              </div>
            )}
          </div>
          <div className="border-t border-border p-3 flex flex-col gap-2.5">
            {chips.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => answer(c)}
                    className="chamfer-sm border border-accentTertiary text-accentTertiary hover:bg-accentTertiary hover:text-background text-xs px-3 py-1.5 font-label transition-colors"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
            <form onSubmit={(e) => { e.preventDefault(); answer(draft); }} className="flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                disabled={!flipped || step > 1 || typing || msgs.length === 0}
                placeholder={step > 1 ? "Conversation handed to a seller" : "Type your answer…"}
                aria-label="Reply to the assistant"
                className="flex-1 min-w-0 bg-background border border-border px-3 py-2 text-sm text-foreground placeholder:text-foreground/40 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!draft.trim() || typing || step > 1}
                className="chamfer-sm bg-accent text-background font-heading font-bold uppercase text-xs tracking-wide px-4 disabled:opacity-40"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
      <p className="mt-6 text-xs text-foreground/60">Illustrative demo with synthetic data. Every real funnel starts from the client's own numbers and process.</p>
    </section>
  );
}
