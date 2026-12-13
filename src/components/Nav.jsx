import { profile } from "../data/portfolio.js";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <a href="#top" className="font-display text-xl font-bold text-cream">{profile.brand}</a>
        <div className="flex items-center gap-6 text-cream">
          <a className="hover:text-ember" href="#journey">Journey</a>
          <a className="hover:text-ember" href="#skills">Skills</a>
          <a className="hover:text-ember" href="#about">About</a>
          <a href="#contact" className="inline-flex min-h-11 items-center rounded-full bg-[#d9541e] font-mono px-5 font-mono font-semibold text-cream hover:bg-[#c65a35]">
            Contact me
          </a>
        </div>
      </div>
    </nav>
  );
}
