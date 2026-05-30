export type DayStatus = "content" | "checkpoint" | "rest";

export interface RoadmapDay {
  day: number;
  status: DayStatus;
  title: string;
  description?: string;
  link?: string;
}

export interface RoadmapWeek {
  week: number;
  phase: string;
  theme: string;
  goal: string;
  completed?: boolean;
  days: RoadmapDay[];
}

export const roadmap: RoadmapWeek[] = [
  {
    week: 1,
    phase: "Foundations",
    theme: "Orientation & Setup",
    goal: "Know the target and have a working toolkit + first Claude API call.",
    days: [
      { day: 1, status: "content", title: "What an AI Engineer does", description: "Read the role. Map AIE vs ML Engineer vs SWE. Write your 3–9 month target." },
      { day: 2, status: "content", title: "Set up your toolkit", description: "Python env + repo. Get an Anthropic API key and a Supabase project running.", link: "https://docs.claude.com" },
      { day: 3, status: "content", title: "Python speedrun", description: "async/await, type hints, virtualenvs, httpx, reading API docs. Skip if solid." },
      { day: 4, status: "content", title: "Prompt engineering basics", description: "System vs user, structured JSON output, few-shot. Treat prompts as code." },
      { day: 5, status: "checkpoint", title: "First Claude API call", description: "Ship a script that calls the API and returns clean, parsed JSON. Commit it." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 2,
    phase: "LLMs & RAG",
    theme: "Embeddings & Vector DBs",
    goal: "Turn text into vectors and store + query them in Supabase/pgvector.",
    days: [
      { day: 1, status: "content", title: "Embeddings", description: "Embed 20 sentences, compute cosine similarity, print closest pairs." },
      { day: 2, status: "content", title: "Why cosine, choosing a model", description: "What the dimensions mean. Pick a model: dimension, cost, speed." },
      { day: 3, status: "content", title: "Vector databases", description: "Create a documents table in Supabase with a vector column + index.", link: "https://github.com/pgvector/pgvector" },
      { day: 4, status: "content", title: "Insert & query top-k", description: "Load embedded sentences. Query nearest neighbors by similarity." },
      { day: 5, status: "content", title: "Metadata filtering", description: "Filter retrieval by metadata so you never pull across the wrong doc/tenant." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 3,
    phase: "LLMs & RAG",
    theme: "Search & Chunking",
    goal: "A semantic search endpoint, and a chunking strategy you can defend.",
    days: [
      { day: 1, status: "content", title: "Semantic search", description: "FastAPI /search endpoint: query in → top-k passages out with scores." },
      { day: 2, status: "content", title: "Hybrid search & re-ranking", description: "Semantic + keyword. Add a re-ranker and see why it beats raw vector order." },
      { day: 3, status: "content", title: "Chunking strategies", description: "Fixed vs sentence vs recursive vs semantic. Overlap and why size matters." },
      { day: 4, status: "content", title: "Compare chunking", description: "Chunk one real doc three ways. Retrieve the same query. Pick a winner, say why." },
      { day: 5, status: "checkpoint", title: "Search endpoint live", description: "Working /search over real docs with scores. Commit it." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 4,
    phase: "LLMs & RAG",
    theme: "Build Your First RAG",
    goal: "A working RAG app over your own data — Signal Project #1.",
    days: [
      { day: 1, status: "content", title: "Simple RAG", description: "Retrieve → stuff into prompt → answer grounded, with citations." },
      { day: 2, status: "content", title: "Streamlit UI", description: "Wrap a chat UI on top of your /ask endpoint." },
      { day: 3, status: "content", title: "Advanced RAG", description: "Add query rewriting + re-ranking. Handle 'answer not in docs' gracefully." },
      { day: 4, status: "content", title: "Polish & README", description: "Document your chunking choice and one tradeoff. Deploy it." },
      { day: 5, status: "checkpoint", title: "RAG over real data (Signal #1)", description: "Live app that answers questions grounded in your docs, with citations. Commit + deploy." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 5,
    phase: "Agents & Orchestration",
    theme: "Tool Use & Reasoning Loops",
    goal: "An agent that uses tools and reasons in a loop you wrote yourself.",
    days: [
      { day: 1, status: "content", title: "Tool use", description: "Give Claude 2 tools. Make it pick the right one (request → tool_use → tool_result)." },
      { day: 2, status: "content", title: "Handle bad tool calls", description: "What happens with bad arguments? Add validation and graceful failure." },
      { day: 3, status: "content", title: "Reasoning loops", description: "Write the loop by hand: think → act → observe → repeat. Cap iterations." },
      { day: 4, status: "content", title: "Wire in your RAG retriever", description: "Make one of the agent's tools your Week 4 RAG retriever." },
      { day: 5, status: "content", title: "Try a framework", description: "Rebuild your loop in LangGraph/Agent SDK. Note what got easier and what got opaque." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 6,
    phase: "Agents & Orchestration",
    theme: "Multi-Agent Workflows",
    goal: "A 2-agent system + a tool-using agent checkpoint you can demo.",
    days: [
      { day: 1, status: "content", title: "Agentic frameworks deep dive", description: "State, memory, retries, branching. When a framework helps vs hides." },
      { day: 2, status: "content", title: "Multi-agent patterns", description: "Pipeline, supervisor/worker, debate. Cost and latency tradeoffs." },
      { day: 3, status: "content", title: "Build: researcher + writer", description: "Researcher gathers context via RAG; writer produces the answer." },
      { day: 4, status: "content", title: "Logging every step", description: "Log each think/act/observe step so you can debug and later evaluate." },
      { day: 5, status: "checkpoint", title: "Tool-using agent (Signal #2)", description: "2+ tools, reasoning loop, step logging, README with failure mode. Commit + deploy." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 7,
    phase: "Ops & Evaluation",
    theme: "Evaluation",
    goal: "A real eval set with a score you can improve. No more vibes.",
    days: [
      { day: 1, status: "content", title: "Eval sets", description: "Build a 15–20 case eval for your RAG app. Fixed inputs + expected behavior." },
      { day: 2, status: "content", title: "LLM-as-judge", description: "Score faithfulness + relevance with Claude. Get a number. Change one thing. Re-score." },
      { day: 3, status: "content", title: "RAG-specific metrics", description: "Retrieval recall, groundedness, answer relevance. What each one catches." },
      { day: 4, status: "content", title: "Regression testing", description: "Did my prompt change make things worse? Wire evals into your dev loop." },
      { day: 5, status: "content", title: "Optimization basics", description: "Measure tokens + latency + cost per request. Know your baseline." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 8,
    phase: "Ops & Evaluation",
    theme: "Optimize, Fine-tune & HITL",
    goal: "Cut cost/latency 30% without dropping eval score. Ship the eval dashboard.",
    days: [
      { day: 1, status: "content", title: "Optimization moves", description: "Caching, batching, streaming, routing. The quality/latency/cost tradeoff." },
      { day: 2, status: "content", title: "Fine-tuning (when & why)", description: "Fine-tuning = behavior/format, not knowledge (that's RAG). Write the decision doc." },
      { day: 3, status: "content", title: "Human-in-the-loop", description: "Confidence, escalation, 'I don't know.' Design for being wrong." },
      { day: 4, status: "content", title: "Feedback capture", description: "Thumbs up/down + why. One bad rating → one new eval case." },
      { day: 5, status: "checkpoint", title: "Eval harness + dashboard (Signal #3)", description: "Reusable eval harness, cost/latency tracking, Streamlit dashboard. Commit." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 9,
    phase: "Safety & Ethics",
    theme: "Bias, Privacy & Prompt Injection",
    goal: "A hardened endpoint with a real threat model you can explain.",
    days: [
      { day: 1, status: "content", title: "Bias and fairness", description: "Add 5 bias-probing cases to your eval set. Document findings honestly." },
      { day: 2, status: "content", title: "Security and privacy", description: "Audit: where do secrets live? What PII flows to the model? Redact and fix." },
      { day: 3, status: "content", title: "Prompt injection", description: "Plant a malicious instruction in a RAG doc. Watch the agent obey it." },
      { day: 4, status: "content", title: "Add defenses", description: "System/data separation, input/output filtering, least-privilege tools." },
      { day: 5, status: "checkpoint", title: "Hardened endpoint (Signal #4)", description: "Secrets in env, PII redaction, injection defense, injection test in eval set. Commit." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 10,
    phase: "ML/DL Foundations",
    theme: "The Edge",
    goal: "Enough ML intuition to stop being a shallow API gluer.",
    days: [
      { day: 1, status: "content", title: "Intro to ML", description: "Supervised vs unsupervised vs RL. Training vs inference. Loss, gradient descent." },
      { day: 2, status: "content", title: "Intuitive math", description: "Vectors, dot products, matrix multiply. Why embeddings + cosine similarity work." },
      { day: 3, status: "content", title: "Cosine similarity from scratch", description: "Implement it with no libraries. Connect it back to your Module 1 RAG." },
      { day: 4, status: "content", title: "Transformer intuition", description: "Attention in one sentence. Context length, tokens, why context quality matters." },
      { day: 5, status: "checkpoint", title: "From-scratch mini-model (Signal #5)", description: "Logistic regression or 2-layer net in NumPy. README connects it to your LLM work." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 11,
    phase: "Signal Project",
    theme: "Target & Ideate",
    goal: "A shortlist of companies, a real problem, and a verified project idea.",
    days: [
      { day: 1, status: "content", title: "Target companies", description: "Pick 10–20 companies. Note what they build and their likely AI problems." },
      { day: 2, status: "content", title: "Target problems", description: "Start from problems worth solving, not from cool tech." },
      { day: 3, status: "content", title: "Market research", description: "What exists? Where does it fall short? What angle only you see?" },
      { day: 4, status: "content", title: "Ideation", description: "Generate 5–10 ideas. Problem, user, why AI, what makes it interesting." },
      { day: 5, status: "content", title: "Idea verification", description: "Pressure-test top 2–3. Talk to 3–5 potential users before building." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 12,
    phase: "Signal Project",
    theme: "Build & Launch",
    goal: "A live, deployed Signal Project with a great README and a 60-second pitch.",
    days: [
      { day: 1, status: "content", title: "Ship the ugly v1", description: "Speed to result. Working > perfect. Use RAG + agent + evals from earlier modules." },
      { day: 2, status: "content", title: "Write tests/evals", description: "Claim 'it works' with evidence, not vibes." },
      { day: 3, status: "content", title: "Polish README", description: "Problem, demo, architecture, key decisions and tradeoffs. 30-second test." },
      { day: 4, status: "content", title: "Write it up", description: "A post, thread, or short demo video. Problem → solution → how." },
      { day: 5, status: "checkpoint", title: "Signal Project live 🚀", description: "Deployed, public, great README, writeup done. Put it on your portfolio." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 13,
    phase: "Resume & Interviews",
    theme: "Materials & Mock Interviews",
    goal: "A resume that passes the 6-second scan and answers you can give cold.",
    days: [
      { day: 1, status: "content", title: "Transform your experience", description: "Reframe your past as relevant. Map every prior skill to what AI engineers do." },
      { day: 2, status: "content", title: "Add your projects", description: "Signal Project at top. Checkpoint apps as supporting evidence. Impact + live link." },
      { day: 3, status: "content", title: "Verification", description: "Could a stranger reproduce your claims from your GitHub/links?" },
      { day: 4, status: "content", title: "15 concept answers", description: "Write your answers to the 15 most likely AIE concept questions. Plain words." },
      { day: 5, status: "checkpoint", title: "Mock interview pass", description: "Explain every project and every Module 1–10 concept without notes. Cold." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
  {
    week: 14,
    phase: "Get Hired",
    theme: "Applications & Offer",
    goal: "A live application tracker and a signed offer you negotiated.",
    days: [
      { day: 1, status: "content", title: "Application strategy", description: "Tiers: dream / strong-fit / volume. Track everything. Tailor the top line." },
      { day: 2, status: "content", title: "Use your network", description: "Warm intros beat cold apps. Your recruiting background = existing network. Use it." },
      { day: 3, status: "content", title: "Diagnose: no interviews?", description: "Resume, targeting, referrals, Signal Project visibility. Fix the funnel." },
      { day: 4, status: "content", title: "Diagnose: not passing?", description: "Which stage? Targeted practice on the exact thing you're losing at." },
      { day: 5, status: "checkpoint", title: "Signed offer 🎉", description: "Negotiate on total comp + growth. You know this game from the other side." },
      { day: 6, status: "rest", title: "" },
      { day: 7, status: "rest", title: "" },
    ],
  },
];

export const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
