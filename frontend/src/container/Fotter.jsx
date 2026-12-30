import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { Link } from "react-router-dom";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61576219517397", Icon: FaFacebook },
  { label: "Instagram", href: "https://www.instagram.com/insightstudy.in?igsh=MW84djdva3RhbHk0cQ==", Icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/insight-study-aba83a367?utm_source=share&utm_campaign=share_via&utm_content=profile", Icon: FaLinkedin },
  { label: "YouTube", href: "https://youtube.com/@ritikgupta7783?si=9p3vY33-lbsnOV1I", Icon: FaYoutube },
];

const linkGroups = [
  {
    title: "Coding & DSA",
    links: [
      { label: "LeetCode Solutions", to: "/leetcode" },
      { label: "Top Interview 150", to: "/leetcode/top-interview-150" },
    ],
    comingSoon: ["SQL 50"],
  },
  {
    title: "Study Resources",
    links: [
      { label: "Assam Board", to: "/assamboard/english" },
      { label: "Class 9 Notes", to: "/notes/class9" },
      { label: "Class 10 Notes", to: "/notes/class10" },
      { label: "PYQ Solutions", to: "/pyq-solutions" },
      { label: "Blog & Articles", to: "/blog" },
    ],
  },
  {
    title: "Exams & Practice",
    links: [
      { label: "JEE Preparation", to: "/jee" },
      { label: "NEET Preparation", to: "/neet" },
      { label: "Mock Tests", to: "/test" },
      { label: "JEE Mock Test", to: "/jeetest" },
      { label: "NEET Mock Test", to: "/neettest" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Home", to: "/" },
      { label: "About Us", to: "/about" },
      { label: "Contact Us", to: "/contact" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms & Conditions", to: "/termsandcondition" },
    ],
  },
];

const footerLinkClass = "block min-h-8 py-1 text-sm text-white/75 transition-colors hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Footer() {
  return (
    <footer className="mt-0 bg-text pt-12 pb-6 text-white">
      <div className="mx-auto w-full max-w-page px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <section>
            <h2 className="mb-4 text-2xl font-bold text-white">Insight Study</h2>
            <p className="mb-4 max-w-xs text-sm leading-6 text-white/80">Empowering students with quality education, coding practice and learning resources to unlock their full potential.</p>
            <div className="flex flex-wrap items-center gap-2" aria-label="Social media links">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit Insight Study on ${label}`} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <Icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-4 text-lg font-semibold text-white">{group.title}</h2>
              <ul className="space-y-1">
                {group.links.map(({ label, to }) => (
                  <li key={to}><Link to={to} className={footerLinkClass}>{label}</Link></li>
                ))}
                {group.comingSoon?.map((label) => (
                  <li key={label} className="flex min-h-8 items-center gap-2 py-1 text-sm text-white/50">
                    <span>{label}</span>
                    <span className="rounded-full border border-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">Soon</span>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <section className="sm:col-span-2 lg:col-span-1">
            <h2 className="mb-4 text-lg font-semibold text-white">Contact</h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2"><MdEmail className="mt-1 shrink-0" aria-hidden="true" /><a href="mailto:insightstudy.in.info@gmail.com" className="break-all text-inherit hover:text-white">insightstudy.in.info@gmail.com</a></li>
              <li className="flex items-start gap-2"><MdPhone className="mt-1 shrink-0" aria-hidden="true" /><span>6002044101</span></li>
              <li className="flex items-start gap-2"><MdLocationOn className="mt-1 shrink-0" aria-hidden="true" /><span>Assam, India</span></li>
            </ul>
          </section>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Insight Study. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
