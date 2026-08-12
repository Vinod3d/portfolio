import atlasImg from "../assets/atlas.png";
import ledgerlineImg from "../assets/ledgerline.png";
import quietAgentsImg from "../assets/quiet_agents.png";
import northSignalImg from "../assets/north_signal.png";

export const projects = [
  {
    slug: "atlas-retrieval",
    title: "Atlas",
    year: "2026",
    role: "Lead engineer",
    image: atlasImg,
    summary:
      "A retrieval layer that answers questions across 4M internal documents without hallucinating its way there.",
    stack: ["TypeScript", "Postgres + pgvector", "Python", "vLLM"],
    metric: "4M docs • 380ms p95",
    context:
      "A logistics company had a decade of operational knowledge scattered across wikis, PDFs and Slack. Support engineers spent hours reconstructing answers that already existed somewhere.",
    approach: [
      "Built a hybrid retriever: BM25 for exact operational codes, dense vectors for intent, reranked with a small cross-encoder.",
      "Made every answer traceable — each sentence carries the span it came from, so reviewers can audit rather than trust.",
      "Shipped an eval harness first: 600 graded question pairs, run on every deploy, blocking merges on regression.",
    ],
    outcome:
      "Median resolution time dropped from 41 minutes to 9. Answer-level citation coverage sits at 97%.",
  },
  {
    slug: "ledgerline",
    title: "Ledgerline",
    year: "2025",
    role: "Full-stack + infra",
    image: ledgerlineImg,
    summary:
      "Real-time reconciliation for a payments team who were closing their books on spreadsheets.",
    stack: ["Node", "Kafka", "Postgres", "React"],
    metric: "12M events/day",
    context:
      "Settlement mismatches were found days late, by hand. Every unmatched cent required a human to reverse-engineer a timeline across four systems.",
    approach: [
      "Modelled reconciliation as an append-only event log, so any balance can be replayed to any point in time.",
      "Wrote a matching engine with deterministic tiers, from exact reference down to fuzzy amount-and-window.",
      "Designed an operator console that surfaces only the exceptions — 300 a day instead of 12 million rows.",
    ],
    outcome:
      "Month-end close went from six days to under one. 99.4% of transactions now match without human touch.",
  },
  {
    slug: "quiet-agents",
    title: "Quiet Agents",
    year: "2025",
    role: "AI engineer",
    image: quietAgentsImg,
    summary:
      "An agent runtime built around the assumption that models fail — and that failure should be cheap.",
    stack: ["Python", "LangGraph", "Redis", "OpenTelemetry"],
    metric: "94% task completion",
    context:
      "The team's first agent worked in demos and collapsed in production: silent retries, runaway tool loops, no way to see what happened.",
    approach: [
      "Gave every run a durable trace: each tool call, prompt and token cost recorded as a step you can replay in isolation.",
      "Added budgets — wall-clock, tokens, tool depth — enforced by the runtime rather than by prompt instructions.",
      "Introduced typed tool contracts so a malformed call is a validation error, not a confused model.",
    ],
    outcome:
      "Task completion rose from 61% to 94%, and per-run cost fell 3.4× after the first month of trace review.",
  },
  {
    slug: "north-signal",
    title: "North Signal",
    year: "2024",
    role: "Contract",
    image: northSignalImg,
    summary:
      "A forecasting service for a renewables operator, deployed at the edge on unreliable connectivity.",
    stack: ["Rust", "Python", "TimescaleDB"],
    metric: "17% forecast error cut",
    context:
      "Wind farm output predictions were computed centrally and arrived too late to bid into intraday markets.",
    approach: [
      "Moved inference to on-site hardware with a store-and-forward buffer for the hours the link is down.",
      "Blended a physical model with a gradient-boosted residual correction trained per site.",
      "Kept the whole thing boring: one binary, one config file, no orchestration layer to babysit.",
    ],
    outcome:
      "Day-ahead error down 17%, and the operator started bidding into a market they previously sat out.",
  },
];

