"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CoachChat from "@/components/CoachChat";
import { roadmap, DAY_LABELS, type RoadmapDay, type RoadmapWeek } from "@/data/roadmap";

const PHASE_COLORS: Record<string, string> = {
  "Foundations":            "bg-violet-600",
  "LLMs & RAG":             "bg-blue-600",
  "Agents & Orchestration": "bg-cyan-600",
  "Ops & Evaluation":       "bg-emerald-600",
  "Safety & Ethics":        "bg-rose-600",
  "ML/DL Foundations":      "bg-amber-600",
  "Signal Project":         "bg-orange-600",
  "Resume & Interviews":    "bg-indigo-600",
  "Get Hired":              "bg-green-600",
};

const PHASE_LIGHT: Record<string, string> = {
  "Foundations":            "bg-violet-50 border-violet-200",
  "LLMs & RAG":             "bg-blue-50 border-blue-200",
  "Agents & Orchestration": "bg-cyan-50 border-cyan-200",
  "Ops & Evaluation":       "bg-emerald-50 border-emerald-200",
  "Safety & Ethics":        "bg-rose-50 border-rose-200",
  "ML/DL Foundations":      "bg-amber-50 border-amber-200",
  "Signal Project":         "bg-orange-50 border-orange-200",
  "Resume & Interviews":    "bg-indigo-50 border-indigo-200",
  "Get Hired":              "bg-green-50 border-green-200",
};

function DayCard({ d, dayLabel, phaseColor, phaseLight, onClick, i }: {
  d: RoadmapDay; dayLabel: string; phaseColor: string; phaseLight: string; onClick: () => void; i: number;
}) {
  const isRest = d.status === "rest";
  const isCheckpoint = d.status === "checkpoint";
  return (
    <button
      onClick={isRest ? undefined : onClick}
      disabled={isRest}
      style={{ "--i": i } as React.CSSProperties}
      className={`rise relative flex flex-col rounded-2xl border text-left transition-all duration-200 p-3 min-h-[110px] ${
        isRest ? "bg-gray-50 border-gray-100 cursor-default opacity-40"
               : `${phaseLight} border hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1 cursor-pointer`
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{dayLabel}</span>
        {!isRest && <span className={`w-2.5 h-2.5 rounded-full ${isCheckpoint ? "bg-pink-500" : phaseColor}`} />}
      </div>
      {!isRest && (
        <p className={`text-xs font-semibold leading-snug ${isCheckpoint ? "text-pink-700" : "text-gray-800"}`}>
          {d.title}
        </p>
      )}
      {isCheckpoint && <span className="mt-auto pt-2 text-[10px] font-bold text-pink-600 uppercase tracking-wider">✦ Checkpoint</span>}
      {!isRest && !isCheckpoint && <span className="mt-auto pt-1 text-gray-400 text-xs">→</span>}
    </button>
  );
}

function WeekRow({ week, onDayClick }: { week: RoadmapWeek; onDayClick: (d: RoadmapDay, weekNo: number) => void }) {
  const phaseColor = PHASE_COLORS[week.phase] ?? "bg-gray-600";
  const phaseLight = PHASE_LIGHT[week.phase] ?? "bg-gray-50 border-gray-200";
  return (
    <div className="mb-6">
      <div className="mb-3">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-[10px] font-bold uppercase tracking-widest text-white px-2 py-0.5 rounded-full ${phaseColor}`}>{week.phase}</span>
          <span className="text-xs text-gray-400">Week {week.week}</span>
        </div>
        <h2 className="text-sm font-bold text-gray-900">{week.theme}</h2>
        <p className="text-xs text-gray-500 mt-0.5">{week.goal}</p>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {week.days.map((d, i) => (
          <DayCard key={d.day} i={i} d={d} dayLabel={DAY_LABELS[d.day - 1]} phaseColor={phaseColor} phaseLight={phaseLight} onClick={() => onDayClick(d, week.week)} />
        ))}
      </div>
    </div>
  );
}

const mdComponents = {
  h1: ({ children }: { children?: React.ReactNode }) => <h3 className="text-base font-bold text-gray-900 mt-5 mb-2">{children}</h3>,
  h2: ({ children }: { children?: React.ReactNode }) => <h3 className="text-base font-bold text-gray-900 mt-5 mb-2">{children}</h3>,
  h3: ({ children }: { children?: React.ReactNode }) => <h4 className="text-sm font-bold text-gray-800 mt-4 mb-1">{children}</h4>,
  p: ({ children }: { children?: React.ReactNode }) => <p className="text-sm text-gray-700 leading-relaxed mb-3">{children}</p>,
  ul: ({ children }: { children?: React.ReactNode }) => <ul className="list-disc pl-5 mb-3 space-y-1">{children}</ul>,
  ol: ({ children }: { children?: React.ReactNode }) => <ol className="list-decimal pl-5 mb-3 space-y-1">{children}</ol>,
  li: ({ children }: { children?: React.ReactNode }) => <li className="text-sm text-gray-700 leading-relaxed">{children}</li>,
  strong: ({ children }: { children?: React.ReactNode }) => <strong className="font-semibold text-gray-900">{children}</strong>,
  code: ({ inline, children }: { inline?: boolean; children?: React.ReactNode }) =>
    inline
      ? <code className="bg-gray-100 text-violet-700 text-xs px-1.5 py-0.5 rounded font-mono">{children}</code>
      : <code className="block bg-gray-950 text-green-300 text-xs p-4 rounded-lg overflow-x-auto font-mono leading-relaxed whitespace-pre">{children}</code>,
  pre: ({ children }: { children?: React.ReactNode }) => <div className="mb-4 rounded-lg overflow-hidden">{children}</div>,
  blockquote: ({ children }: { children?: React.ReactNode }) => <blockquote className="border-l-4 border-violet-300 pl-4 italic text-gray-600 my-3">{children}</blockquote>,
};

