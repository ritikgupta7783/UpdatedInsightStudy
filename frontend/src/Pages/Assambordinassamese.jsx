import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AssameseClassSelection = () => {
  const [activeHover, setActiveHover] = useState(null);

  const options = {
    junior: {
      title: "শ্ৰেণী ৮ - ১০",
      items: [
        { id: 'class8', name: "শ্ৰেণী ৮", path: "/class8" },
        { id: 'class9', name: "শ্ৰেণী ৯", path: "/class9" },
        { id: 'class10', name: "শ্ৰেণী ১০", path: "/class10" }
      ]
    },
    senior11: {
      title: "শ্ৰেণী ১১",
      items: [
        { id: 'science11', name: "বিজ্ঞান", path: "/class11/science" },
        { id: 'commerce11', name: "বাণিজ্য", path: "/class11/commerce" },
        { id: 'arts11', name: "কলা", path: "/class11/arts" }
      ]
    },
    senior12: {
      title: "শ্ৰেণী ১২",
      items: [
        { id: 'science12', name: "বিজ্ঞান", path: "/class12/science" },
        { id: 'commerce12', name: "বাণিজ্য", path: "/class12/commerce" },
        { id: 'arts12', name: "কলা", path: "/class12/arts" }
      ]
    }
  };

  return (
    <div className="min-h-screen md:min-h-[80vh] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 20 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            আপোনাৰ শ্ৰেণী নিৰ্বাচন কৰক
          </h1>
          <p className="text-gray-600">আপোনাৰ শিক্ষাৰ পথ বাছি লওক</p>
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

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} অসমীয়া মাধ্যম শিক্ষা</p>
        </div>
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
            <Link
              to={item.path}
              className={`block py-2 px-4 rounded-lg text-center transition-all duration-200 font-medium
                ${activeHover === item.id ? 
                  'bg-green-600 text-white shadow-md' : 
                  'bg-green-100 text-green-800 hover:bg-green-200'}`}
            >
              {item.name}
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default AssameseClassSelection;