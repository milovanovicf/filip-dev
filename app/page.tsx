import type { CSSProperties, ReactNode } from "react";
import { Deck, type DeckPanel } from "./components/deck";
import { about, contact, experience, intro, profile, projects, solve, toolbox } from "./data/profile";

export default function Home() {
  const panels: DeckPanel[] = [
    {
      id: "intro",
      label: "Intro",
      inNav: false,
      steps: intro.words.length,
      tone: "photo",
      content: <Intro />,
    },
    {
      id: "what-i-solve",
      label: "What I solve",
      inNav: true,
      tone: "dim",
      content: <Solve index={2} />,
    },
    {
      id: "experience",
      label: "Experience",
      inNav: true,
      tone: "dim",
      content: <Experience index={3} />,
    },
    {
      id: "projects",
      label: "Projects",
      inNav: true,
      tone: "dim",
      content: <Projects index={4} />,
    },
    {
      id: "toolbox",
      label: "Toolbox",
      inNav: true,
      tone: "dim",
      content: <Toolbox index={5} />,
    },
    {
      id: "about",
      label: "About",
      inNav: true,
      tone: "dim",
      content: <About index={6} />,
    },
    {
      id: "contact",
      label: "Contact",
      inNav: false,
      tone: "dim",
      content: <Contact index={7} />,
    },
  ];

  return (
    <main>
      <h1 className="sr-only">
        {profile.name} — {profile.role}
      </h1>
      <Deck panels={panels} />
    </main>
  );
}

