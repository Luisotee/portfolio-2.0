import { formatFloor, repoCounts, repoCountsSource } from "./github"
import type { Project } from "./types"

const { wappai } = repoCounts

/**
 * Add, remove or reorder entries here; no component changes needed.
 * priority 1 = full feature card, 2 = compact card, 3 = archive row.
 * Archive filters are built from the tags of priority 3 entries.
 */
/** Archive rows after this many are hidden behind the "Show more" toggle. */
export const visibleArchive = 8

export const projects: Project[] = [
  {
    priority: 1,
    title: "Tapnote Web",
    client: "Tapnote, Poland",
    year: "2026",
    role: "Sole developer",
    tags: ["AI", "Full-stack"],
    problem:
      "Tapnote, a Polish AI study app with 30,000+ subscribers, lived on mobile. Students needed the same tutor on the web.",
    built: [
      "Built the web app on my own, frontend to backend, at feature parity with the native mobile app.",
      "Built AI tutoring with LLMs and RAG on PostgreSQL / Supabase for homework help and personalized study assistance.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "AWS", "PostgreSQL", "Supabase", "LLMs", "RAG"],
    metric: { value: "10,000+", label: "users on the web app, for a study app with 30,000+ subscribers" },
    impact: ["Students get the same tutor in the browser as on their phone"],
    link: { href: "https://web.tapnote.app", label: "web.tapnote.app (sign-in required)" },
  },
  {
    priority: 1,
    title: "Enterprise Training Platform",
    client: "Akdo.ai, Germany",
    year: "2025–26",
    role: "Full-stack developer, team of 5",
    tags: ["Full-stack", "AI"],
    problem:
      "Enterprises such as Siemens Energy, Henkel and Essity needed a training platform where courses could be drafted automatically, with each organization's users and data strictly isolated.",
    built: [
      "Built LLM course generation and AI-assisted authoring tools, so a course starts as a draft instead of a blank page.",
      "Owned multi-organization authentication and tenant isolation with Better Auth.",
      "Designed and shipped a peer review system so training creators receive structured feedback and ratings.",
      "Implemented ISO/IEC 27001 controls with Kertos, supporting the company's certification.",
    ],
    stack: ["Next.js", "TypeScript", "AWS", "Better Auth", "LLMs"],
    metric: { value: "50+", label: "enterprise courses produced with the LLM authoring tools" },
    impact: ["Tenant isolation for 3+ client organizations", "Supported the company's ISO/IEC 27001 certification"],
    link: { href: "https://akdo.ai", label: "akdo.ai" },
  },
  {
    priority: 1,
    title: "Curupira & OCA IÊ",
    client: "Terra Krya, Brazil",
    year: "2026",
    role: "AI Engineer",
    tags: ["AI", "Full-stack"],
    problem:
      "Volunteer fire brigades in central Brazil and Brazil-nut collectors in the north both coordinate in WhatsApp groups, far from the platforms where their data lives: Caminho do Fogo for fires, IE Sociobio for harvest prices. I build the AI agents; Terra Krya brings them to the communities.",
    built: [
      "Curupira: brigade members sign in from the chat, report alerts and fires with a location pin and photos (each write confirmed before it is saved), check the INPE fire-risk forecast and ask questions answered by RAG over 68 brigade documents, with citations.",
      "OCA IÊ: producers log harvest prices just by talking and compare regions; a weekly regional recap goes to each group, rewritten or rescheduled by asking the bot.",
      "Both forked from my open-source AI Agent Boilerplate: one Python agent with voice notes in and out, on WhatsApp (Curupira on Telegram too), 2,300+ pytest and Vitest tests and Sentry monitoring.",
      "FleetView, a Next.js dashboard I built to watch the fleet's health, conversations and knowledge bases.",
    ],
    stack: ["TypeScript", "Fastify", "Baileys", "grammY", "Python", "FastAPI", "Pydantic AI", "Gemini", "PostgreSQL", "pgvector", "Redis Streams", "Docker", "Next.js"],
    metric: { value: "118 users", label: "and 8,900+ messages across 15 groups, on 2 production agents" },
    figureSources: { "68": { from: "FleetView", asOf: "2026-10-27" } },
    impact: [
      "Field reports reach the fire platform straight from the group chat",
      "Harvest prices shared across regions every week, from the platform's own data",
    ],
    link: { href: "https://caminhodofogo.com.br", label: "caminhodofogo.com.br" },
  },
  {
    priority: 1,
    title: "agent-mesh",
    client: "Open source",
    year: "2026",
    role: "Designer and sole human author",
    tags: ["AI", "Tools", "Open source"],
    problem:
      "One developer running many AI coding agents across repos, machines and AI subscriptions can't sit at every terminal: messages get lost, quotas run out and code goes unreviewed. agent-mesh is a self-hosted control plane that runs them unattended.",
    built: [
      "An autonomous pipeline: a lead agent hands work to Claude Code, Antigravity, OpenCode and Grok Build sessions on their own git worktrees, across several repos if needed, approves plans before the build and chases workers that go quiet.",
      "A model router: it ranks models for each task by fit, cost, speed and live quota from a signed catalog, moves work at a usage limit and starts local models on demand. Any program can use it through one CLI call.",
      "Reviews across vendors: a different model family checks the PRs, a relay of several takes the risky ones, and security-sensitive changes can get a security review.",
      "Control from a Rust desktop app built on GPUI, a React browser client, a Kotlin Android app or the CLI, across paired machines, plus sealed secrets agents use without reading and scheduled runs.",
      "An end-to-end encrypted relay that never sees plaintext: the browser client reaches it through the Go TLS client compiled to WebAssembly.",
      "One protobuf / Connect API with per-caller authorization, terminals that survive daemon restarts, and signed self-updates that roll the daemon back on failure.",
    ],
    stack: ["Go", "protobuf", "ConnectRPC", "SQLite", "WebSocket", "TLS", "WebAssembly", "Tailscale", "Rust", "GPUI", "TypeScript", "React", "Kotlin", "Jetpack Compose", "Claude Code", "Antigravity", "OpenCode", "Grok Build", "git worktrees"],
    metric: {
      value: "1,100+ PRs",
      label: "merged from its agents' branches across 16 repos",
      source: { from: "GitHub", asOf: "2026-12-24" },
    },
    figureSources: { "770": { from: "GitHub", asOf: "2026-12-24" } },
    impact: [
      "I designed and directed it, and built it with the agents it orchestrates: 770+ of those PRs are in its own repo",
      "Used day to day across my repos, this portfolio included",
    ],
    link: { href: "https://agent-mesh.luisotee.com", label: "agent-mesh.luisotee.com" },
  },
  {
    priority: 1,
    title: "TourLore",
    client: "My product, pre-launch",
    year: "2026",
    role: "Sole developer",
    tags: ["AI", "Mobile", "Full-stack"],
    problem:
      "Travelers either book a fixed group tour or piece a day together from blogs and maps. TourLore is an AI tour guide and trip planner for iOS and Android: it writes a personal walking tour for any city, narrates each stop, works offline and answers photo questions mid-walk.",
    built: [
      "Expo / React Native app with Expo Router, NativeWind, MapLibre maps, audio narration and offline mode, in a Turborepo monorepo with EAS builds.",
      "Backend: a Hono + tRPC API on Google Cloud Run, Zod contracts shared with the app, Drizzle on Neon PostgreSQL, Inngest background jobs, Sentry and GitHub Actions CI.",
      "An LLM tour-planning agent on the Vercel AI SDK and Gemini on Vertex AI, with tool calling, quality-gated by LLM-as-judge evals in Langfuse.",
      "The Next.js 16 landing site in 30 languages (next-intl), with a Resend waitlist.",
    ],
    stack: ["React Native", "Expo", "MapLibre", "Hono", "tRPC", "Zod", "Drizzle", "Neon", "Inngest", "Vercel AI SDK", "Gemini", "Langfuse", "Cloud Run"],
    metric: { value: "30 languages", label: "on the landing site and waitlist, ahead of launch" },
    impact: ["Tour quality gated by LLM-as-judge evals before changes ship", "One Zod contract shared by the app and the API"],
    link: { href: "https://tourlore.co", label: "tourlore.co" },
  },
  {
    priority: 2,
    title: "AI Agent Boilerplate",
    client: "Open source",
    year: "2025–26",
    role: "Sole author",
    tags: ["AI", "Open source"],
    problem: "Every new chat agent rebuilt the same base: tools, memory, document search, voice and the chat clients.",
    built: [
      "Pydantic AI agent on FastAPI with 22 tools, per-user memory and pgvector RAG (LlamaParse ingestion, Gemini embeddings, page-level citations).",
      "Whisper speech-to-text and Gemini text-to-speech in 5 languages; WhatsApp and Telegram clients over Redis Streams.",
    ],
    stack: ["Python", "FastAPI", "Pydantic AI", "pgvector", "TypeScript", "Redis Streams"],
    metric: { value: "2,400+ tests", label: "pytest and Vitest; the base Curupira and OCA IÊ were forked from" },
    link: { href: "https://github.com/Luisotee/ai-boilerplate", label: "Luisotee/ai-boilerplate" },
  },
  {
    priority: 2,
    title: "WhatsApp Chatbot Assistant",
    client: "Open source, WAppAI",
    year: "OSS",
    role: "Owner and lead developer",
    tags: ["AI", "Open source"],
    problem: "Bring context-aware LLM answers into the chat app people already use every day.",
    built: [
      "Open-source WhatsApp assistant on LangChain and LangGraph: pick OpenAI, Anthropic, Google, Groq or OpenRouter, with web search, voice messages and group chats.",
      "Lead developer across 150+ commits.",
    ],
    stack: ["TypeScript", "Node.js", "LangChain", "LangGraph", "Prisma", "Docker"],
    metric: {
      value: `${formatFloor(wappai.stars)} ★`,
      label: `GitHub stars and ${formatFloor(wappai.forks)} forks, my most-starred repository`,
      source: repoCountsSource,
    },
    link: { href: "https://github.com/WAppAI/assistant", label: "WAppAI/assistant" },
  },
  {
    priority: 2,
    title: "Google Routes Tool",
    client: "LangChain.js, open source",
    year: "2024",
    role: "Contributor",
    tags: ["AI", "Open source"],
    problem: "LangChain.js agents had no native way to plan routes, so travel and logistics agents had to hand-roll Google Maps calls.",
    built: [
      "Contributed the Google Routes Tool to @langchain/community: agents can ask for routes, travel times and distances through Google's Routes API.",
      "Shipped with integration tests, docs and an example, reviewed and merged by the LangChain maintainers.",
    ],
    stack: ["TypeScript", "LangChain.js", "Google Routes API"],
    metric: { value: "565 lines", label: "merged into @langchain/community, May 2024" },
    link: { href: "https://github.com/langchain-ai/langchainjs/pull/5329", label: "langchain-ai/langchainjs#5329" },
  },
  {
    priority: 2,
    title: "Meta WhatsApp Challenge",
    client: "Awana Digital, USA",
    year: "2024",
    role: "AI Engineer",
    tags: ["AI"],
    problem: "Make environmental data reachable through conversation instead of raw datasets.",
    built: [
      "Engineered autonomous AI agents with LangChain, Smolagents and Mem0 that power conversational interfaces for environmental data.",
      "Led a 7-person team on Terra Krya's entry to Meta's Desafio WhatsApp pela Amazônia.",
    ],
    stack: ["LangChain", "Smolagents", "Mem0", "Python"],
    metric: { value: "3rd place", label: "R$ 100,000 in funding for Terra Krya" },
    link: { href: "https://www.desafiopelaamazonia.com.br", label: "desafiopelaamazonia.com.br" },
  },
  {
    priority: 2,
    title: "Web Platform, CRM and Automation",
    client: "Underdogs, Italy",
    year: "2024–25",
    role: "Full-stack & Automation Lead",
    tags: ["Full-stack", "Automation"],
    problem: "Operations depended on third-party tools and hours of manual work every week.",
    built: [
      "Ran the company's IT infrastructure single-handedly, Kubernetes included, and built its web platform with Next.js, React and Tailwind CSS.",
      "Replaced third-party tools with a custom CRM used by about 30 staff.",
      "Automated 20+ business workflows with Zapier, n8n and Make, plus a company-wide LangChain and GraphRAG chatbot handling 100+ daily queries.",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Kubernetes", "LangChain", "Zapier", "n8n", "Make"],
    metric: { value: "40+ h / week", label: "of manual work saved (estimated) across 5 staff" },
  },
  {
    priority: 3,
    minor: true,
    title: "Mindprint",
    year: "2026",
    tags: ["Frontend"],
    summary:
      "Free, private self-screening for ADHD traits, autistic traits and reasoning, in five languages. Runs entirely in the browser.",
    stack: ["TypeScript", "Next.js"],
    link: { href: "https://mindprint-lilac.vercel.app" },
  },
  {
    priority: 3,
    minor: true,
    title: "BrightConnect Voicebot",
    year: "2026",
    tags: ["AI"],
    summary:
      "Customer support voicebot on Vapi.ai: conversational design, provider stack reasoning and a real tool-calling backend.",
    stack: ["TypeScript", "Vapi.ai"],
    link: { href: "https://github.com/Luisotee/brightconnect-voicebot" },
  },
  {
    priority: 3,
    title: "Invoice Generator",
    year: "2026",
    tags: ["Frontend"],
    summary:
      "Create and download professional invoices in the browser.",
    stack: ["TypeScript", "Next.js"],
    link: { href: "https://invoice-generator-pi-beige.vercel.app" },
  },
  {
    priority: 3,
    title: "Financiar ou Alugar?",
    year: "2026",
    tags: ["Frontend"],
    summary:
      "Compares renting, buying outright and financing a home, counting investments, taxes, inflation and appreciation.",
    stack: ["TypeScript", "Next.js"],
    link: { href: "https://financiar-ou-alugar.vercel.app" },
  },
  {
    priority: 3,
    title: "AI Personal Assistant",
    year: "2026",
    tags: ["AI",  "Full-stack"],
    summary:
      "WhatsApp assistant with a RAG knowledge base and citations, multi-language voice, and expense tracking feeding a finance dashboard.",
    stack: ["Python", "FastAPI", "Pydantic AI", "Next.js", "pgvector"],
    link: { href: "https://github.com/Luisotee/ai-personal-assistant" },
  },
  {
    priority: 3,
    title: "Typebot client for WhatsApp",
    year: "2025–26",
    tags: ["Automation"],
    summary:
      "Middleware that runs Typebot flows on WhatsApp through either the Cloud API or Baileys, with interactive fallbacks.",
    stack: ["TypeScript", "Baileys"],
    link: { href: "https://github.com/Luisotee/typebot-client-whatsapp" },
  },
  {
    priority: 3,
    title: "Google Meet caption translator",
    year: "2025",
    tags: ["Tools"],
    summary:
      "Chrome extension that translates Google Meet captions live with LibreTranslate, grouped by speaker in a side panel.",
    stack: ["JavaScript", "Chrome extension"],
    link: { href: "https://github.com/Luisotee/translate-google-meet" },
  },
  {
    priority: 3,
    title: "smolagents-ai-boilerplate",
    year: "2025",
    tags: ["AI"],
    summary:
      "FastAPI and Smolagents assistant service with Supabase history, file attachments and a pluggable tool system.",
    stack: ["Python", "FastAPI", "Smolagents"],
    link: { href: "https://github.com/Luisotee/smolagents-ai-boilerplate" },
  },
  {
    priority: 3,
    title: "ai-assistant-mulheres-SE",
    year: "2025",
    tags: ["AI"],
    summary:
      "Multi-client assistant boilerplate: a FastAPI and Smolagents core with a Baileys WhatsApp client.",
    stack: ["Python", "Smolagents", "TypeScript"],
    link: { href: "https://github.com/Luisotee/ai-assistant-mulheres-SE" },
  },
  {
    priority: 3,
    title: "turnio-handler",
    year: "2025",
    tags: ["Automation"],
    summary:
      "Turn.io webhook service for fire alerts, fire reports and field actions.",
    stack: ["TypeScript", "Express"],
    link: { href: "https://github.com/Luisotee/turnio-handler" },
  },
  {
    priority: 3,
    title: "img-selfhost-auth",
    year: "2025",
    tags: ["Tools"],
    summary:
      "Small self-hosted image store behind token auth.",
    stack: ["TypeScript", "Express"],
    link: { href: "https://github.com/Luisotee/img-selfhost-auth" },
  },
  {
    priority: 3,
    title: "AI Financial Assistant",
    year: "2025",
    tags: ["AI",  "Automation"],
    summary:
      "Proof of concept that reads bank notifications, categorizes transactions with an LLM and logs them to Google Sheets.",
    stack: ["Python", "Groq", "Azure OpenAI"],
    link: { href: "https://github.com/Luisotee/ai-financial-assistant" },
  },
  {
    priority: 3,
    title: "turn-function-calling",
    year: "2025",
    tags: ["AI"],
    summary:
      "Turn.io function-calling endpoint with HMAC verification and a weather tool.",
    stack: ["TypeScript", "Express"],
    link: { href: "https://github.com/Luisotee/turn-function-calling" },
  },
  {
    priority: 3,
    title: "Meeting scheduling agent",
    year: "2024",
    tags: ["AI"],
    summary:
      "Prototype where a host agent negotiates a meeting time with the guest over chat and books the event.",
    stack: ["TypeScript", "LangChain"],
    link: { href: "https://github.com/Luisotee/assistant-meeting" },
  },
  {
    priority: 3,
    title: "Text converter",
    year: "2024",
    tags: ["Tools"],
    summary:
      "Escapes pasted text so it can go straight into a JSON string.",
    stack: ["TypeScript", "React"],
    link: { href: "https://github.com/Luisotee/text-converter" },
  },
  {
    priority: 3,
    title: "MapleLegends bot",
    year: "2024",
    tags: ["Automation"],
    summary:
      "Telegram bot for MapleLegends players: server status alerts, character stats and vote tracking.",
    stack: ["Python", "Telegram"],
    link: { href: "https://github.com/Luisotee/maplelegends_bot" },
  },
  {
    priority: 3,
    title: "Chat with your repo",
    year: "2024",
    tags: ["AI"],
    summary:
      "Frontend for chatting with a code repository.",
    stack: ["TypeScript", "Next.js"],
    link: { href: "https://github.com/Luisotee/chat-with-your-repo-frontend" },
  },
  {
    priority: 3,
    title: "First portfolio",
    year: "2023–24",
    tags: ["Frontend"],
    summary:
      "My first personal portfolio.",
    stack: ["TypeScript", "Next.js"],
    link: { href: "https://portfolio-luisotee.vercel.app" },
  },
  {
    priority: 3,
    title: "Simulador de Nota",
    year: "2023–24",
    tags: ["Mobile"],
    summary:
      "React Native app that simulates final grades per subject, stored in SQLite.",
    stack: ["TypeScript", "React Native"],
    link: { href: "https://github.com/Luisotee/SimuladorNota" },
  },
  {
    priority: 3,
    title: "HelpFacul",
    year: "2023",
    tags: ["Full-stack",  "Learning"],
    summary:
      "University project: a site where students promote themselves as private tutors.",
    stack: ["TypeScript", "Next.js"],
    link: { href: "https://help-facul.vercel.app" },
  },
  {
    priority: 3,
    title: "Calculadora IRPF",
    year: "2023",
    tags: ["Mobile"],
    summary:
      "App that estimates Brazilian income tax (IRPF) from income, deductions and credits.",
    stack: ["TypeScript", "React Native"],
    link: { href: "https://github.com/Luisotee/CalculadoraIRPFAndroid" },
  },
  {
    priority: 3,
    title: "AC2 App",
    year: "2022",
    tags: ["Mobile",  "Learning"],
    summary:
      "University React Native app to register students, teachers, classes and subjects.",
    stack: ["TypeScript", "React Native"],
    link: { href: "https://github.com/Luisotee/AC2_App" },
  },
  {
    priority: 3,
    title: "Facens Rockets",
    year: "2019",
    tags: ["Learning"],
    summary:
      "Avionics for a university model rocket: altitude and acceleration logging, drogue and main parachute deployment on an ESP32.",
    stack: ["C++", "ESP32"],
    link: { href: "https://github.com/Luisotee/Code4Rocket" },
  },
  {
    priority: 3,
    title: "BombeiroTARS",
    year: "2019",
    tags: ["Learning"],
    summary:
      "Firefighter robot that searches a four-room maze for a candle and puts it out. 2nd place at the TecnoFacens tournament.",
    stack: ["C++", "Arduino"],
    link: { href: "https://github.com/Luisotee/BombeiroTARS" },
  },
]