export const notes = [
  {
    slug: "evals-before-prompts",
    title: "Write the eval before the prompt",
    date: "May 2026",
    readingTime: "6 min",
    excerpt:
      "Prompt engineering without measurement is decoration. A crude eval you actually run beats an elegant one you plan to build.",
    paragraphs: [
      "We've all been there: you spend three hours tweaking system prompts, switching from 'You are a helpful assistant' to 'Explain this step-by-step like a senior engineer.' It works for the test case you're looking at, but silently breaks three other edge cases. Without an automated evaluation runner, you are flying blind.",
      "Before you write a single prompt or query a model, write down five concrete test inputs and their expected outputs. These don't need to be complex. A simple assertion that checks if the output contains a valid JSON, or if the tone is professional, is enough to get started. You can scale this up to LLM-as-a-judge as you progress, but start simple.",
      "Once you have these test cases, wrap them in a simple test script. Run it on every prompt adjustment. By establishing this baseline early, you avoid the trap of 'prompt tuning fatigue' and replace guess-work with real engineering measurements.",
      "In the long run, prompt engineering is software engineering. If you wouldn't ship code without unit tests, you shouldn't ship prompts without evaluations."
    ]
  },
  {
    slug: "boring-infrastructure",
    title: "In praise of boring infrastructure",
    date: "Feb 2026",
    readingTime: "4 min",
    excerpt:
      "Most systems I inherit are not slow because of the database. They are slow because nobody could hold them in their head.",
    paragraphs: [
      "Modern web development pushes us to adopt complex microservices, serverless functions, and distributed caches from day one. But most systems aren't slow because the database is overloaded. They are slow because of network hops, distributed transactions, and overhead that developers can't hold in their head.",
      "A single, monolithic Postgres database and a well-optimized backend service can scale to millions of requests per day. Keep your architecture simple. Focus on database indexing, query optimization, and memory caching before splitting your service into multiple pieces. Boring infrastructure lets you debug issues faster and write simpler code.",
      "When you build with boring blocks, you spend less time babysitting the server and more time writing features. Choose tech that has stood the test of time, has great documentation, and is well-understood by your team. Your future self will thank you when you don't have to debug a distributed race condition at 3 AM.",
      "Scalability is not about how complex your system is—it is about how predictable it is."
    ]
  },
  {
    slug: "agents-need-budgets",
    title: "Agents don't need autonomy, they need budgets",
    date: "Nov 2025",
    readingTime: "8 min",
    excerpt:
      "The interesting constraint in agent design isn't what the model can do. It's what happens on the fourth wrong turn.",
    paragraphs: [
      "AI agents are often sold as autonomous entities that can solve any task. But autonomy without constraints leads to runaway loops, expensive token bills, and unpredictable failures. Instead of trying to write the perfect system prompt that tells the model not to loop, enforce strict budgets in code.",
      "Every agent run should have a hard ceiling: maximum token usage, maximum API call depth, and a strict wall-clock timeout. If the agent hits any of these limits, the runtime should immediately terminate the run and notify a human operator. Budget enforcement is a software constraint, not a prompt instruction.",
      "By treating LLM interactions as resource-constrained tasks, you make your agent predictable and safe for production environments. Autonomy is a feature, but control is a requirement.",
      "Enforcing strict budgets also opens up possibilities for automated retries with backoffs or switching to cheaper models as resources deplete, optimizing both speed and operating cost."
    ]
  },
  {
    slug: "reading-a-codebase",
    title: "How I read a codebase in a day",
    date: "Aug 2025",
    readingTime: "5 min",
    excerpt:
      "Start at the boundaries: migrations, routes, deploy config. The middle of an application is fiction until you know its edges.",
    paragraphs: [
      "Stepping into a legacy codebase with thousands of files can be overwhelming. Reading file-by-file from the first folder is a recipe for confusion. Instead, start at the boundaries: migrations, routes, package files, and deployment configurations.",
      "Database migrations show you how data is structured and related over time. API routes tell you what endpoints are exposed and how requests flow. Configuration and dependency files show you the libraries and external systems the application relies on.",
      "Once you understand the boundaries, trace a single user flow—from the route handler down to the database query and back. This gives you a mental map of the system's design patterns and makes it much easier to locate code when you need to make changes.",
      "Remember, codebases are written by humans solving specific problems. Try to understand their intent by inspecting git history and checking out the files that change most frequently."
    ]
  }
];

export const experience = [
  {
    period: "2024 — now",
    role: "Independent · Full-stack & AI systems",
    org: "Consulting",
    detail:
      "Retrieval systems, agent runtimes and the unglamorous data plumbing underneath them, mostly for teams shipping their first LLM feature.",
  },
  {
    period: "2021 — 2024",
    role: "Senior Software Engineer",
    org: "Fintech platform",
    detail:
      "Owned ledger, reconciliation and event infrastructure. Took month-end close from six days to one.",
  },
  {
    period: "2019 — 2021",
    role: "Software Engineer",
    org: "Product studio",
    detail:
      "Shipped eleven products across web and mobile. Learned to distrust anything that only works on my machine.",
  },
];

export const capabilities = [
  { label: "Languages", items: ["TypeScript", "Python", "Rust", "SQL"] },
  { label: "Systems", items: ["Postgres", "Kafka", "Redis", "Cloudflare"] },
  { label: "AI", items: ["RAG", "Evals", "Agent runtimes", "Fine-tuning"] },
  { label: "Frontend", items: ["React", "TanStack", "Tailwind", "Design systems"] },
];
