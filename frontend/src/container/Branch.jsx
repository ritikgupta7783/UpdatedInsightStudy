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
  orange: "bg-orange-50 text-orange-700 border-orange-200",
  blue: "bg-blue-50 text-blue-700 border-blue-200",
  green: "bg-emerald-50 text-emerald-800 border-emerald-200",
  violet: "bg-violet-50 text-violet-700 border-violet-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  cyan: "bg-cyan-50 text-cyan-800 border-cyan-200",
};

function Branch() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:px-10">
      <header className="mx-auto mb-9 max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-orange-600">Learn · Practise · Succeed</p>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Choose your learning path</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">Exam preparation, board solutions, and coding interview resources — all in one place.</p>
      </header>
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          const body = (
            <article className={`flex h-full min-h-[270px] flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${card.accent === "orange" ? "border-orange-200 ring-1 ring-orange-100" : "border-slate-200 hover:border-slate-300"}`}>
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className={`grid size-14 shrink-0 place-items-center rounded-2xl ${accents[card.accent]}`}>
                  {card.icon === "leetcode" ? <SiLeetcode size={31} /> : <Icon size={29} strokeWidth={1.8} />}
                </div>
                <span className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold ${accents[card.accent]}`}>{card.label}</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900">{card.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{card.description}</p>
              {card.languages && <div className="mt-5"><p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500"><Languages size={14} /> Select language</p><div className="flex flex-wrap gap-2">{card.languages.map((language, i) => <Link key={language.href} to={language.href} className={`inline-flex min-h-10 items-center rounded-lg px-4 text-sm font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${i === 0 ? "bg-emerald-700 hover:bg-emerald-800 focus-visible:outline-emerald-700" : "bg-slate-900 hover:bg-slate-700 focus-visible:outline-slate-800"}`}>{language.label}<ArrowUpRight className="ml-1.5" size={14} /></Link>)}</div></div>}
              {card.exams && <div className="mt-5 flex gap-2">{card.exams.map((exam) => <Link key={exam.href} to={exam.href} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">{exam.label}<ArrowUpRight className="ml-1 inline" size={14} /></Link>)}</div>}
              {card.companies && <div className="mt-5 flex flex-wrap gap-2">{card.companies.map((company) => <span key={company} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">{company}</span>)}</div>}
              {card.href && <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-700">Explore solutions<ArrowUpRight size={16} /></div>}
              {card.comingSoon && <p className="mt-5 text-xs font-semibold text-slate-400">More resources are being prepared.</p>}
            </article>
          );
          return card.href ? <Link key={card.title} to={card.href} className="block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500">{body}</Link> : <div key={card.title} className="h-full">{body}</div>;
        })}
      </div>
    </section>
  );
}

export default Branch;
