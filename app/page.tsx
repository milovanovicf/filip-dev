import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Deck, type DeckPanel } from "./components/deck";
import { about, contact, experience, intro, profile, projects, solve, toolbox } from "./data/profile";
import { siteUrl } from "./lib/site";

export default function Home() {
  const panels: DeckPanel[] = [
    { id: "intro", label: "Intro", inNav: false, steps: intro.words.length, tone: "photo", content: <Intro /> },
    { id: "what-i-solve", label: "What I solve", inNav: true, tone: "dim", content: <Solve /> },
    { id: "experience", label: "Experience", inNav: true, tone: "dim", content: <Experience /> },
    { id: "projects", label: "Projects", inNav: true, tone: "dim", content: <Projects /> },
    { id: "toolbox", label: "Toolbox", inNav: true, tone: "dim", content: <Toolbox /> },
    { id: "about", label: "About", inNav: true, tone: "dim", content: <About /> },
    { id: "contact", label: "Contact", inNav: false, tone: "dim", content: <Contact /> },
  ];

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    image: `${siteUrl}/images/portrait.jpg`,
    address: { "@type": "PostalAddress", addressLocality: "Belgrade", addressCountry: "RS" },
    worksFor: { "@type": "Organization", name: experience.jobs[0].company },
    knowsAbout: toolbox.groups.flatMap((group) => group.items),
    sameAs: [profile.linkedin, profile.github, profile.instagram],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <h1 className="sr-only">
        {profile.name}, {profile.role}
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
  title,
  width = "max-w-4xl",
  children,
}: {
  title: string;
  width?: string;
  children: ReactNode;
}) {
  return (
    <div data-scroll className="panel-scroll h-full overflow-y-auto overscroll-contain">
      <div
        data-copy
        className={`flex min-h-full flex-col justify-center gap-8 px-5 pt-28 pb-44 md:px-16 md:pt-36 md:pb-48 lg:px-28 ${width}`}
      >
        <h2 className="max-w-3xl font-display text-5xl leading-[0.95] uppercase md:text-7xl">
          {title.endsWith(".") ? (
            <>
              {title.slice(0, -1)}
              <span className="text-accent">.</span>
            </>
          ) : (
            title
          )}
        </h2>
        {children}
      </div>
    </div>
  );
}

const lead = "max-w-2xl text-lg leading-relaxed text-paper/85 md:text-xl";

function Solve() {
  return (
    <PanelBody title={solve.title} width="max-w-5xl">
      {solve.body.map((p) => (
        <p key={p} className={lead}>
          {p}
        </p>
      ))}
      <dl className="flex max-w-3xl flex-col gap-4 border-t border-paper/15 pt-7">
        {solve.reasons.map((r) => (
          <div key={r.title} className="grid gap-1 sm:grid-cols-[15rem_1fr] sm:gap-8">
            <dt className="font-semibold text-accent">{r.title}</dt>
            <dd className="leading-relaxed text-paper/75">{r.text}</dd>
          </div>
        ))}
      </dl>
    </PanelBody>
  );
}

function Experience() {
  return (
    <PanelBody title={experience.title}>
      {experience.jobs.map((job) => (
        <article key={job.company} className="border-t border-paper/15 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-3xl uppercase md:text-4xl">{job.company}</h3>
            <p className="text-paper/60">
              {job.role}, {job.period}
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
          {job.stack && <p className="mt-4 text-[0.9375rem] text-paper/55">{job.stack.join(" · ")}</p>}
          {job.also && (
            <div className="mt-6">
              <h4 className="font-semibold text-accent">Also at {job.company}</h4>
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

function Projects() {
  return (
    <PanelBody title={projects.title} width="max-w-7xl">
      <div className="flex flex-col gap-12">
        {projects.items.map((p, i) => (
          <article
            key={p.name}
            className={`grid items-center gap-6 border-t border-paper/15 pt-8 lg:gap-12 ${
              i % 2 ? "lg:grid-cols-[1fr_1.25fr]" : "lg:grid-cols-[1.25fr_1fr]"
            }`}
          >
            <a
              href={p.links[0].href}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              aria-hidden
              className={`group relative block aspect-video overflow-hidden rounded-md border border-paper/15 bg-paper/5 ${i % 2 ? "lg:order-last" : ""}`}
            >
              <Image
                src={p.image.src}
                fill
                alt={p.image.alt}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-top brightness-[0.82] transition duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-100"
              />
            </a>
            <div>
              <h3 className="font-display text-4xl uppercase md:text-5xl">{p.name}</h3>
              <p className="mt-4 leading-relaxed text-paper/85 md:text-lg">{p.text}</p>
              <p className="mt-4 text-[0.9375rem] text-accent">{p.stack.join(" · ")}</p>
              <div className="mt-5 flex flex-wrap gap-6">
                {p.links.map((l) => (
                  <TextLink key={l.href} href={l.href}>
                    {l.label}
                  </TextLink>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </PanelBody>
  );
}

function Toolbox() {
  return (
    <PanelBody title={toolbox.title} width="max-w-6xl">
      <p className={lead}>{toolbox.lead}</p>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {toolbox.groups.map((group) => (
          <div key={group.name}>
            <h3 className="border-b border-paper/15 pb-3 font-semibold text-accent">{group.name}</h3>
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

function About() {
  return (
    <PanelBody title={about.title}>
      {about.body.map((p) => (
        <p key={p} className={lead}>
          {p}
        </p>
      ))}
      <dl className="grid max-w-2xl gap-6 border-t border-paper/15 pt-6 sm:grid-cols-2">
        {about.facts.map((f) => (
          <div key={f.label}>
            <dt className="font-semibold text-accent">{f.label}</dt>
            <dd className="mt-1 text-paper/85">{f.value}</dd>
          </div>
        ))}
      </dl>
    </PanelBody>
  );
}

function Contact() {
  return (
    <PanelBody title={contact.title}>
      <p className={lead}>{contact.lead}</p>
      <a
        href={`mailto:${profile.email}`}
        className="w-fit text-[clamp(1.1rem,3.4vw,2.6rem)] [overflow-wrap:anywhere] underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
      >
        {profile.email}
      </a>
      <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
        <TextLink href={profile.cv}>CV (PDF)</TextLink>
        <TextLink href={profile.linkedin}>LinkedIn</TextLink>
        <TextLink href={profile.github}>GitHub</TextLink>
        <TextLink href={profile.instagram}>Instagram</TextLink>
      </div>
    </PanelBody>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="w-fit font-semibold underline decoration-paper/40 decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
    >
      {children} <span aria-hidden>↗</span>
    </a>
  );
}
