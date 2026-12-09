"use client";

import Image from "next/image";
import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { profile } from "../data/profile";
import { Logo } from "./logo";

export type DeckPanel = {
  id: string;
  label: string;
  inNav: boolean;
  steps?: number;
  tone: "photo" | "dim";
  content: ReactNode;
};

const EASE = "cubic-bezier(.7,0,.2,1)";
const GESTURE_GAP_MS = 220;
const WHEEL_THRESHOLD_PX = 30;
const SWIPE_MIN_PX = 50;
const EDGE_DWELL_MS = 700;
const EDGE_THRESHOLD_PX = 240;
const WIPE_TRANSITION =
  "transition-transform duration-[950ms] ease-[cubic-bezier(.7,0,.2,1)] motion-reduce:transition-none";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function copyItems(panel: HTMLElement | null) {
  return panel ? Array.from(panel.querySelectorAll<HTMLElement>("[data-copy] > *")) : [];
}

function scrollerState(panel: HTMLElement | null) {
  const el = panel?.querySelector<HTMLElement>("[data-scroll]");
  if (!el || el.scrollHeight <= el.clientHeight + 2) return null;
  return {
    el,
    atTop: el.scrollTop <= 1,
    atBottom: Math.ceil(el.scrollTop + el.clientHeight) >= el.scrollHeight - 1,
  };
}

