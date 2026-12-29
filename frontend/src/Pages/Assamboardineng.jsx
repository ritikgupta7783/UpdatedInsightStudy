import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const EngClassSelection = () => {
  const [activeHover, setActiveHover] = useState(null);

  

  const options = {
    junior: {
      title: "Class 8 - 10",
      items: [
        { id: 'class8', name: "Class 8", path: "/assamboard/english/class8" },
        { id: 'class9', name: "Class 9", path: "/assamboard/english/class9" },
        { id: 'class10', name: "Class 10", path: "/assamboard/english/class10" }
      ]
    },
    senior11: {
      title: "Class 11",
      items: [
        { id: 'science11', name: "Science", path: "/assamboard/english/class11/science" },
        { id: 'commerce11', name: "Commerce", path: "/assamboard/english/class11/commerce" },
        { id: 'arts11', name: "Arts", path: "/assamboard/english/class11/arts" }
      ]
    },
    senior12: {
      title: "Class 12",
      items: [
        { id: 'science12', name: "Science", path: "/assamboard/english/class12/science", comingSoon: true },
        { id: 'commerce12', name: "Commerce", path: "/assamboard/english/class12/commerce", comingSoon: true },
        { id: 'arts12', name: "Arts", path: "/assamboard/english/class12/arts", comingSoon: true }
      ]
    }
  };

  return (
    <div className="min-h-screen md:min-h-[80vh] mb-10 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 20 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Please select your class
          </h1>
          <p className="text-gray-600">Choose your academic path</p>
        </div>

        {/* Class 8-10 Section */}
        <Section 
          title={options.junior.title} 
          items={options.junior.items} 
          activeHover={activeHover}
          setActiveHover={setActiveHover}
        />

        {/* Class 11 Section */}
        <Section 
          title={options.senior11.title} 
          items={options.senior11.items} 
          activeHover={activeHover}
          setActiveHover={setActiveHover}
        />

        {/* Class 12 Section */}
        <Section 
          title={options.senior12.title} 
          items={options.senior12.items} 
          activeHover={activeHover}
          setActiveHover={setActiveHover}
        />
      </motion.div>
    </div>
  );
};

const Section = ({ title, items, activeHover, setActiveHover }) => {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-3 border-b pb-2">
        {title}
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {items.map((item) => (
          <motion.li
            key={item.id}
            whileHover={{ scale: 1.05 }}
            onHoverStart={() => setActiveHover(item.id)}
            onHoverEnd={() => setActiveHover(null)}
          >
            {item.comingSoon ? <span className="block py-2 px-4 rounded-lg text-center font-medium bg-gray-100 text-gray-500 cursor-not-allowed" aria-disabled="true">{item.name} <span className="block text-xs">Coming soon</span></span> : <Link
              to={item.path}
              className={`block py-2 px-4 rounded-lg text-center transition-all duration-200 font-medium
                ${activeHover === item.id ? 
                  'bg-green-600 text-white shadow-md' : 
                  'bg-green-100 text-green-800 hover:bg-green-200'}`}
            >
              {item.name}
            </Link>}
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default EngClassSelection;