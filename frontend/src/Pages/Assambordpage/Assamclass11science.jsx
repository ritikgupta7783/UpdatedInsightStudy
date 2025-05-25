import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Class11ScienceSubjects = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSubject, setActiveSubject] = useState(null);

  const subjects = [
    {
      name: "Physics",
      icon: "⚛️",
      description: "Explore matter, energy, and fundamental forces of nature",
      color: "bg-blue-100/80 text-blue-900"
    },
    {
      name: "Chemistry",
      icon: "🧪",
      description: "Study composition, structure, and properties of matter",
      color: "bg-purple-100/80 text-purple-900"
    },
    {
      name: "Biology",
      icon: "🧬",
      description: "Understand living organisms and life processes",
      color: "bg-green-100/80 text-green-900"
    },
    {
      name: "Mathematics",
      icon: "📐",
      description: "Master abstract concepts and logical reasoning",
      color: "bg-amber-100/80 text-amber-900"
    },
    {
      name: "Computer Science",
      icon: "💻",
      description: "Learn programming and computational thinking",
      color: "bg-indigo-100/80 text-indigo-900"
    },
    {
      name: "English",
      icon: "📚",
      description: "Enhance communication and literary analysis skills",
      color: "bg-rose-100/80 text-rose-900"
    },
    {
      name: "Physical Education",
      icon: "🏃",
      description: "Develop fitness and sports knowledge",
      color: "bg-red-100/80 text-red-900"
    },
    {
      name: "Optional Subject",
      icon: "➕",
      description: "Choose your specialized subject",
      color: "bg-teal-100/80 text-teal-900"
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-6xl text-blue-600"
        >
          🔬
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen md:min-h-[80vh] flex flex-col text-slate-800 font-sans overflow-x-hidden">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-12 text-center"
      >
        <div className="relative z-10">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600"
          >
            Class 11 Science
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 text-lg text-slate-600 font-medium"
          >
            Explore the wonders of scientific knowledge
          </motion.p>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-grow container relative bottom-5 mx-auto px-4 sm:px-6 py-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6 sm:p-8 md:p-10 border border-slate-200"
        >
          <motion.h2
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold text-slate-800 text-center mb-10"
          >
            <span className="relative inline-block">
              <span className="relative z-10">Science Subjects</span>
              <span className="absolute bottom-1 left-0 right-0 h-2 bg-blue-100/60 z-0"></span>
            </span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {subjects.map((subject, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.07 }}
                whileHover={{ y: -3 }}
                className="relative"
              >
                <div
                  className={`block group relative overflow-hidden rounded-xl p-5 h-full ${subject.color} border border-slate-200/70 hover:border-slate-300 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer`}
                  onClick={() => setActiveSubject(activeSubject === index ? null : index)}
                >
                  <div className="flex flex-col items-start">
                    <span className="text-3xl mb-3 opacity-90">{subject.icon}</span>
                    <h3 className="text-lg font-semibold mb-2">{subject.name}</h3>
                    <AnimatePresence>
                      {activeSubject === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="w-full"
                        >
                          <p className="text-sm mt-2 opacity-90 mb-3">
                            {subject.description}
                          </p>
                          <Link
                            to={`/assamboard/english/class11/science/${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
                            className="w-full inline-flex justify-center items-center px-4 py-2 text-sm font-medium rounded-md bg-white/90 hover:bg-blue-300 transition-colors shadow-sm border border-slate-300/50 hover:border-slate-400/50"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Go to Course →
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-blue-400/80"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: activeSubject === index ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Class11ScienceSubjects;