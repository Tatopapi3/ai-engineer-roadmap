# AI Engineer Roadmap

**A build-first path to becoming an AI Engineer: 14 weeks, 9 phases, one focused task a day, and a checkpoint at the end of every phase.**

> **This roadmap now lives inside VibePath, with a page per lesson, saved progress and the VibePath tutor as your coach:**
> **<https://vibepath-olive.vercel.app/roadmap>**
> New lessons and the upcoming AI Product Engineer roadmap are added there. This repository is the original standalone version and is kept for reference.

## What is in it

- **14 weeks, 9 phases**: Foundations, LLMs & RAG, Agents & Orchestration, Ops & Evaluation, Safety & Ethics, ML/DL Foundations, Signal Project, Resume & Interviews, Get Hired.
- **70 lessons and 10 checkpoints.** Each lesson has a short task, a full explanation with code, curated resources and an interview tip.
- **A coach on every lesson** (this standalone version): explain it simply, quiz you with one interview question, or suggest something to build. It is grounded in the lesson itself and rate limited per IP.

## Run the standalone version

```bash
cp .env.example .env.local   # set ANTHROPIC_API_KEY for the coach
npm install
npm run dev                  # http://localhost:3000
```

Optional: `ANTHROPIC_MODEL` (default `claude-haiku-5-5`).

## Structure

```
data/roadmap.ts           all weeks, days, lessons, resources and interview tips
app/page.tsx              the 7-day week grid and the lesson drawer
app/api/coach/route.ts    the grounded coach (Claude, rate limited)
components/CoachChat.tsx  the chat inside each lesson
```

## Tech

Next.js 16, React 19, TypeScript, Tailwind CSS 4, `react-markdown`, Anthropic SDK.

Built by Juan Fernandez, AI Product Engineer · [Portfolio](https://juanfernandez-portfolio.vercel.app) · [VibePath](https://vibepath-olive.vercel.app)
