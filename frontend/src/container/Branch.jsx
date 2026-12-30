import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Building2, GraduationCap, Languages, NotebookPen, Trophy } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

const cards = [
  { title: "LeetCode Solutions", description: "Learn data structures and algorithms with step-by-step explanations, patterns, dry runs, and solutions in C++, Java, Python, and JavaScript.", label: "Featured learning track", accent: "orange", href: "/leetcode", icon: "leetcode" },
  { title: "JEE / NEET Mock Tests", description: "Experience exam-style mock tests and focused practice for JEE and NEET.", label: "Practice tests", accent: "blue", icon: GraduationCap, exams: [{ label: "JEE", href: "/jeetest" }, { label: "NEET", href: "/neettest" }] },
  { title: "Assam Board", description: "Explore Assam Board notes, chapter explanations, and previous-year question solutions.", label: "Choose your language", accent: "green", icon: BookOpen, languages: [{ label: "অসমীয়া", href: "/assamboard/assamese" }, { label: "English", href: "/assamboard/english" }] },
  { title: "Other Boards", description: "CBSE, ICSE, and state-board resources with clear explanations and exam-focused solutions.", label: "Coming soon", accent: "violet", icon: Languages, comingSoon: true },
  { title: "UPSC Notes", description: "Topic-wise notes and focused explanations for civil services preparation.", label: "Coming soon", accent: "amber", icon: NotebookPen, comingSoon: true },
  { title: "Government Exam Preparation", description: "Year-wise previous-year questions and structured practice resources.", label: "Coming soon", accent: "rose", icon: Trophy, comingSoon: true },
  { title: "CS / IT Interview Experiences", description: "Real interview experiences, questions, and preparation insights organised company-wise.", label: "Company-wise collection · Coming soon", accent: "cyan", icon: Building2, companies: ["MathCo", "Infosys"], comingSoon: true },
];

const accents = {
  orange: "bg-surface-soft text-primary border-border",
  blue: "bg-surface-soft text-primary border-border",
  green: "bg-surface-soft text-primary border-border",
  violet: "bg-surface-soft text-primary border-border",
  amber: "bg-surface-soft text-primary border-border",
  rose: "bg-surface-soft text-primary border-border",
  cyan: "bg-surface-soft text-primary border-border",
};

function Branch() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:px-10">
      <header className="mx-auto mb-9 max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">Learn · Practise · Succeed</p>
        <h2 className="text-3xl font-extrabold tracking-tight text-text sm:text-4xl">Choose your learning path</h2>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">Exam preparation, board solutions, and coding interview resources — all in one place.</p>
      </header>
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          const body = (
            <article className={`flex h-full min-h-[270px] flex-col rounded-2xl border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${card.accent === "orange" ? "border-border ring-1 ring-border" : "border-border hover:border-border-strong"}`}>
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className={`grid size-14 shrink-0 place-items-center rounded-2xl ${accents[card.accent]}`}>
                  {card.icon === "leetcode" ? <SiLeetcode size={31} /> : <Icon size={29} strokeWidth={1.8} />}
                </div>
                <span className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold ${accents[card.accent]}`}>{card.label}</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-text">{card.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{card.description}</p>
              {card.languages && <div className="mt-5"><p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted"><Languages size={14} /> Select language</p><div className="flex flex-wrap gap-2">{card.languages.map((language, i) => <Link key={language.href} to={language.href} className={`inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${i === 0 ? "bg-primary hover:bg-primary-hover focus-visible:outline-primary" : "bg-text hover:bg-text focus-visible:outline-text"}`}>{language.label}<ArrowUpRight className="ml-1.5" size={14} /></Link>)}</div></div>}
              {card.exams && <div className="mt-5 flex gap-2">{card.exams.map((exam) => <Link key={exam.href} to={exam.href} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover">{exam.label}<ArrowUpRight className="ml-1 inline" size={14} /></Link>)}</div>}
              {card.companies && <div className="mt-5 flex flex-wrap gap-2">{card.companies.map((company) => <span key={company} className="rounded-md border border-border bg-bg px-2.5 py-1 text-xs font-semibold text-text">{company}</span>)}</div>}
              {card.href && <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore solutions<ArrowUpRight size={16} /></div>}
              {card.comingSoon && <p className="mt-5 text-xs font-semibold text-muted">More resources are being prepared.</p>}
            </article>
          );
          return card.href ? <Link key={card.title} to={card.href} className="block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{body}</Link> : <div key={card.title} className="h-full">{body}</div>;
        })}
      </div>
    </section>
  );
}

export default Branch;
