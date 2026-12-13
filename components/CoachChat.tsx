"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Turn {
  role: "user" | "assistant";
  content: string;
}

const STARTERS = [
  "Explain this like I'm new to it",
  "Quiz me with one interview question",
  "What should I build to practice this?",
];

export default function CoachChat({ week, day }: { week: number; day: number }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  // A new day starts a fresh conversation.
  useEffect(() => {
    setTurns([]);
    setInput("");
    setError("");
  }, [week, day]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [turns, busy]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: Turn[] = [...turns, { role: "user" as const, content }].slice(-10);
    // Keep the request valid: it must start on a user turn.
    while (next.length > 1 && next[0].role !== "user") next.shift();
    setTurns(next);
    setInput("");
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ week, day, messages: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setTurns([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mt-8 border-t border-gray-100 pt-6" aria-label="Ask the coach">
      <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Ask the coach</h3>
      <p className="text-xs text-gray-400 mb-3">Answers come from today&apos;s lesson. Your messages go to Claude and aren&apos;t stored.</p>

      {turns.length === 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {STARTERS.map((s) => (
            <button key={s} onClick={() => send(s)} disabled={busy} className="text-xs text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200 rounded-full px-3 py-1.5 transition-colors disabled:opacity-50">
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-3">
        {turns.map((t, i) =>
          t.role === "user" ? (
            <div key={i} className="ml-8 bg-violet-600 text-white text-sm rounded-2xl rounded-br-md px-4 py-2.5 whitespace-pre-wrap">{t.content}</div>
          ) : (
            <div key={i} className="mr-6 bg-gray-50 border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 text-sm text-gray-700 leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2 [&_li]:mb-1 [&_code]:bg-gray-200/70 [&_code]:px-1 [&_code]:rounded [&_code]:text-[12px] [&_strong]:text-gray-900">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{t.content}</ReactMarkdown>
            </div>
          )
        )}
        {busy && <div className="mr-6 text-xs text-gray-400 animate-pulse px-1">Coach is thinking…</div>}
        {error && <p className="text-xs text-red-500" role="alert">{error}</p>}
        <div ref={endRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={1500}
          placeholder="Ask about this lesson…"
          className="flex-1 min-w-0 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
        />
        <button type="submit" disabled={busy || !input.trim()} className="flex-shrink-0 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold px-4 rounded-xl transition-colors">
          Send
        </button>
      </form>
    </section>
  );
}
