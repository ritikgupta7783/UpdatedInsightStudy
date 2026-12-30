import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Building2, FileText, GraduationCap, Languages, NotebookPen, Trophy } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

const sections = [
  { title: "Assam Board", icon: BookOpen, description: "Explore Assam Board notes, chapter explanations, and previous-year question solutions.", links: [["Class 9", "/assamboard/english/class9"], ["Class 10", "/assamboard/english/class10"], ["Class 11 Science", "/assamboard/english/class11/science"], ["অসমীয়া (coming soon)", "/assamboard/assamese"]] },
  { title: "PYQ Solutions", icon: FileText, description: "Year-wise previous-year question papers with solutions.", links: [["Physics 2024", "/class-12-physics/2024"], ["Chemistry 2024", "/class-12-chemistry/2024"], ["All subjects", "/pyq-solutions"]] },
  { title: "LeetCode Solutions", icon: SiLeetcode, description: "Learn data structures and algorithms with step-by-step explanations, patterns, dry runs, and solutions in C++, Java, Python, and JavaScript.", links: [["Top Interview 150", "/leetcode/top-interview-150"], ["All series", "/leetcode"]] },
  { title: "JEE / NEET Mock Tests", icon: GraduationCap, description: "Experience exam-style mock tests and focused practice for JEE and NEET.", links: [["JEE mock test", "/jeetest"], ["NEET mock test", "/neettest"]] },
];

const upcoming = [
  { title: "Other Boards", icon: Languages, description: "CBSE, ICSE, and state-board resources with clear explanations and exam-focused solutions." },
  { title: "UPSC Notes", icon: NotebookPen, description: "Topic-wise notes and focused explanations for civil services preparation." },
  { title: "Government Exam Preparation", icon: Trophy, description: "Year-wise previous-year questions and structured practice resources." },
  { title: "CS / IT Interview Experiences", icon: Building2, description: "Real interview experiences, questions, and preparation insights organised company-wise." },
];

function Branch() {
  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-page px-4 py-12 text-center md:py-16">
          <p className="text-sm font-semibold text-primary">Insight Study</p>
          <h1 className="mx-auto mt-3 max-w-prose">Notes, solved papers and practice, all in one place</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">For Assam Board students, JEE and NEET aspirants, and anyone preparing for coding interviews.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/notes/class10" className="ui-btn ui-btn-primary">Class 10 notes <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to="/pyq-solutions" className="ui-btn ui-btn-secondary">Previous year questions</Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-page px-4 py-12 md:py-16">
        <section aria-labelledby="study-heading">
          <h2 id="study-heading" className="mb-6">Start studying</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {sections.map(({ title, icon: Icon, description, links }) => (
              <li key={title} className="ui-card flex flex-col p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-surface-soft text-primary"><Icon size={22} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                </div>
                <p className="mt-3 flex-1 text-sm text-muted">{description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {links.map(([label, to]) => (
                    <Link key={to} to={to} className="ui-btn ui-btn-secondary">{label}</Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="soon-heading" className="mt-12">
          <h2 id="soon-heading">Coming soon</h2>
          <p className="mb-6 mt-1 text-muted">More resources are being prepared.</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map(({ title, icon: Icon, description }) => (
              <li key={title} className="rounded-lg border border-dashed border-border-strong p-4">
                <Icon size={20} className="text-muted" aria-hidden="true" />
                <h3 className="mt-2 text-lg">{title}</h3>
                <p className="mt-1 text-sm text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default Branch;
