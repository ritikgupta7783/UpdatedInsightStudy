import { FaFacebook,  FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white relative top-9 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-4 text-white">Insight Studies</h3>
            <p className="text-gray-400 mb-4">
              Empowering students with quality education and resources to unlock their full potential.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61576219517397"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FaFacebook size={20} />
              </a>
      
              <a
                href="https://www.instagram.com/insightstudy.in?igsh=MW84djdva3RhbHk0cQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/insight-study-aba83a367?utm_source=share&utm_campaign=share_via&utm_content=profile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://youtube.com/@ritikgupta7783?si=9p3vY33-lbsnOV1I"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mb-6">
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Courses</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Mock Tests</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Results</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="mb-6">
            <h4 className="text-xl font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">FAQs</a></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition">Privacy Policy</Link></li>
              <li><Link to="/termsandcondition" className="text-gray-400 hover:text-white transition">Terms & Conditions</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="mb-6">
            <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MdEmail className="mt-1 mr-2" />
                <span
                  className="text-gray-400 cursor-pointer hover:text-blue-600"
                  onClick={() => window.location.href = "mailto:insightstudy.in.info@gmail.com"}
                >
                  insightstudy.in.info@gmail.com
                </span>
              </li>
              <li className="flex items-start">
                <MdPhone className="mt-1 mr-2" />
                <span className="text-gray-400">6002044101</span>
              </li>
              <li className="flex items-start">
                <MdLocationOn className="mt-1 mr-2" />
                <span className="text-gray-400">Assam, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Insight Studies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