export function Deck({ panels }: { panels: DeckPanel[] }) {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [heroStep, setHeroStep] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeRef = useRef(0);
  const heroStepRef = useRef(0);
  const busy = useRef(false);
  const direction = useRef(1);
  const panelEls = useRef<(HTMLElement | null)[]>([]);
  const edgeEl = useRef<HTMLDivElement>(null);
  const hintEl = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (next: number) => {
      const current = activeRef.current;
      if (busy.current || next === current || next < 0 || next >= panels.length) return;
      busy.current = true;
      direction.current = next > current ? 1 : -1;
      activeRef.current = next;
      setLeaving(current);
      setActive(next);
    },
    [panels.length],
  );

  const stepBy = useCallback(
    (dir: 1 | -1) => {
      if (busy.current) return;
      const current = activeRef.current;
      const steps = panels[current].steps ?? 1;
      const nextStep = heroStepRef.current + dir;
      if (steps > 1 && nextStep >= 0 && nextStep < steps) {
        busy.current = true;
        heroStepRef.current = nextStep;
        setHeroStep(nextStep);
        window.setTimeout(() => (busy.current = false), prefersReducedMotion() ? 50 : 750);
        return;
      }
      if (dir > 0 && current === panels.length - 1) return go(0);
      go(current + dir);
    },
    [go, panels],
  );

  useLayoutEffect(() => {
    if (leaving === null) return;
    const reduced = prefersReducedMotion();
    const ms = (value: number) => (reduced ? 1 : value);
    const dir = direction.current;

    const outgoing = copyItems(panelEls.current[leaving]).map((el, i) =>
      el.animate(
        [
          { opacity: 1, transform: "none" },
          { opacity: 0, transform: `translateX(${-48 * dir}px)` },
        ],
        { duration: ms(300), delay: ms(i * 20), easing: "ease-in", fill: "forwards" },
      ),
    );

    copyItems(panelEls.current[active]).forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: `translateX(${72 * dir}px)` },
          { opacity: 1, transform: "none" },
        ],
        { duration: ms(700), delay: ms(420 + i * 60), easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
      ),
    );

    const from = `translateX(${dir > 0 ? "100vw" : "0"})`;
    const to = `translateX(${dir > 0 ? "0" : "100vw"})`;
    const sweep = edgeEl.current?.animate([{ transform: from }, { transform: to }], {
      duration: ms(950),
      easing: EASE,
    });
    edgeEl.current?.animate([{ opacity: 0 }, { opacity: 0.7, offset: 0.1 }, { opacity: 0.7, offset: 0.85 }, { opacity: 0 }], {
      duration: ms(950),
    });

    let cancelled = false;
    const done = () => {
      if (cancelled) return;
      // Hide the old page before dropping its fade-out, or React's later re-render leaves
      // one frame where its text is fully visible again.
      const leavingEl = panelEls.current[leaving];
      if (leavingEl) leavingEl.style.visibility = "hidden";
      outgoing.forEach((a) => a.cancel());
      setLeaving(null);
      busy.current = false;
      history.replaceState(null, "", `#${panels[active].id}`);
    };
    if (sweep) sweep.finished.then(done, done);
    else done();
    return () => {
      cancelled = true;
    };
  }, [active, leaving, panels]);

  useEffect(() => {
    const fromHash = () => panels.findIndex((p) => p.id === window.location.hash.slice(1));
    const frame = requestAnimationFrame(() => {
      const initial = fromHash();
      if (initial > 0) {
        activeRef.current = initial;
        setActive(initial);
      }
    });
    const onHashChange = () => {
      const index = fromHash();
      if (index >= 0) go(index);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [panels, go]);

  useEffect(() => {
    if (menuOpen) return;
    const gesture = { lastAt: 0, total: 0, used: false, switched: false };
    const recent: number[] = [];
    let peak = 0;
    // On a page taller than the screen, reaching its end must not flip the page on its own:
    // wait a moment at the edge, then ask for a deliberate, longer scroll.
    const edge = { panel: -1, dir: 0, since: 0, total: 0, lastAt: 0 };
    let hintTimer = 0;
    let hintLabel = "";
    let hintVisible = false;

    const hideHint = () => {
      const el = hintEl.current;
      if (el && hintVisible) el.style.opacity = "0";
      hintVisible = false;
    };
    const showHint = (dir: number, progress: number) => {
      const el = hintEl.current;
      if (!el) return;
      const current = activeRef.current;
      const target = dir > 0 ? (current === panels.length - 1 ? panels[0] : panels[current + 1]) : panels[current - 1];
      if (!target) return;
      const label = `${dir > 0 ? "→" : "←"} ${target.label}`;
      if (label !== hintLabel) {
        hintLabel = label;
        el.querySelector("[data-hint-label]")!.textContent = label;
      }
      el.querySelector<HTMLElement>("[data-hint-bar]")!.style.transform = `scaleX(${Math.min(1, progress)})`;
      if (!hintVisible) {
        hintVisible = true;
        el.style.opacity = "1";
      }
      window.clearTimeout(hintTimer);
      hintTimer = window.setTimeout(hideHint, 700);
    };

    // Trackpad momentum keeps firing for seconds and only ever slows down, so once a swipe
    // is clearly slowing, a sudden jump in speed (or a reversal) means a new swipe.
    const isNewSwipe = (delta: number) => {
      if (recent.length < 3) return false;
      const lastSign = Math.sign(recent[recent.length - 1]);
      if (Math.sign(delta) !== lastSign && Math.abs(delta) >= 4) return true;
      const last = Math.abs(recent[recent.length - 1]);
      if (last > peak * 0.75) return false;
      const average = recent.slice(-4).reduce((sum, d) => sum + Math.abs(d), 0) / Math.min(4, recent.length);
      return Math.abs(delta) >= 8 && Math.abs(delta) > average * 1.6;
    };

    const onWheel = (e: WheelEvent) => {
      const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      const delta = (vertical ? e.deltaY : e.deltaX) * unit;
      const now = performance.now();
      if (now - gesture.lastAt > GESTURE_GAP_MS) recent.length = 0;
      if (recent.length === 0 || ((gesture.used || gesture.switched) && isNewSwipe(delta))) {
        gesture.total = 0;
        gesture.used = false;
        gesture.switched = false;
        recent.length = 0;
        peak = 0;
      }
      gesture.lastAt = now;
      peak = Math.max(peak, Math.abs(delta));
      recent.push(delta);
      if (recent.length > 8) recent.shift();

      if (gesture.switched || busy.current) {
        e.preventDefault();
        return;
      }

      const panel = panelEls.current[activeRef.current];
      const scroller = vertical ? scrollerState(panel) : null;
      if (edge.panel !== activeRef.current) {
        edge.panel = activeRef.current;
        edge.dir = 0;
      }
      if (scroller && ((delta < 0 && !scroller.atTop) || (delta > 0 && !scroller.atBottom))) {
        gesture.used = true;
        edge.dir = 0;
        // Until the pointer moves, the browser can keep targeting the page that just left.
        if (!(e.target instanceof Node && panel?.contains(e.target))) {
          e.preventDefault();
          scroller.el.scrollBy({ top: delta });
        }
        return;
      }

      e.preventDefault();
      if (scroller && edge.dir !== Math.sign(delta)) {
        edge.dir = Math.sign(delta);
        edge.since = now;
        edge.total = 0;
      }
      if (gesture.used) return;

      let pushed: number;
      if (scroller) {
        if (now - edge.since < EDGE_DWELL_MS) return;
        if (now - edge.lastAt > 1000) edge.total = 0;
        edge.lastAt = now;
        edge.total += delta;
        pushed = edge.total;
        showHint(Math.sign(pushed), Math.abs(pushed) / EDGE_THRESHOLD_PX);
        if (Math.abs(pushed) < EDGE_THRESHOLD_PX) return;
        edge.total = 0;
      } else {
        gesture.total += delta;
        pushed = gesture.total;
        if (Math.abs(pushed) < WHEEL_THRESHOLD_PX) return;
      }
      gesture.used = true;
      gesture.switched = true;
      hideHint();
      stepBy(pushed > 0 ? 1 : -1);
    };

    let start: { x: number; y: number; scroller: ReturnType<typeof scrollerState> } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      start = { x: t.clientX, y: t.clientY, scroller: scrollerState(panelEls.current[activeRef.current]) };
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!start) return;
      const t = e.changedTouches[0];
      const dx = start.x - t.clientX;
      const dy = start.y - t.clientY;
      const { scroller } = start;
      start = null;
      const horizontal = Math.abs(dx) > Math.abs(dy);
      const delta = horizontal ? dx : dy;
      if (Math.abs(delta) < SWIPE_MIN_PX) return;
      if (!horizontal && scroller && !(delta > 0 ? scroller.atBottom : scroller.atTop)) return;
      stepBy(delta > 0 ? 1 : -1);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select")) return;
      const map: Record<string, () => void> = {
        ArrowRight: () => stepBy(1),
        PageDown: () => stepBy(1),
        ArrowLeft: () => stepBy(-1),
        PageUp: () => stepBy(-1),
        Home: () => go(0),
        End: () => go(panels.length - 1),
      };
      const action = map[e.key];
      if (action) {
        e.preventDefault();
        action();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(hintTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, stepBy, go, panels]);

  const navigate = (index: number) => {
    setMenuOpen(false);
    if (index === 0) {
      heroStepRef.current = 0;
      setHeroStep(0);
    }
    go(index);
  };

  const registerPanel = useMemo(
    () =>
      panels.map((_, i) => (el: HTMLElement | null) => {
        panelEls.current[i] = el;
      }),
    [panels],
  );

  const isLast = active === panels.length - 1;
  const dimmed = panels[active].tone === "dim";

  return (
    <div className="absolute inset-0 overflow-hidden bg-deep">
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        {/* On large screens the photo is shown smaller than the screen, with the head at about a third
            of the width, and its edges fade into the page colour. */}
        <div className="absolute inset-0 lg:inset-auto lg:top-0 lg:left-[calc(36vw-0.4*min(96vw,165vh))] lg:aspect-[1920/925] lg:w-[min(96vw,165vh)] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,black_10%,black_88%,transparent),linear-gradient(to_top,transparent,black_22%)]">
          <Image
            src="/images/portrait.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 96vw, 100vw"
            fetchPriority="high"
            className="object-cover object-[40%_45%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/50 to-deep/10" />
        <div
          className={`absolute inset-0 overflow-hidden ${WIPE_TRANSITION}`}
          style={{ transform: dimmed ? "none" : "translateX(100%)" }}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-r from-deep via-deep/80 to-deep/25 ${WIPE_TRANSITION}`}
            style={{ transform: dimmed ? "none" : "translateX(-100%)" }}
          />
        </div>
      </div>

      <div
        ref={edgeEl}
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-[3] w-px bg-paper opacity-0 shadow-[0_0_24px_4px_rgba(244,239,233,0.45)] will-change-transform"
      />

      {panels.map((panel, i) => (
        <PanelSection
          key={panel.id}
          panel={panel}
          shown={i === active || i === leaving}
          isActive={i === active}
          step={panel.steps ? heroStep : undefined}
          register={registerPanel[i]}
        />
      ))}

      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-6 px-5 pt-4 pb-10 md:px-8 md:pt-6 md:pb-14">
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-deep/50 to-transparent" />
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 bg-gradient-to-b from-deep from-55% to-transparent transition-opacity duration-700 ${
            dimmed ? "opacity-100" : "opacity-0"
          }`}
        />
        <a
          href={`#${panels[0].id}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(0);
          }}
          className="flex items-center gap-3"
          aria-label="Back to start"
        >
          <span className="grid size-12 place-items-center rounded-full border border-paper/80 md:size-14">
            <Logo className="h-6 md:h-7" />
          </span>
          <span className="text-[0.9375rem] leading-tight md:text-base">
            Filip
            <br />
            Milovanović
          </span>
        </a>

        <nav
          aria-label="Pages"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex"
        >
          {panels.map((panel, i) =>
            panel.inNav ? (
              <a
                key={panel.id}
                href={`#${panel.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(i);
                }}
                aria-current={i === active ? "page" : undefined}
                className={`relative px-3 py-2 text-[0.9375rem] whitespace-nowrap transition-colors ${
                  i === active ? "text-paper" : "text-paper/60 hover:text-paper"
                }`}
              >
                {panel.label}
                <span
                  className={`absolute inset-x-3 bottom-0.5 h-px bg-accent transition-transform duration-500 ${
                    i === active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            ) : null,
          )}
        </nav>

        <div className="hidden items-center gap-7 md:flex">
          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="text-[0.9375rem] text-paper/75 transition-colors hover:text-paper"
          >
            CV <span aria-hidden>↗</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-[0.9375rem] text-paper/75 transition-colors hover:text-paper"
          >
            GitHub <span aria-hidden>↗</span>
          </a>
          <a
            href={`#${panels[panels.length - 1].id}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(panels.length - 1);
            }}
            className="text-[0.9375rem] font-semibold underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
          >
            Let&apos;s talk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="relative z-50 py-2 text-[0.9375rem] font-semibold underline decoration-accent decoration-2 underline-offset-[6px] md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="absolute inset-0 z-20 overflow-y-auto bg-deep/[0.97] px-6 pt-28 pb-10 md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {panels.map((panel, i) => (
            <li key={panel.id}>
              <a
                href={`#${panel.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(i);
                }}
                className="flex items-baseline gap-4 py-2 font-display text-5xl uppercase"
              >
                <span className="font-sans text-sm text-paper/50">{String(i + 1).padStart(2, "0")}</span>
                {panel.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 bg-gradient-to-t from-deep/95 via-deep/50 to-transparent px-5 pt-12 pb-4 md:px-8 md:pb-6">
        <p className="text-sm text-paper/70">
          <span className="font-semibold text-paper">{String(active + 1).padStart(2, "0")}</span>
          <span className="mx-2">/</span>
          {String(panels.length).padStart(2, "0")}
          <span className="ml-4 hidden md:inline">
            {profile.role} · {profile.location}
          </span>
        </p>
        <div className="pointer-events-auto flex items-center gap-3 md:gap-4">
          <ControlButton label="Previous page" disabled={active === 0} onClick={() => stepBy(-1)} flip />
          <div className="relative hidden h-px w-40 bg-paper/25 sm:block" aria-hidden>
            <div
              className="absolute inset-0 origin-left bg-paper transition-transform duration-700"
              style={{ transform: `scaleX(${active / (panels.length - 1)})` }}
            />
          </div>
          <ControlButton label={isLast ? "Back to start" : "Next page"} onClick={() => stepBy(1)} />
        </div>
      </footer>

      <div
        ref={hintEl}
        aria-hidden
        className="pointer-events-none absolute bottom-24 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 rounded-md bg-deep/85 px-5 py-3 opacity-0 transition-opacity duration-300 md:bottom-28"
      >
        <p className="text-xs tracking-[0.2em] whitespace-nowrap uppercase">
          <span className="text-paper/60">Keep scrolling</span> <span data-hint-label className="text-paper" />
        </p>
        <div className="h-px w-40 overflow-hidden bg-paper/20">
          <div data-hint-bar className="h-full origin-left scale-x-0 bg-accent transition-transform duration-150" />
        </div>
      </div>

      <ScrollCursor label={isLast ? "Back to start" : "Scroll"} />
      <p className="sr-only" aria-live="polite">
        {panels[active].label}
      </p>
    </div>
  );
}

const PanelSection = memo(function PanelSection({
  panel,
  shown,
  isActive,
  step,
  register,
}: {
  panel: DeckPanel;
  shown: boolean;
  isActive: boolean;
  step?: number;
  register: (el: HTMLElement | null) => void;
}) {
  return (
    <section
      id={panel.id}
      ref={register}
      aria-label={panel.label}
      aria-hidden={!isActive}
      className="absolute inset-0 z-10"
      style={{ visibility: shown ? "visible" : "hidden", "--step": step } as CSSProperties}
    >
      {panel.content}
    </section>
  );
});

function ControlButton({
  label,
  onClick,
  disabled,
  flip,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid size-12 place-items-center rounded-full border border-paper/30 bg-deep/50 transition-colors hover:border-paper disabled:opacity-30 md:size-14"
    >
      <svg
        viewBox="0 0 24 24"
        className={`size-5 ${flip ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </button>
  );
}

function ScrollCursor({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const target = { x: window.innerWidth * 0.75, y: window.innerHeight * 0.5 };
    const pos = { ...target };
    let frame = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const settled = Math.abs(target.x - pos.x) < 0.2 && Math.abs(target.y - pos.y) < 0.2;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    let state = "";
    let visible = false;
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const next = e.target instanceof Element && e.target.closest("a, button") ? "small" : "";
      if (next !== state) {
        state = next;
        el.dataset.state = next;
      }
      if (!visible) {
        visible = true;
        el.style.opacity = "1";
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="group pointer-events-none fixed top-0 left-0 z-40 hidden opacity-0 transition-opacity duration-300 will-change-transform [@media(pointer:fine)]:block"
    >
      <div className="grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-paper/40 bg-paper/10 text-center text-[0.7rem] leading-tight tracking-[0.18em] uppercase transition-transform duration-300 group-data-[state=small]:scale-[0.35] group-data-[state=small]:text-transparent">
        {label}
      </div>
    </div>
  );
}
