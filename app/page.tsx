"use client";

import { useState } from "react";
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

function DayCard({ d, dayLabel, phaseColor, phaseLight, onClick }: {
  d: RoadmapDay; dayLabel: string; phaseColor: string; phaseLight: string; onClick: () => void;
}) {
  const isRest = d.status === "rest";
  const isCheckpoint = d.status === "checkpoint";
  return (
    <button
      onClick={isRest ? undefined : onClick}
      disabled={isRest}
      className={`relative flex flex-col rounded-xl border text-left transition-all p-3 min-h-[110px] ${
        isRest ? "bg-gray-50 border-gray-100 cursor-default opacity-40"
               : `${phaseLight} border hover:shadow-md hover:-translate-y-0.5 cursor-pointer`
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

function WeekRow({ week, onDayClick }: { week: RoadmapWeek; onDayClick: (d: RoadmapDay) => void }) {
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
        {week.days.map((d) => (
          <DayCard key={d.day} d={d} dayLabel={DAY_LABELS[d.day - 1]} phaseColor={phaseColor} phaseLight={phaseLight} onClick={() => onDayClick(d)} />
        ))}
      </div>
    </div>
  );
}

function Drawer({ day, onClose }: { day: RoadmapDay | null; onClose: () => void }) {
  if (!day) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/20" onClick={onClose}>
      <div className="bg-white h-full w-full max-w-md shadow-2xl p-8 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-sm mb-6">← Back</button>
        {day.status === "checkpoint" && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-pink-500 px-2 py-0.5 rounded-full block w-fit mb-4">✦ Checkpoint</span>
        )}
        <h2 className="text-xl font-bold text-gray-900 mb-3">{day.title}</h2>
        {day.description && <p className="text-gray-600 leading-relaxed mb-6">{day.description}</p>}
        {day.link && (
          <a href={day.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
            Resource →
          </a>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeDay, setActiveDay] = useState<RoadmapDay | null>(null);
  const phases = Array.from(new Set(roadmap.map((w) => w.phase)));
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-5 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">AI Engineer Roadmap</h1>
            <p className="text-xs text-gray-500 mt-0.5">{roadmap.length} weeks · {roadmap.flatMap(w => w.days.filter(d => d.status === "checkpoint")).length} checkpoints · build-first</p>
          </div>
          <div className="flex gap-3 text-xs text-gray-500 items-center">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> Study</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-500 inline-block" /> Checkpoint</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-200 inline-block" /> Rest</span>
          </div>
        </div>
      </div>
      <div className="bg-white border-b border-gray-100 px-6 py-2 sticky top-[61px] z-10">
        <div className="max-w-5xl mx-auto flex gap-2 overflow-x-auto pb-1">
          {phases.map((phase) => (
            <a key={phase} href={`#${phase.replace(/\s+/g, "-")}`} className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap text-white ${PHASE_COLORS[phase] ?? "bg-gray-500"}`}>
              {phase}
            </a>
          ))}
        </div>
      </div>
      <main className="max-w-5xl mx-auto px-6 py-8">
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
              <WeekRow key={week.week} week={week} onDayClick={setActiveDay} />
            ))}
          </div>
        ))}
      </main>
      <Drawer day={activeDay} onClose={() => setActiveDay(null)} />
    </div>
  );
}
