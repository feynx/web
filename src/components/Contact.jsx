import { profile, socials } from "../data/portfolio.js";

const input =
  "w-full font-mono rounded-xl border border-line bg-ink/70 px-4 py-3 text-cream placeholder:text-muted/70 focus:border-ember focus:outline-none";

export default function Contact() {
  return (
    <footer id="contact" className="text-cream" style={{ background: "linear-gradient(90deg,#5f1f1f,#4c1739,#2a1030)" }}>
      <div className="mx-auto max-w-5xl px-6 py-14">
        <div className="grid gap-10 rounded-[24px] border border-white/25 bg-ink/25 p-8 backdrop-blur-sm sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-peach">Contact</p>
            <h2 className="mb-4 mt-2 font-display text-3xl font-bold leading-tight">Have an opening or a project?</h2>
            <p className="mb-8 leading-relaxed text-blush">
              Junior DevOps / IT role, freelance network work, or just a question — send a message and I&apos;ll reply.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.slice(0, 2).map((s, i) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  className={`inline-flex min-h-12 items-center rounded-xl px-6 font-semibold ${i === 0 ? "bg-white text-[#1e1b4b]" : "border border-white hover:border-ember hover:text-ember"}`}>
                  {s.label}
                </a>
              ))}
            </div>
            <div className="mt-6 font-mono text-sm leading-relaxed text-blush">
              <p><a href={`mailto:${profile.email}`} className="hover:text-ember">{profile.email}</a></p>
              <p>{profile.phone} · {profile.location}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-blush">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-ember">{s.label}</a>
              ))}
            </div>
          </div>

          <form className="grid content-start gap-4" action={`https://formspree.io/f/${profile.formspreeId}`} method="POST">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={input} name="name" placeholder="Full Name" required />
              <input className={input} name="email" type="email" placeholder="Email Address" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={input} name="phone" placeholder="Mobile Number" />
              <input className={input} name="subject" placeholder="Email Subject" required />
            </div>
            <textarea className={input} name="message" placeholder="Your Message" rows="5" required />
            <button type="submit" className="min-h-12 rounded-full bg-ember px-8 font-mono font-semibold text-ink hover:bg-peach">Send Message</button>
          </form>
        </div>
        <p className="mt-8 text-center text-sm text-blush/80">Copyright © {new Date().getFullYear()} {profile.name} — Feynx.</p>
      </div>
    </footer>
  );
}
