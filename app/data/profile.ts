export const profile = {
  name: "Filip Milovanović",
  role: "Software Engineer",
  location: "Belgrade, Serbia",
  email: "milovanovicfilip007@gmail.com",
  linkedin: "https://www.linkedin.com/in/filip-milovanovic-b8272a218/",
  instagram: "https://www.instagram.com/_filip.jpeg/",
  github: "https://github.com/milovanovicf",
  // Served from public/fm_cv.pdf, so the stable URL is <site>/fm_cv.pdf.
  cv: "/fm_cv.pdf",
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
      text: "Project owner of the marketing analytics platform used by s360's team and its clients.",
      highlights: [
        "Built four dashboards and the server-side tenant isolation behind them: limits per client brand and country, SSO and parameterized SQL, so each client only ever sees its own data.",
        "Moving the data source from batch BigQuery tables to live provider APIs, with request coalescing, rate-limit retries and no caching of degraded responses.",
        "Built scheduled email exports with Cloud Scheduler and Resend, on export logic shared by the browser and the server, so people get their reports without logging in.",
      ],
      stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma", "BigQuery", "Cloud Run", "Resend"],
      also: [
        "The financial reporting platform leadership uses to follow revenue. I built most of the backend: about 40 REST endpoints in Flask over parameterized BigQuery SQL, with data scoped on the server across 6 roles by department, country and specialist.",
        "A time registration system that replaced manual timesheets. I took it over as a prototype, split the Flask backend into blueprints and added a manager role with department-scoped access, admin editing of hours and a filterable admin dashboard.",
        "An ads scraper for Meta, TikTok, Google and Pinterest that reads the sites' internal API responses instead of HTML. In a test run it found 1,703 unique ads where the old one found about 50. Rerun-safe BigQuery loads (staging table, MERGE upserts, de-duplication) feed a searchable library of competitor ads on top of it.",
      ],
    },
    {
      company: "DodoSTT",
      role: "Full-Stack Web Developer",
      period: "2022 – 2025",
      text: "Ruby on Rails and Vue.js on an accounting and invoicing platform for the Norwegian market, working across the backend and the frontend.",
      highlights: [
        "Built the integrations that import financial data from outside systems into the platform.",
        "Took an inventory and warehouse management system from specification to production, automated tests included.",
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
      name: "Majstor Dane",
      text: "A website for a Belgrade workshop that makes dance shoes by hand. Customers browse a catalog of more than 25 models, read how ordering works and send a request with photos attached. With an admin panel where the staff upload photos, edit descriptions and set prices themselves, with AI background removal so every product photo looks the same.",
      stack: ["Next.js"],
      image: { src: "/images/projects/majstor-dane.jpg", alt: "Majstor Dane home page with handmade dance shoes" },
      links: [{ label: "Visit live site", href: "https://majstor-dane.vercel.app/" }],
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
