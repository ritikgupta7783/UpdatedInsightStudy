import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const ScienceChapters10 = () => {
  const [activeChapter, setActiveChapter] = useState(null);

  // Class 10 Science Chapters (CBSE/SEBA/other boards)
  const chapters = [
    {
      id: 1,
      title: "Chemical Reactions and Equations",
      description: "Types of reactions, balancing equations",
      icon: "⚗️",
      resources: {
        videos: "/chemical-reactions-videos",
        lectureNotes: "/chemical-reactions-notes",
        summaryNotes: "/chemical-reactions-summary"
      }
    },
    {
      id: 2,
      title: "Acids, Bases and Salts",
      description: "pH, indicators, neutralization reactions",
      icon: "🧪",
      resources: {
        videos: "/acids-bases-videos",
        lectureNotes: "/acids-bases-notes",
        summaryNotes: "/acids-bases-summary"
      }
    },
    {
      id: 3,
      title: "Metals and Non-metals",
      description: "Properties, reactivity series, extraction",
      icon: "⛏️",
      resources: {
        videos: "/metals-videos",
        lectureNotes: "/metals-notes",
        summaryNotes: "/metals-summary"
      }
    },
    {
      id: 4,
      title: "Carbon and its Compounds",
      description: "Covalent bonding, hydrocarbons, functional groups",
      icon: "🔘",
      resources: {
        videos: "/carbon-videos",
        lectureNotes: "/carbon-notes",
        summaryNotes: "/carbon-summary"
      }
    },
    {
      id: 5,
      title: "Periodic Classification of Elements",
      description: "Modern periodic table, trends",
      icon: "🧮",
      resources: {
        videos: "/periodic-table-videos",
        lectureNotes: "/periodic-table-notes",
        summaryNotes: "/periodic-table-summary"
      }
    },
    {
      id: 6,
      title: "Life Processes",
      description: "Nutrition, respiration, transportation",
      icon: "🧬",
      resources: {
        videos: "/life-processes-videos",
        lectureNotes: "/life-processes-notes",
        summaryNotes: "/life-processes-summary"
      }
    },
    {
      id: 7,
      title: "Control and Coordination",
      description: "Nervous system, hormones, reflex actions",
      icon: "🧠",
      resources: {
        videos: "/control-coordination-videos",
        lectureNotes: "/control-coordination-notes",
        summaryNotes: "/control-coordination-summary"
      }
    },
    {
      id: 8,
      title: "How do Organisms Reproduce?",
      description: "Asexual and sexual reproduction",
      icon: "🌸",
      resources: {
        videos: "/reproduction-videos",
        lectureNotes: "/reproduction-notes",
        summaryNotes: "/reproduction-summary"
      }
    },
    {
      id: 9,
      title: "Heredity and Evolution",
      description: "Mendel's laws, DNA, natural selection",
      icon: "🧬",
      resources: {
        videos: "/heredity-videos",
        lectureNotes: "/heredity-notes",
        summaryNotes: "/heredity-summary"
      }
    },
    {
      id: 10,
      title: "Light - Reflection and Refraction",
      description: "Mirrors, lenses, power of lens",
      icon: "🔦",
      resources: {
        videos: "/light-videos",
        lectureNotes: "/light-notes",
        summaryNotes: "/light-summary"
      }
    },
    {
      id: 11,
      title: "Human Eye and Colorful World",
      description: "Eye defects, dispersion, scattering",
      icon: "👁️",
      resources: {
        videos: "/human-eye-videos",
        lectureNotes: "/human-eye-notes",
        summaryNotes: "/human-eye-summary"
      }
    },
    {
      id: 12,
      title: "Electricity",
      description: "Ohm's law, circuits, power",
      icon: "⚡",
      resources: {
        videos: "/electricity-videos",
        lectureNotes: "/electricity-notes",
        summaryNotes: "/electricity-summary"
      }
    },
    {
      id: 13,
      title: "Magnetic Effects of Electric Current",
      description: "EM induction, electric motor, generator",
      icon: "🧲",
      resources: {
        videos: "/magnetic-effects-videos",
        lectureNotes: "/magnetic-effects-notes",
        summaryNotes: "/magnetic-effects-summary"
      }
    },
    {
      id: 14,
      title: "Sources of Energy",
      description: "Renewable vs non-renewable, solar energy",
      icon: "☀️",
      resources: {
        videos: "/energy-sources-videos",
        lectureNotes: "/energy-sources-notes",
        summaryNotes: "/energy-sources-summary"
      }
    },
    {
      id: 15,
      title: "Our Environment",
      description: "Ecosystems, food chains, waste management",
      icon: "🌍",
      resources: {
        videos: "/environment-videos",
        lectureNotes: "/environment-notes",
        summaryNotes: "/environment-summary"
      }
    },
    {
      id: 16,
      title: "Sustainable Management of Natural Resources",
      description: "Conservation, water harvesting",
      icon: "♻️",
      resources: {
        videos: "/natural-resources-videos",
        lectureNotes: "/natural-resources-notes",
        summaryNotes: "/natural-resources-summary"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">Class 10 Science</h1>
          <p className="text-lg text-blue-700">Complete curriculum with learning resources</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {chapters.map((chapter) => (
            <motion.div 
              key={chapter.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: chapter.id * 0.05 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200"
            >
              <div 
                className="p-5 md:p-6 cursor-pointer flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => setActiveChapter(activeChapter === chapter.id ? null : chapter.id)}
              >
                <div className="flex items-center space-x-4">
                  <span className="text-3xl">{chapter.icon}</span>
                  <div>
                    <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                      Chapter {chapter.id}: {chapter.title}
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base">{chapter.description}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: activeChapter === chapter.id ? 180 : 0 }}
                  className="text-gray-500"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.div>
              </div>

              <AnimatePresence>
                {activeChapter === chapter.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="px-5 pb-5 md:px-6 md:pb-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Video Lectures */}
                      <Link
                        to={chapter.resources.videos}
                        className="group block p-4 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="bg-blue-100 p-2 rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800 group-hover:text-blue-700">Video Lectures</h3>
                            <p className="text-sm text-gray-600">Detailed video explanations</p>
                          </div>
                        </div>
                      </Link>

                      {/* Lecture Notes */}
                      <Link
                        to={chapter.resources.lectureNotes}
                        className="group block p-4 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="bg-purple-100 p-2 rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800 group-hover:text-purple-700">Lecture Notes</h3>
                            <p className="text-sm text-gray-600">Complete chapter notes</p>
                          </div>
                        </div>
                      </Link>

                      {/* Summary Notes */}
                      <Link
                        to={chapter.resources.summaryNotes}
                        className="group block p-4 rounded-lg bg-green-50 hover:bg-green-100 border border-green-200 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="bg-green-100 p-2 rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800 group-hover:text-green-700">Summary Notes</h3>
                            <p className="text-sm text-gray-600">Quick revision material</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScienceChapters10;