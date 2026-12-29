import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function Openhoversebasolition({ className = "" }) {
  const linkClass = ({ isActive }) =>
    `block min-h-11 rounded-md px-4 py-2 transition-colors hover:bg-surface-soft focus-visible:bg-surface-soft ${isActive ? "font-semibold text-primary" : "text-text"}`;

  return (
    <motion.ul
      role="menu"
      aria-label="SEBA class solutions"
      className={`z-50 rounded-lg border border-border bg-surface p-1 shadow-overlay ${className}`}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
    >
      <li role="none"><NavLink role="menuitem" to="/notes/class9" className={linkClass}>Class 9</NavLink></li>
      <li role="none"><NavLink role="menuitem" to="/notes/class10" className={linkClass}>Class 10</NavLink></li>
    </motion.ul>
  );
}
