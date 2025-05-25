import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const MathsChapters11 = () => {
    const [activeChapter, setActiveChapter] = useState(null);

    // Complete list of Class 11 Mathematics chapters with placeholder links
    const chapters = [
        {
            id: 1,
            title: "Sets",
            description: "Understanding sets and their properties",
            icon: "⊂",
            resources: {
                videos: "/sets-videos",
                lectureNotes: "/sets-notes",
                summaryNotes: "/sets-summary"
            }
        },
        {
            id: 2,
            title: "Relations and Functions",
            description: "Fundamental concepts of relations and functions",
            icon: "ƒ",
            resources: {
                videos: "/relations-functions-videos",
                lectureNotes: "/relations-functions-notes",
                summaryNotes: "/relations-functions-summary"
            }
        },
        {
            id: 3,
            title: "Trigonometric Functions",
            description: "Trigonometric identities and graphs",
            icon: "θ",
            resources: {
                videos: "/trigonometric-functions-videos",
                lectureNotes: "/trigonometric-functions-notes",
                summaryNotes: "/trigonometric-functions-summary"
            }
        },
        {
            id: 4,
            title: "Principle of Mathematical Induction",
            description: "Proof technique using induction",
            icon: "∴",
            resources: {
                videos: "/mathematical-induction-videos",
                lectureNotes: "/mathematical-induction-notes",
                summaryNotes: "/mathematical-induction-summary"
            }
        },
        {
            id: 5,
            title: "Complex Numbers and Quadratic Equations",
            description: "Complex numbers and solving quadratic equations",
            icon: "ℂ",
            resources: {
                videos: "/complex-numbers-videos",
                lectureNotes: "/complex-numbers-notes",
                summaryNotes: "/complex-numbers-summary"
            }
        },
        {
            id: 6,
            title: "Linear Inequalities",
            description: "Solving and graphing linear inequalities",
            icon: "≠",
            resources: {
                videos: "/linear-inequalities-videos",
                lectureNotes: "/linear-inequalities-notes",
                summaryNotes: "/linear-inequalities-summary"
            }
        },
        {
            id: 7,
            title: "Permutations and Combinations",
            description: "Counting principles and arrangements",
            icon: "P",
            resources: {
                videos: "/permutations-combinations-videos",
                lectureNotes: "/permutations-combinations-notes",
                summaryNotes: "/permutations-combinations-summary"
            }
        },
        {
            id: 8,
            title: "Binomial Theorem",
            description: "Expansion of binomial expressions",
            icon: "(a+b)ⁿ",
            resources: {
                videos: "/binomial-theorem-videos",
                lectureNotes: "/binomial-theorem-notes",
                summaryNotes: "/binomial-theorem-summary"
            }
        },
        {
            id: 9,
            title: "Sequences and Series",
            description: "Arithmetic and geometric progressions",
            icon: "∑",
            resources: {
                videos: "/sequences-series-videos",
                lectureNotes: "/sequences-series-notes",
                summaryNotes: "/sequences-series-summary"
            }
        },
        {
            id: 10,
            title: "Straight Lines",
            description: "Equations and properties of straight lines",
            icon: "↗",
            resources: {
                videos: "/straight-lines-videos",
                lectureNotes: "/straight-lines-notes",
                summaryNotes: "/straight-lines-summary"
            }
        },
        {
            id: 11,
            title: "Conic Sections",
            description: "Circles, parabolas, ellipses, hyperbolas",
            icon: "◯",
            resources: {
                videos: "/conic-sections-videos",
                lectureNotes: "/conic-sections-notes",
                summaryNotes: "/conic-sections-summary"
            }
        },
        {
            id: 12,
            title: "Introduction to Three Dimensional Geometry",
            description: "Coordinates in 3D space",
            icon: "📦",
            resources: {
                videos: "/3d-geometry-videos",
                lectureNotes: "/3d-geometry-notes",
                summaryNotes: "/3d-geometry-summary"
            }
        },
        {
            id: 13,
            title: "Limits and Derivatives",
            description: "Fundamental concepts of calculus",
            icon: "lim",
            resources: {
                videos: "/limits-derivatives-videos",
                lectureNotes: "/limits-derivatives-notes",
                summaryNotes: "/limits-derivatives-summary"
            }
        },
        {
            id: 14,
            title: "Mathematical Reasoning",
            description: "Logical reasoning and proofs",
            icon: "∵",
            resources: {
                videos: "/mathematical-reasoning-videos",
                lectureNotes: "/mathematical-reasoning-notes",
                summaryNotes: "/mathematical-reasoning-summary"
            }
        },
        {
            id: 15,
            title: "Statistics",
            description: "Measures of central tendency and dispersion",
            icon: "📊",
            resources: {
                videos: "/statistics-videos",
                lectureNotes: "/statistics-notes",
                summaryNotes: "/statistics-summary"
            }
        },
        {
            id: 16,
            title: "Probability",
            description: "Basic concepts of probability",
            icon: "🎲",
            resources: {
                videos: "/probability-videos",
                lectureNotes: "/probability-notes",
                summaryNotes: "/probability-summary"
            }
        }
    ];

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">Class 11 Mathematics Chapters</h1>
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

export default MathsChapters11;