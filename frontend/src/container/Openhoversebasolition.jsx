import React from 'react'
import {motion} from"framer-motion"
import { NavLink } from 'react-router-dom'

const Openhoversebasolition = () => {
    return (
        <motion.ul
        className="absolute -left-5 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <li>
          <NavLink 
            to="/notes/class9" 
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Class 9
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/notes/class10" 
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Class 10
          </NavLink>
        </li>
      </motion.ul>
    )
}

export default Openhoversebasolition