function Intro() {
  return (
    <div className="flex h-full flex-col items-center justify-end px-5 pb-28 text-center md:pb-24">
      <div data-copy className="flex flex-col items-center">
        <p className="font-display text-xl tracking-[0.16em] uppercase md:text-2xl">{profile.name}</p>
        <p className="mt-3 max-w-xl text-base text-paper/85 md:text-lg">{intro.lead}</p>
        <p className="sr-only">{intro.words.join(" ")}</p>
        <p
          aria-hidden
          className="mt-2 grid overflow-hidden font-display text-[clamp(4.5rem,17vw,16rem)] leading-[1] uppercase"
        >
          {intro.words.map((word, i) => (
            <span key={word} className="hero-word [grid-area:1/1]" style={{ "--i": i } as CSSProperties}>
              {word.slice(0, -1)}
              <span className="text-accent">.</span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

function PanelBody({
  index,
  label,
  title,
  wide,
  children,
}: {
  index: number;
  label: string;
  title: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div data-scroll className="panel-scroll h-full overflow-y-auto overscroll-contain">
      <div
        data-copy
        className={`flex min-h-full flex-col justify-center gap-8 px-5 pt-28 pb-44 md:px-16 md:pb-48 md:pt-36 lg:px-28 ${
          wide ? "max-w-6xl" : "max-w-4xl"
        }`}
      >
        <p className="flex gap-6 text-sm tracking-[0.2em] uppercase">
          <span className="font-semibold">{String(index).padStart(2, "0")}</span>
          <span className="text-paper/60">{label}</span>
        </p>
        <h2 className="max-w-3xl font-display text-5xl leading-[0.95] uppercase md:text-7xl">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function Solve({ index }: { index: number }) {
  return (
    <PanelBody index={index} label="What I solve" title={solve.title} wide>
      {solve.body.map((p) => (
        <p key={p} className="max-w-2xl text-lg leading-relaxed text-paper/85 md:text-xl">
          {p}
        </p>
      ))}
      <ul className="grid gap-6 border-t border-paper/15 pt-8 md:grid-cols-3">
        {solve.reasons.map((r, i) => (
          <li key={r.title}>
            <p className="font-display text-sm tracking-[0.15em] text-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-display text-2xl uppercase md:text-3xl">{r.title}</h3>
            <p className="mt-2 leading-relaxed text-paper/75">{r.text}</p>
          </li>
        ))}
      </ul>
    </PanelBody>
  );
}

function Experience({ index }: { index: number }) {
  return (
    <PanelBody index={index} label="Experience" title={experience.title}>
      {experience.jobs.map((job) => (
        <article key={job.company} className="border-t border-paper/15 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-3xl uppercase md:text-4xl">{job.company}</h3>
            <p className="text-sm tracking-[0.15em] text-paper/60 uppercase">
              {job.role} · {job.period}
            </p>
          </div>
          <p className="mt-4 text-lg leading-relaxed text-paper/85">{job.text}</p>
          <ul className="mt-4 flex flex-col gap-3 border-l-2 border-accent pl-4">
            {job.highlights.map((h) => (
              <li key={h} className="leading-relaxed text-paper">
                {h}
              </li>
            ))}
          </ul>
          {job.stack && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
              {job.stack.map((t) => (
                <li key={t} className="rounded-full border border-paper/20 px-3 py-1 text-sm text-paper/80">
                  {t}
                </li>
              ))}
            </ul>
          )}
          {job.also && (
            <div className="mt-6">
              <h4 className="text-sm tracking-[0.2em] text-accent uppercase">Also at {job.company}</h4>
              <ul className="mt-3 flex flex-col gap-2 text-paper/75">
                {job.also.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-paper/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      ))}
    </PanelBody>
  );
}

function Projects({ index }: { index: number }) {
  return (
    <PanelBody index={index} label="Projects" title={projects.title} wide>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.items.map((p) => (
          <article
            key={p.name}
            className="flex flex-col rounded-3xl border border-paper/15 bg-deep/70 p-7 md:p-9"
          >
            <p className="text-sm tracking-[0.15em] text-accent uppercase">{p.kicker}</p>
            <h3 className="mt-3 font-display text-4xl uppercase md:text-5xl">{p.name}</h3>
            <p className="mt-4 flex-1 leading-relaxed text-paper/85 md:text-lg">{p.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              {p.stack.map((t) => (
                <li key={t} className="rounded-full border border-paper/20 px-3 py-1 text-sm text-paper/80">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <PillLink key={l.href} href={l.href} filled>
                  {l.label} ↗
                </PillLink>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PanelBody>
  );
}

function Toolbox({ index }: { index: number }) {
  return (
    <PanelBody index={index} label="Toolbox" title={toolbox.title} wide>
      <p className="max-w-2xl text-lg text-paper/85 md:text-xl">{toolbox.lead}</p>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {toolbox.groups.map((group) => (
          <div key={group.name}>
            <h3 className="border-b border-paper/15 pb-3 text-sm tracking-[0.2em] text-accent uppercase">
              {group.name}
            </h3>
            <ul className="mt-4 flex flex-col gap-1.5">
              {group.items.map((item) => (
                <li key={item} className="text-xl">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PanelBody>
  );
}

function About({ index }: { index: number }) {
  return (
    <PanelBody index={index} label="About" title={about.title}>
      {about.body.map((p) => (
        <p key={p} className="max-w-2xl text-lg leading-relaxed text-paper/85 md:text-xl">
          {p}
        </p>
      ))}
      <dl className="grid max-w-2xl gap-6 border-t border-paper/15 pt-6 sm:grid-cols-2">
        {about.facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm tracking-[0.2em] text-accent uppercase">{f.label}</dt>
            <dd className="mt-1 text-paper/85">{f.value}</dd>
          </div>
        ))}
      </dl>
    </PanelBody>
  );
}

function Contact({ index }: { index: number }) {
  return (
    <PanelBody index={index} label="Contact" title={contact.title}>
      <p className="max-w-2xl text-lg leading-relaxed text-paper/85 md:text-xl">{contact.lead}</p>
      <a
        href={`mailto:${profile.email}`}
        className="w-fit text-[clamp(1.1rem,3.4vw,2.6rem)] [overflow-wrap:anywhere] underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
      >
        {profile.email}
      </a>
      <div className="flex flex-wrap gap-3">
        <PillLink href={profile.linkedin} filled>
          LinkedIn
        </PillLink>
        <PillLink href={profile.github}>GitHub</PillLink>
        <PillLink href={profile.instagram}>Instagram</PillLink>
      </div>
    </PanelBody>
  );
}

function PillLink({ href, filled, children }: { href: string; filled?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`rounded-full px-6 py-3 text-[0.9375rem] transition-colors ${
        filled ? "bg-paper font-semibold text-deep hover:bg-accent" : "border border-paper/30 hover:border-paper"
      }`}
    >
      {children}
    </a>
  );
}
