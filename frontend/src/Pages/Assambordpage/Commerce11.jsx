import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Class11commerce = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSubject, setActiveSubject] = useState(null);

  const subjects = [
    { 
      name: "Accountancy", 
      icon: "📊",
      description: "Learn financial record keeping and accounting principles",
      color: "bg-amber-100/80 text-amber-900"
    },
    { 
      name: "Business Studies", 
      icon: "🏢",
      description: "Explore business organizations and management concepts",
      color: "bg-teal-100/80 text-teal-900"
    },
    { 
      name: "Economics", 
      icon: "💹",
      description: "Understand market dynamics and economic theories",
      color: "bg-emerald-100/80 text-emerald-900"
    },
    { 
      name: "Commercial Mathematics & Statistics", 
      icon: "🧮",
      description: "Master business math and statistical analysis",
      color: "bg-blue-100/80 text-blue-900"
    },
    { 
      name: "Banking", 
      icon: "🏦",
      description: "Study financial institutions and banking operations",
      color: "bg-indigo-100/80 text-indigo-900"
    },
    { 
      name: "Finance", 
      icon: "💰",
      description: "Dive into financial management and investment strategies",
      color: "bg-purple-100/80 text-purple-900"
    },
    { 
      name: "English", 
      icon: "📚",
      description: "Enhance communication and literary analysis skills",
      color: "bg-rose-100/80 text-rose-900"
    },
    { 
      name: "Alternative English", 
      icon: "✍️",
      description: "Explore diverse English literature and writing styles",
      color: "bg-pink-100/80 text-pink-900"
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center ">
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
          className="text-6xl text-emerald-600"
        >
          📚
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col  text-slate-800 font-sans overflow-x-hidden">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-10 text-center "
      >
        <div className="relative z-10">
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-blue-600"
          >
            Class 11 Commerce
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 text-lg text-slate-600 font-medium"
          >
            Your gateway to business and financial knowledge
          </motion.p>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 sm:px-6 py-12 relative bottom-7 max-w-7xl">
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
              <span className="relative z-10">Explore Subjects</span>
              <span className="absolute bottom-1 left-0 right-0 h-2 bg-emerald-100/60 z-0"></span>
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
                            to={`/class11commerce/${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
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
                    className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-400/80"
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

export default Class11commerce;