function Drawer({ day, week, onClose }: { day: RoadmapDay | null; week: number; onClose: () => void }) {
  if (!day) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white h-full w-full max-w-lg shadow-2xl overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 glass border-b border-gray-100 px-6 py-4 flex items-center gap-3">
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded-lg hover:bg-gray-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          {day.status === "checkpoint" && (
            <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-pink-500 px-2 py-0.5 rounded-full">✦ Checkpoint</span>
          )}
          <h2 className="text-base font-bold text-gray-900 flex-1 truncate">{day.title}</h2>
        </div>

        {/* Body */}
        <div className="px-6 py-6 flex-1">
          {/* Description */}
          {day.description && (
            <p className="text-sm text-gray-500 bg-gray-50 rounded-lg px-4 py-3 mb-6 border border-gray-100 leading-relaxed">
              {day.description}
            </p>
          )}

          {/* Main content (markdown) */}
          {day.content && (
            <div className="mb-6">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
                {day.content}
              </ReactMarkdown>
            </div>
          )}

          {/* Resources */}
          {day.resources && day.resources.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Resources</h3>
              <div className="flex flex-col gap-2">
                {day.resources.map((r) => (
                  <a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg px-3 py-2.5 border border-blue-100 transition-all"
                  >
                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span className="group-hover:underline">{r.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Interview tip */}
          {day.interviewTip && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-amber-500">💡</span>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Interview Tip</span>
              </div>
              <p className="text-sm text-amber-900 leading-relaxed italic">{day.interviewTip}</p>
            </div>
          )}

          {day.status !== "rest" && <CoachChat week={week} day={day.day} />}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState<{ day: RoadmapDay; week: number } | null>(null);
  const phases = Array.from(new Set(roadmap.map((w) => w.phase)));
  return (
    <div className="min-h-screen">
      <div className="glass border-b border-white/70 px-6 py-5 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-extrabold tracking-tight gradient-text">AI Engineer Roadmap</h1>
            <p className="text-xs text-gray-500 mt-0.5">{roadmap.length} weeks · {roadmap.flatMap(w => w.days.filter(d => d.status === "checkpoint")).length} checkpoints · build-first</p>
          </div>
          <div className="flex gap-3 text-xs text-gray-500 items-center">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> Study</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-500 inline-block" /> Checkpoint</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-200 inline-block" /> Rest</span>
          </div>
        </div>
      </div>
      <div className="glass border-b border-white/70 px-6 py-2 sticky top-[61px] z-10">
        <div className="max-w-5xl mx-auto flex gap-2 overflow-x-auto pb-1">
          {phases.map((phase) => (
            <a key={phase} href={`#${phase.replace(/\s+/g, "-")}`} className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap text-white ${PHASE_COLORS[phase] ?? "bg-gray-500"}`}>
              {phase}
            </a>
          ))}
        </div>
      </div>
      <main className="max-w-5xl mx-auto px-6 py-8">
        <section className="rise mb-10 pt-4">
          <p className="inline-block text-[11px] font-bold uppercase tracking-widest text-violet-700 bg-violet-100/80 border border-violet-200 rounded-full px-3 py-1 mb-4">Build-first · {roadmap.length} weeks</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05] text-gray-900 max-w-3xl">
            From &ldquo;I can code&rdquo; to <span className="gradient-text">shipping production AI.</span>
          </h2>
          <p className="mt-4 text-base text-gray-500 max-w-2xl leading-relaxed">
            One focused task a day, a checkpoint at the end of each phase, and a coach on every lesson that quizzes you like an interviewer would. Click any day to open it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              [String(roadmap.length), "weeks"],
              [String(phases.length), "phases"],
              [String(roadmap.flatMap((w) => w.days).filter((d) => d.status !== "rest").length), "lessons"],
              [String(roadmap.flatMap((w) => w.days).filter((d) => d.status === "checkpoint").length), "checkpoints"],
            ].map(([n, l]) => (
              <div key={l} className="glass border border-white/80 shadow-sm rounded-2xl px-4 py-2.5">
                <span className="text-xl font-extrabold gradient-text tabular-nums">{n}</span>
                <span className="ml-2 text-xs font-medium text-gray-500">{l}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {DAY_LABELS.map((l) => (
            <div key={l} className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">{l}</div>
          ))}
        </div>
        {phases.map((phase) => (
          <div key={phase} id={phase.replace(/\s+/g, "-")} className="mb-10">
            <div className={`inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-lg ${PHASE_LIGHT[phase] ?? "bg-gray-50 border-gray-200"} border`}>
              <span className={`w-2 h-2 rounded-full ${PHASE_COLORS[phase]}`} />
              <span className="text-sm font-bold text-gray-700">{phase}</span>
            </div>
            {roadmap.filter((w) => w.phase === phase).map((week) => (
              <WeekRow key={week.week} week={week} onDayClick={(day, week) => setActive({ day, week })} />
            ))}
          </div>
        ))}
      </main>
      <Drawer day={active?.day ?? null} week={active?.week ?? 0} onClose={() => setActive(null)} />
    </div>
  );
}
