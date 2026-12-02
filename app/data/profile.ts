export const profile = {
  name: "Filip Milovanović",
  role: "Software Engineer",
  location: "Belgrade, Serbia",
  email: "milovanovicfilip007@gmail.com",
  linkedin: "https://www.linkedin.com/in/filip-milovanovic-b8272a218/",
  instagram: "https://www.instagram.com/_filip.jpeg/",
  github: "https://github.com/milovanovicf",
};

export const intro = {
  words: ["Messy.", "Mapped.", "Shipped."],
  lead: "Software engineer in Belgrade. I build the tools that replace the spreadsheets and copy-pasting your team is stuck with.",
};

export const solve = {
  title: "Most of my work starts with a spreadsheet.",
  body: [
    "Usually it's a shared sheet where people log their hours, a report someone rebuilds by hand at the end of every month, or a revenue number that changes depending on which tool you ask.",
    "I like that kind of problem. I talk to the people doing the work, find out what's slowing them down, and build the tool that does it for them, from the database to the screen.",
  ],
  reasons: [
    {
      title: "I build the whole thing",
      text: "Frontend, backend, data and deployment, so there's no handoff where things get lost.",
    },
    {
      title: "The numbers add up",
      text: "I build the data pipeline under the dashboard too, so the chart matches what finance sees.",
    },
    {
      title: "People can actually use it",
      text: "I started out in UI/UX design, and it still shapes how I build.",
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
  title: "What I build at work.",
  jobs: [
    {
      company: "s360 Digital",
      role: "Software Engineer",
      period: "2025 – now",
      text: "I'm the project owner of Pulse, the marketing analytics platform used by s360's team and its clients.",
      highlights: [
        "New dashboards for Programmatic, Marketing Automation, Non-Paid Revenue, LLM Share of Traffic and an enterprise KPI overview, each built from the BigQuery queries up to the charts.",
        "Access control per client, down to brand and country, enforced on the server, so one client can never see another's data.",
        "Moved login to the company's s360 OS SDK and built scheduled email exports of any chart, table or page, filters included.",
        "Made pages load faster with query caching, parallel fetching and streaming, so nobody sits looking at a blank screen.",
      ],
      stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma", "BigQuery", "Cloud Run"],
      also: [
        "The financial reporting platform leadership uses to follow revenue, with about 25 analytics endpoints on a layered BigQuery pipeline.",
        "A time registration system that replaced manual timesheets and calculates hours per department and country on its own.",
        "An ads scraper that reads network traffic instead of HTML. In a test run it found 1,703 unique ads where the old one found about 50. The searchable Ads Library runs on top of it.",
      ],
    },
    {
      company: "DodoSTT",
      role: "Full-Stack Web Developer",
      period: "2022 – 2025",
      text: "Ruby on Rails and Vue.js on an accounting and invoicing platform for the Norwegian market, including the integrations that pull in financial data from outside systems.",
      highlights: [
        "Took an inventory and warehouse management system from specification to production, tests included.",
      ],
      stack: ["Ruby on Rails", "Vue.js", "GraphQL", "jQuery", "WordPress", "WooCommerce"],
    },
  ],
};

export type Project = {
  name: string;
  text: string;
  stack: string[];
  image: { src: string; alt: string };
  links: { label: string; href: string }[];
};

export const projects: { title: string; items: Project[] } = {
  title: "Side projects.",
  items: [
    {
      name: "UhvatiBus",
      text: "A website for booking intercity bus tickets. Passengers pick a route and a seat and book in a few clicks, and the system makes sure two people never get the same seat. If plans change, they can cancel or move the trip from a link in their email instead of calling. Bus companies get a dashboard showing how full each bus is and which routes sell best.",
      stack: ["Next.js", "Prisma", "PostgreSQL", "Zod", "Resend", "Vercel"],
      image: { src: "/images/projects/uhvatibus.jpg", alt: "UhvatiBus home page with the route search form" },
      links: [{ label: "Visit live site", href: "https://uhvati-bus.vercel.app/" }],
    },
    {
      name: "Analytics Platform",
      text: "Analytics for an online shop, built from scratch. It simulates customers browsing and buying, cleans and models that data in BigQuery, and shows revenue, orders, active users and where people drop off on a dashboard.",
      stack: ["Python", "BigQuery", "FastAPI", "Next.js", "Recharts"],
      image: { src: "/images/projects/analytics-dashboard.png", alt: "Analytics dashboard with revenue, active users and sales by product" },
      links: [{ label: "View code", href: "https://github.com/milovanovicf/analytics-dashboard" }],
    },
  ],
};

export const toolbox = {
  title: "Toolbox.",
  lead: "What I'm working with at the moment.",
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
    "In 2020 I graduated from the College of Tourism and took a job at a hotel reception. Nice people, but it wasn't for me. I'd always been curious about programming, and I'd always found a reason not to start.",
    "So I started. O'Reilly books on HTML, CSS and JavaScript, then freeCodeCamp, Udemy and a lot of evenings. A year and a half in, a company offered me a job if I finished The Odin Project on their timeline. I finished on time.",
    "The front desk habit stuck: I still start by asking the person doing the work what's actually annoying them. Outside of work I'm into space, sports and art.",
  ],
  facts: [
    { label: "Certified", value: "Claude Certified Architect — Foundations, 2026" },
    { label: "Studied", value: "B.A. Applied Economics for Tourism, 2020" },
  ],
};

export const contact = {
  title: "Get in touch.",
  lead: "Write me a few lines about what your team still does by hand, and I'll tell you honestly whether software should be doing it.",
};
