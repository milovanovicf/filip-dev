export const profile = {
  name: "Filip Milovanović",
  role: "Software Engineer",
  location: "Belgrade, Serbia",
  email: "milovanovicfilip007@gmail.com",
  linkedin: "https://www.linkedin.com/in/filip-milovanovic-b8272a218/",
  instagram: "https://www.instagram.com/filip.jpeg/",
  github: "https://github.com/milovanovicf",
};

export const intro = {
  words: ["Messy.", "Mapped.", "Shipped."],
  lead: "Software engineer in Belgrade. I turn the processes your team runs by hand into software people actually like using.",
};

export const solve = {
  title: "Spreadsheets don't scale. Software does.",
  body: [
    "A lot of teams still run on shared spreadsheets, reports rebuilt by hand every month, and numbers that never quite match from one tool to the next.",
    "That's what I like fixing. I talk to the people doing the work, find what slows them down, and build the tool that does it for them — from the database all the way to the screen.",
  ],
  reasons: [
    {
      title: "I build the whole thing",
      text: "Frontend, backend, data and deployment. No handoffs, so nothing gets lost along the way.",
    },
    {
      title: "Numbers you can trust",
      text: "I build the data behind the dashboard too, so the numbers match everywhere you look.",
    },
    {
      title: "Easy to use",
      text: "I started out in UI/UX design, so what I build works without a manual.",
    },
  ],
};

export type Job = {
  company: string;
  role: string;
  period: string;
  text: string;
  highlights: string[];
  stack?: string[];
  also?: string[];
};

export const experience: { title: string; jobs: Job[] } = {
  title: "Built for production. Used every day.",
  jobs: [
    {
      company: "s360 Digital",
      role: "Software Engineer",
      period: "2025 — now",
      text: "Project owner of Pulse, the multi-tenant marketing analytics platform s360 staff and their clients work in every day",
      highlights: [
        "New dashboards end to end — Programmatic, Marketing Automation, Non-Paid Revenue, LLM Share of Traffic and an enterprise KPI overview — each with its own BigQuery queries, data shaping and interactive charts.",
        "Access control per client, down to brand and country, enforced on the server, so one client can never see another's data.",
        "Moved login to the company's s360 OS SDK and built scheduled email exports of any chart, table or page, filters included.",
        "Faster pages through layered query caching, parallel fetching and streaming — no more staring at a blank screen.",
      ],
      stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma", "BigQuery", "Cloud Run"],
      also: [
        "The financial reporting platform leadership reads revenue from — about 25 analytics endpoints on a BigQuery pipeline with staging, intermediate and mart layers.",
        "The time registration system that replaced manual timesheets, with automatic hour calculations and department and country reporting.",
        "An ads scraper that reads network traffic instead of HTML — 1,703 unique ads in a benchmark run, against roughly 50 before — and the searchable Ads Library built on top of it.",
      ],
    },
    {
      company: "DodoSTT",
      role: "Full-Stack Web Developer",
      period: "2022 — 2025",
      text: "Ruby on Rails and Vue.js on an accounting and invoicing platform for the Norwegian market, including the integrations that pull in financial data from outside systems.",
      highlights: [
        "Took an inventory and warehouse management system from specification to production, tests included.",
      ],
    },
  ],
};

export type Project = {
  name: string;
  kicker: string;
  text: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: { title: string; items: Project[] } = {
  title: "Built on my own time.",
  items: [
    {
      name: "UhvatiBus",
      kicker: "Intercity bus booking, end to end",
      text: "Search, seat assignment that can't double-book, and passengers who cancel or reschedule from a signed link without calling anyone. Bus companies get their own dashboard for occupancy and route performance.",
      stack: ["Next.js", "Prisma", "PostgreSQL", "Zod", "Resend", "Vercel"],
      links: [{ label: "Visit live site", href: "https://uhvati-bus.vercel.app/" }],
    },
    {
      name: "Analytics Platform",
      kicker: "From first event to final chart",
      text: "Simulated user journeys flow through BigQuery staging and business models into precomputed metrics — revenue, DAU, funnel drop-off — served by FastAPI to a Next.js dashboard.",
      stack: ["Python", "BigQuery", "FastAPI", "Next.js", "Recharts"],
      links: [{ label: "View code", href: "https://github.com/milovanovicf/analytics-dashboard" }],
    },
  ],
};

export const toolbox = {
  title: "Tools I reach for.",
  lead: "Tools change, the job doesn't. These are what I use today to get it done.",
  groups: [
    { name: "Build", items: ["TypeScript", "React", "Next.js", "Python", "Flask", "FastAPI", "Ruby on Rails", "Vue.js"] },
    { name: "Data & cloud", items: ["BigQuery", "PostgreSQL", "Firestore", "Prisma", "Cloud Run", "Cloud Functions", "Docker"] },
    { name: "Ship & test", items: ["Jest", "Supertest", "Playwright", "REST APIs", "OAuth", "JWT"] },
    { name: "Design", items: ["Figma", "Photoshop", "Illustrator"] },
  ],
};

export const about = {
  title: "From the hotel front desk to production.",
  body: [
    "In 2020 I graduated from the College of Tourism and took a job at a hotel reception. Good people, wrong job. I'd always been curious about programming, and I'd always found a reason not to start.",
    "So I started. O'Reilly books on HTML, CSS and JavaScript, then freeCodeCamp, Udemy and a lot of evenings. A year and a half in, a company offered me a job if I finished The Odin Project on their timeline. I finished on time.",
    "The front desk habit stuck: I still start by asking the person doing the work what's actually annoying them. Outside of work — space, sports and all things art.",
  ],
  facts: [
    { label: "Certified", value: "Claude Certified Architect — Foundations, 2026" },
    { label: "Studied", value: "B.A. Applied Economics for Tourism, 2020" },
  ],
};

export const contact = {
  title: "Got a process that needs fixing?",
  lead: "Tell me what your team still does by hand. I'll tell you honestly whether software should be doing it.",
};
