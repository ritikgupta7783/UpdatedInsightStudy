import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthstore.js';
import Openhoversebasolition from './Openhoversebasolition.jsx';
import { AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const dropdownRef = useRef(null);

  const { authUser } = useAuthStore();
  const { logout } = useAuthStore();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsClicked(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Determine if mobile view
  const isMobile = window.innerWidth < 768;

  return (
    <div className="flex items-center justify-between w-full h-16 px-4 md:px-11 bg-surface text-text border-b border-border">
      <Link to="/" className='font-bold text-xl md:text-2xl'>Insight Study</Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 font-medium">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/pyq-solutions">PYQ Solutions</NavLink>
        <span 
          className="relative cursor-pointer inline-block"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          ref={dropdownRef}
        >
          <p>SEBA Solution</p>
          <AnimatePresence>
            {isHovered && <Openhoversebasolition />}
          </AnimatePresence>
        </span>
        <NavLink to="/about">About us</NavLink>
        <NavLink to="/contact">Contact us</NavLink>
        {!authUser && (
          <>
            <NavLink to="/login">
              <button className="cursor-pointer bg-sky-600 rounded-3xl py-1 px-4 text-white">
                Login
              </button>
            </NavLink>
            <NavLink to="/signup">
              <button className="cursor-pointer bg-sky-600 rounded-3xl py-1 px-4 text-white">
                Signup
              </button>
            </NavLink>
          </>
        )}
        {authUser && (
          <button className="cursor-pointer bg-sky-600 rounded-full p-3 text-white" onClick={logout}>
            Logout
          </button>
        )}
      </div>

      {/* Mobile menu */}
      <div className="md:hidden z-100">
        <div className="cursor-pointer text-4xl" onClick={() => setOpen((prev) => !prev)}>
          {open ? "✕" : "≡"}
        </div>

        {/* mobile menu list */}
        <div className={`w-full h-screen flex flex-col items-center justify-center gap-8 text-lg font-medium text-black absolute backdrop-blur-lg bg-white/30 top-16 transition-all duration-300 ease-in-out ${open ? "-right-0" : "right-[100%]"}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/pyq-solutions" onClick={() => setOpen(false)}>PYQ Solutions</NavLink>
          <span 
            className="relative cursor-pointer inline-block" 
            ref={dropdownRef}
            onClick={(e) => {
              e.stopPropagation();
              setIsClicked(!isClicked);
            }}
          >
            <p>SEBA Solution</p>
            <AnimatePresence>
              {isClicked && <Openhoversebasolition />}
            </AnimatePresence>
          </span>
          <NavLink to="/about" onClick={() => setOpen(false)}>About us</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact us</NavLink>
          {!authUser && (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)}>
                <button className="cursor-pointer bg-sky-600 rounded-3xl py-1 px-4 text-white">
                  Login
                </button>
              </NavLink>
              <NavLink to="/signup" onClick={() => setOpen(false)}>
                <button className="cursor-pointer bg-sky-600 rounded-3xl py-1 px-4 text-white">
                  Signup
                </button>
              </NavLink>
            </>
          )}
          {authUser && (
            <button 
              className="cursor-pointer bg-sky-600 rounded-full p-3 text-white" 
              onClick={() => {
                logout();
                setOpen(false);
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navbar;