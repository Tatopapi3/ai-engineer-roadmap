import Anthropic from "@anthropic-ai/sdk";
import { roadmap } from "@/data/roadmap";
import { clientIp, rateLimit, readJsonObject, tooManyRequests } from "@/lib/apiGuard";

export const maxDuration = 30;

// Small, fast model: this is a short back-and-forth next to a lesson.
const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-haiku-5-5";
const MAX_TURNS = 10;
const MAX_CHARS = 1500;

let client: Anthropic | null = null;

interface Turn {
  role: "user" | "assistant";
  content: string;
}

function parseTurns(input: unknown): Turn[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_TURNS) return null;
  const turns: Turn[] = [];
  for (const m of input) {
    const role = (m as Turn)?.role;
    const content = (m as Turn)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) return null;
    turns.push({ role, content: text });
  }
  // The API requires the conversation to start with, and end on, a user turn.
  if (turns[0].role !== "user" || turns[turns.length - 1].role !== "user") return null;
  return turns;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "The coach isn't configured on this deployment." }, { status: 503 });
  }

  const limited = rateLimit(`coach:${clientIp(req)}`, 40, 60 * 60 * 1000);
  if (!limited.ok) return tooManyRequests(limited.retryAfterSec);

  const body = await readJsonObject(req);
  const weekNo = Number(body?.week);
  const dayNo = Number(body?.day);
  const turns = parseTurns(body?.messages);
  const week = roadmap.find((w) => w.week === weekNo);
  const day = week?.days.find((d) => d.day === dayNo);
  if (!week || !day || !turns) {
    return Response.json({ error: "That request didn't look right. Reopen the day and try again." }, { status: 400 });
  }

  // The lesson itself is the grounding: the model answers from what this day teaches.
  const lesson = [
    `Week ${week.week} (${week.phase}): ${week.theme}. Goal: ${week.goal}`,
    `Today: ${day.title}`,
    day.description ? `Task: ${day.description}` : "",
    day.content ? `Lesson:\n${day.content.slice(0, 6000)}` : "",
    day.interviewTip ? `Interview tip given to the learner: ${day.interviewTip}` : "",
  ].filter(Boolean).join("\n\n");

  const system = `You are the coach inside a 14-week AI Engineer roadmap. The learner has the lesson below open and is asking about it.

Stay grounded in the lesson. If they ask something outside it, answer briefly and point back to today's topic. Never invent links, libraries or version numbers; if you aren't sure, say so.
Be direct and concrete, like a good senior teammate: short paragraphs, a tiny code snippet when it helps, one next step rather than a list of ten.
If they ask to be quizzed, ask exactly ONE interview-style question about today's topic and wait for their answer. When they answer, say what was right, what was missing, and what a strong answer sounds like in two or three sentences.
Keep replies under about 180 words unless they ask for depth.

--- LESSON ---
${lesson}`;

  try {
    client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const response = await client.messages.create({ model: MODEL, max_tokens: 700, system, messages: turns });
    const reply = response.content.filter((b) => b.type === "text").map((b) => (b.type === "text" ? b.text : "")).join("").trim();
    if (!reply) return Response.json({ error: "The coach had nothing to say. Try rephrasing." }, { status: 502 });
    return Response.json({ reply });
  } catch (err) {
    console.error("coach failed:", err instanceof Error ? err.message : err);
    return Response.json({ error: "The coach is unavailable right now. Try again shortly." }, { status: 502 });
  }
}
