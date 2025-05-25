import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const MathsChapters10 = () => {
    const [activeChapter, setActiveChapter] = useState(null);

    // Class 10 Maths Chapters (CBSE/SEBA/other boards)
    const chapters = [
        {
            id: 1,
            title: "Real Numbers",
            description: "Euclid's algorithm, irrational numbers, HCF/LCM",
            icon: "ℝ",
            resources: {
                videos: "/real-numbers-videos",
                lectureNotes: "/real-numbers-notes",
                summaryNotes: "/real-numbers-summary"
            }
        },
        {
            id: 2,
            title: "Polynomials",
            description: "Zeroes of polynomials, division algorithm",
            icon: "📈",
            resources: {
                videos: "/polynomials-videos",
                lectureNotes: "/polynomials-notes",
                summaryNotes: "/polynomials-summary"
            }
        },
        {
            id: 3,
            title: "Pair of Linear Equations",
            description: "Graphical and algebraic methods",
            icon: "⎧",
            resources: {
                videos: "/linear-equations-videos",
                lectureNotes: "/linear-equations-notes",
                summaryNotes: "/linear-equations-summary"
            }
        },
        {
            id: 4,
            title: "Quadratic Equations",
            description: "Factorization, quadratic formula",
            icon: "𝑥²",
            resources: {
                videos: "/quadratic-videos",
                lectureNotes: "/quadratic-notes",
                summaryNotes: "/quadratic-summary"
            }
        },
        {
            id: 5,
            title: "Arithmetic Progressions",
            description: "nth term, sum of n terms",
            icon: "Σ",
            resources: {
                videos: "/ap-videos",
                lectureNotes: "/ap-notes",
                summaryNotes: "/ap-summary"
            }
        },
        {
            id: 6,
            title: "Triangles",
            description: "Similarity, Pythagoras theorem",
            icon: "🔺",
            resources: {
                videos: "/triangles-videos",
                lectureNotes: "/triangles-notes",
                summaryNotes: "/triangles-summary"
            }
        },
        {
            id: 7,
            title: "Coordinate Geometry",
            description: "Distance formula, section formula",
            icon: "📐",
            resources: {
                videos: "/coordinate-videos",
                lectureNotes: "/coordinate-notes",
                summaryNotes: "/coordinate-summary"
            }
        },
        {
            id: 8,
            title: "Trigonometry",
            description: "Ratios, identities, heights & distances",
            icon: "θ",
            resources: {
                videos: "/trigonometry-videos",
                lectureNotes: "/trigonometry-notes",
                summaryNotes: "/trigonometry-summary"
            }
        },
        {
            id: 9,
            title: "Applications of Trigonometry",
            description: "Real-life applications, angle of elevation",
            icon: "🏗️",
            resources: {
                videos: "/app-trigonometry-videos",
                lectureNotes: "/app-trigonometry-notes",
                summaryNotes: "/app-trigonometry-summary"
            }
        },
        {
            id: 10,
            title: "Circles",
            description: "Tangents, theorems",
            icon: "○",
            resources: {
                videos: "/circles-videos",
                lectureNotes: "/circles-notes",
                summaryNotes: "/circles-summary"
            }
        },
        {
            id: 11,
            title: "Constructions",
            description: "Division of line segments, tangent construction",
            icon: "✏️",
            resources: {
                videos: "/constructions-videos",
                lectureNotes: "/constructions-notes",
                summaryNotes: "/constructions-summary"
            }
        },
        {
            id: 12,
            title: "Areas Related to Circles",
            description: "Sector, segment, arc length",
            icon: "◍",
            resources: {
                videos: "/circle-areas-videos",
                lectureNotes: "/circle-areas-notes",
                summaryNotes: "/circle-areas-summary"
            }
        },
        {
            id: 13,
            title: "Surface Areas & Volumes",
            description: "Combination of solids, conversions",
            icon: "📦",
            resources: {
                videos: "/surface-areas-videos",
                lectureNotes: "/surface-areas-notes",
                summaryNotes: "/surface-areas-summary"
            }
        },
        {
            id: 14,
            title: "Statistics",
            description: "Mean, median, mode, ogive curves",
            icon: "📊",
            resources: {
                videos: "/statistics-videos",
                lectureNotes: "/statistics-notes",
                summaryNotes: "/statistics-summary"
            }
        },
        {
            id: 15,
            title: "Probability",
            description: "Theoretical vs experimental probability",
            icon: "🎲",
            resources: {
                videos: "/probability-videos",
                lectureNotes: "/probability-notes",
                summaryNotes: "/probability-summary"
            }
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">Class 10 Mathematics</h1>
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

export default MathsChapters10;