import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { useAuthStore } from "../store/useAuthstore.js";
import Openhoversebasolition from "./Openhoversebasolition.jsx";

const navLinkClass = ({ isActive }) =>
  `min-h-11 inline-flex items-center transition-colors hover:text-primary focus-visible:text-primary ${isActive ? "text-primary font-semibold" : "text-text"}`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sebaOpen, setSebaOpen] = useState(false);
  const [mobileSebaOpen, setMobileSebaOpen] = useState(false);
  const desktopMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const location = useLocation();
  const { authUser, logout } = useAuthStore();

  useEffect(() => {
    setMobileOpen(false);
    setSebaOpen(false);
    setMobileSebaOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileOpen]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (desktopMenuRef.current && !desktopMenuRef.current.contains(event.target)) setSebaOpen(false);
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) setMobileSebaOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSebaOpen(false);
        setMobileSebaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
  };

  const authLinks = authUser ? (
    <button type="button" onClick={handleLogout} className="ui-btn ui-btn-primary">Logout</button>
  ) : (
    <>
      <NavLink to="/login" className={navLinkClass}>Login</NavLink>
      <NavLink to="/signup" className="ui-btn ui-btn-primary">Signup</NavLink>
    </>
  );

  return (
    <header className="relative z-50 w-full border-b border-border bg-surface text-text">
      <nav aria-label="Main navigation" className="mx-auto flex h-16 w-full max-w-page items-center justify-between px-4 md:px-11">
        <Link to="/" className="rounded-sm text-xl font-bold text-text md:text-2xl">Insight Study</Link>

        <div className="hidden items-center gap-6 font-medium md:flex">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/pyq-solutions" className={navLinkClass}>PYQ Solutions</NavLink>
                <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
          <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
          <div className="relative" ref={desktopMenuRef}>
            <button type="button" className={`${navLinkClass({isActive: sebaOpen})} gap-1`} aria-expanded={sebaOpen} aria-haspopup="true" onClick={() => setSebaOpen(value => !value)}>
              SEBA Solution <ChevronDown size={16} aria-hidden="true" />
            </button>
            <AnimatePresence>{sebaOpen && <Openhoversebasolition className="absolute left-0 top-full mt-2 w-40" />}</AnimatePresence>
          </div>
          <NavLink to="/about" className={navLinkClass}>About us</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact us</NavLink>
          {authLinks}
        </div>

        <button type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-text hover:bg-surface-soft md:hidden" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(value => !value)}>
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 top-16 z-40 bg-text/40 md:hidden" onClick={() => setMobileOpen(false)}>
            <div id="mobile-navigation" ref={mobileMenuRef} role="dialog" aria-modal="true" aria-label="Mobile navigation" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-surface px-6 py-6 text-text shadow-overlay" onClick={event => event.stopPropagation()}>
              <div className="flex flex-col gap-2 text-base font-medium">
                <NavLink to="/" end className={navLinkClass}>Home</NavLink>
                <NavLink to="/pyq-solutions" className={navLinkClass}>PYQ Solutions</NavLink>
                <div>
                  <button type="button" className="flex min-h-11 w-full items-center justify-between text-left" aria-expanded={mobileSebaOpen} onClick={() => setMobileSebaOpen(value => !value)}>
                    SEBA Solution <ChevronDown size={18} className={mobileSebaOpen ? "rotate-180" : ""} />
                  </button>
                  {mobileSebaOpen && <div className="pl-4"><Openhoversebasolition className="mt-1 w-full" /></div>}
                </div>
                <NavLink to="/about" className={navLinkClass}>About us</NavLink>
                <NavLink to="/contact" className={navLinkClass}>Contact us</NavLink>
                <div className="mt-3 flex flex-wrap items-center gap-3">{authLinks}</div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
