import { useEffect, useRef, useState } from "react";
import { skills, profile } from "../data/portfolio.js";

const bar = { ember: "bg-ember", peach: "bg-peach", rose: "bg-rose", magenta: "bg-magenta" };
const textAccent = { ember: "text-ember", peach: "text-peach", rose: "text-rose", magenta: "text-magenta" };

/** Counts 0 -> level when `start` becomes true. */
function Counter({ level, start, delay }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now() + delay;
    const tick = (now) => {
      const p = Math.min(Math.max((now - t0) / 1100, 0), 1);
      setN(Math.round(level * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, level, delay]);
  return <>{n}%</>;
}

/**
 * Step 6 skills — compact modern list in ONE soft panel (was big bento tiles).
 * Thin pill bars, motion fill + count-up kept, same mono font.
 */
export default function Skills() {
  const panelRef = useRef(null);
  const [inView, setInView] = useState(
    () => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("preview")
  );

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section id="skills" className="mx-auto max-w-5xl px-6 pt-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-peach">Toolkit</p>
        <div className="mb-5 mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-3xl font-bold">What I work with</h2>
        </div>

        <div ref={panelRef} className="rounded-[28px] border border-line/70 bg-card/70 p-6 sm:p-7">
          <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {skills.map((s, i) => {
              const delay = i * 90;
              return (
                <div key={s.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${bar[s.accent]}`} />
                      <span className="truncate font-mono text-[15px] font-bold">{s.name}</span>
                    </span>
                    <span className={`shrink-0 font-mono text-sm font-bold tabular-nums ${textAccent[s.accent]}`}>
                      <Counter level={s.level} start={inView} delay={delay} />
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/80">
                    <div
                      className={`shine-bar h-full rounded-full ${bar[s.accent]}`}
                      style={{
                        width: inView ? `${s.level}%` : "0%",
                        transition: `width 1.1s cubic-bezier(.22,1,.36,1) ${delay}ms`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-5xl px-6 py-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-peach">About Me</p>
        <h2 className="mb-6 mt-1 font-display text-3xl font-bold">{profile.role}!</h2>
        <div className="flex flex-wrap items-center gap-8">
          <img src={profile.aboutImage} alt={profile.name}
            className="w-full max-w-70 flex-1 rounded-[24px] border border-line/70 object-cover" />
          <div className="min-w-64 flex-1">
            <p className="leading-relaxed text-muted">{profile.about}</p>
            <a href={profile.cv} download className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#d9541e] px-6 font-mono font-semibold text-cream transition hover:bg-[#c65a35]">
              Download CV
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
