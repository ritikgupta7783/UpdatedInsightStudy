import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { Link } from "react-router-dom";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61576219517397", Icon: FaFacebook },
  { label: "Instagram", href: "https://www.instagram.com/insightstudy.in?igsh=MW84djdva3RhbHk0cQ==", Icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/insight-study-aba83a367?utm_source=share&utm_campaign=share_via&utm_content=profile", Icon: FaLinkedin },
  { label: "YouTube", href: "https://youtube.com/@ritikgupta7783?si=9p3vY33-lbsnOV1I", Icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="mt-0 bg-text pt-12 pb-6 text-white">
      <div className="mx-auto w-full max-w-page px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <section>
            <h2 className="mb-4 text-2xl font-bold text-white">Insight Study</h2>
            <p className="mb-4 text-white/80">Empowering students with quality education and resources to unlock their full potential.</p>
            <div className="flex items-center gap-4">
              {socialLinks.map(({label, href, Icon}) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit Insight Study on ${label}`} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-white/80 transition hover:bg-white/10 hover:text-white">
                  <Icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
          <section>
            <h3 className="mb-4 text-xl font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-white/80">
              <li><Link to="/" className="text-inherit hover:text-white">Home</Link></li>
              <li><Link to="/assamboard/english" className="text-inherit hover:text-white">Assam Board</Link></li>
              <li><Link to="/test" className="text-inherit hover:text-white">Mock Tests</Link></li>
              <li><Link to="/pyq-solutions" className="text-inherit hover:text-white">PYQ Solutions</Link></li>
              <li><Link to="/blog" className="text-inherit hover:text-white">Blog</Link></li>
            </ul>
          </section>
          <section>
            <h3 className="mb-4 text-xl font-semibold text-white">Resources</h3>
            <ul className="space-y-2 text-white/80">
              <li><Link to="/privacy" className="text-inherit hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/termsandcondition" className="text-inherit hover:text-white">Terms &amp; Conditions</Link></li>
              <li><Link to="/contact" className="text-inherit hover:text-white">Contact Us</Link></li>
            </ul>
          </section>
          <section>
            <h3 className="mb-4 text-xl font-semibold text-white">Contact Us</h3>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-start gap-2"><MdEmail className="mt-1 shrink-0" aria-hidden="true" /><a href="mailto:insightstudy.in.info@gmail.com" className="break-all text-inherit hover:text-white">insightstudy.in.info@gmail.com</a></li>
              <li className="flex items-start gap-2"><MdPhone className="mt-1 shrink-0" aria-hidden="true" /><span>6002044101</span></li>
              <li className="flex items-start gap-2"><MdLocationOn className="mt-1 shrink-0" aria-hidden="true" /><span>Assam, India</span></li>
            </ul>
          </section>
        </div>
        <div className="mt-8 border-t border-white/20 pt-6 text-center text-sm text-white/80">
          <p>&copy; {new Date().getFullYear()} Insight Study. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
