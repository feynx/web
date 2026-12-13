import { profile, highlights, skills, education } from "../data/portfolio.js";

const numAccent = ["text-ember", "text-peach", "text-rose", "text-magenta"];

/**
 * Step 7 hero: approved Step 6 layout, but photo is now MEDIUM + CIRCLE
 * (like the reference): right side, gradient moon-disc behind, text left.
 * All fonts JetBrains Mono (Claude Code style).
 */
export default function Hero() {
  const stats = [
    { value: "5+", label: "Years in IT" },
    { value: String(skills.length), label: "Core skills" },
    { value: String(education.length), label: "Certificates" },
  ];
  return (
    <section id="top" className="relative overflow-hidden text-cream">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 88%, #4a2233 0, transparent 55%), radial-gradient(circle at 12% 8%, #3d1a30 0, transparent 50%), linear-gradient(160deg, #1b0710 0%, #230a16 55%, #160510 100%)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,#1b0710_97%)]" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-6">
        <div className="flex flex-col items-center gap-10 pt-14 sm:flex-row sm:items-center sm:justify-between">
          {/* text block */}
          <div className="max-w-xl text-center sm:text-left">
            <span className="inline-block rounded-full border border-line/80 bg-ink/60 px-4 py-1.5 font-mono text-sm text-peach">
              ❯ {profile.greeting}
            </span>
            <h1 className="mt-5 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-[1.08] tracking-tight">
              {profile.name.split(" ")[0]}{" "}
              <span className="bg-gradient-to-r from-[#e07a4a] via-[#c4657f] to-[#a8609c] bg-clip-text text-transparent">
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>
            <p className="mt-2 font-display text-lg font-bold text-blush sm:text-xl">{profile.role}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-blush">{profile.tagline}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{profile.heroDescription}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
              <a href="#contact" className="inline-flex min-h-11 items-center rounded-full bg-[#d9541e] px-6 font-mono font-semibold text-cream transition hover:bg-[#c65a35]">Hire Me</a>
              <a href={profile.cv} download className="inline-flex min-h-11 items-center rounded-full border border-cream/50 bg-ink/40 px-6 font-mono font-semibold transition hover:border-peach hover:text-peach">Download CV</a>
            </div>
          </div>

          {/* medium circle photo with gradient moon-disc behind it */}
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full opacity-45 blur-[2px]"
              style={{ background: "radial-gradient(circle at 35% 30%, #7a353d 0%, #55203a 55%, #3f1650 100%)" }}
            />
            <img
              src={profile.heroImage}
              alt={profile.name}
              className="relative h-64 w-64 rounded-full border border-line/80 object-cover object-top shadow-[0_0_36px_-10px_rgba(255,106,43,.35)] sm:h-80 sm:w-80"
            />
          </div>
        </div>

        {/* bottom: numbered strip + stats pill bar (Step 6, approved) */}
        <div className="mt-12 pb-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/15 pt-5 font-mono text-sm md:grid-cols-4">
            {highlights.map((h, i) => (
              <span key={h}>
                <span className={`font-bold ${numAccent[i % 4]}`}>#{String(i + 1).padStart(2, "0")}</span>{" "}
                <span className="font-semibold text-cream">{h}</span>
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 rounded-full border border-white/12 bg-ink/60 px-6 py-4 font-mono text-sm backdrop-blur-md">
            <span className="text-[11px] uppercase leading-tight tracking-wide text-muted">
              Trusted with<br />real infra work
            </span>
            {stats.map((s) => (
              <span key={s.label} className="flex items-baseline gap-2">
                <b className="font-display text-xl text-peach">{s.value}</b>
                <span className="text-blush">{s.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
