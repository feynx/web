import { journey, education, experience } from "../data/portfolio.js";

const dot = {
  ember: "bg-ember", peach: "bg-peach",
  rose: "bg-rose", magenta: "bg-magenta",
};
const text = { ember: "text-ember", peach: "text-peach", rose: "text-rose", magenta: "text-magenta" };

function Row({ date, title, body, accent = "peach" }) {
  return (
    <li className="relative pb-8 pl-10 last:pb-0">
      <span className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full ${dot[accent]}`} />
      <span className={`text-sm font-semibold ${text[accent]}`}>{date}</span>
      <h4 className="mt-1 font-display text-lg font-bold text-cream">{title}</h4>
      <p className="mt-1 max-w-2xl leading-relaxed text-muted">{body}</p>
    </li>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-5xl px-6 pt-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-peach">Education · Work · Growth</p>
      <h2 className="mb-10 mt-2 font-display text-3xl font-bold">My journey</h2>

      <ol className="relative ml-2 border-l-2 border-line">
        {journey.map((j) => (
          <Row key={j.title} date={j.date} title={j.title} body={j.description} accent={j.accent} />
        ))}
      </ol>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="mb-6 font-display text-xl font-bold text-peach">Education & Certificates</h3>
          <ol className="relative ml-2 border-l-2 border-line">
            {education.map((e) => <Row key={e.title} date={e.date} title={e.title} body={e.text} />)}
          </ol>
        </div>
        <div>
          <h3 className="mb-6 font-display text-xl font-bold text-peach">Work Experience</h3>
          <ol className="relative ml-2 border-l-2 border-line">
            {experience.map((e) => <Row key={e.title} date={e.date} title={e.title} body={e.text} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}
