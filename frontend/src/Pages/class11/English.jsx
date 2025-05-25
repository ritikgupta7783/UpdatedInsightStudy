import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const English11Chapters = () => {
    const [activeChapter, setActiveChapter] = useState(null);

    // Hornbill (Main Textbook) chapters
    const hornbillChapters = [
        {
            id: 1,
            title: "The Portrait of a Lady",
            description: "Khushwant Singh's memoir of his grandmother",
            icon: "👵",
            resources: {
                videos: "/portrait-videos",
                lectureNotes: "/portrait-notes",
                summaryNotes: "/portrait-summary"
            }
        },
        {
            id: 2,
            title: "We're Not Afraid to Die...",
            description: "Gordan Cook's tale of survival at sea",
            icon: "⛵",
            resources: {
                videos: "/afraid-videos",
                lectureNotes: "/afraid-notes",
                summaryNotes: "/afraid-summary"
            }
        },
        {
            id: 3,
            title: "Discovering Tut: The Saga Continues",
            description: "A.R. Williams' account of Tutankhamun's excavation",
            icon: "🏺",
            resources: {
                videos: "/tut-videos",
                lectureNotes: "/tut-notes",
                summaryNotes: "/tut-summary"
            }
        },
        {
            id: 4,
            title: "Landscape of the Soul",
            description: "Nathalie Trouveroy on Chinese art",
            icon: "🎨",
            resources: {
                videos: "/landscape-videos",
                lectureNotes: "/landscape-notes",
                summaryNotes: "/landscape-summary"
            }
        },
        {
            id: 5,
            title: "The Ailing Planet: The Green Movement's Role",
            description: "Nani Palkhivala on environmental concerns",
            icon: "🌍",
            resources: {
                videos: "/planet-videos",
                lectureNotes: "/planet-notes",
                summaryNotes: "/planet-summary"
            }
        },
        {
            id: 6,
            title: "The Browning Version",
            description: "Terence Rattigan's play about a schoolteacher",
            icon: "🎭",
            resources: {
                videos: "/browning-videos",
                lectureNotes: "/browning-notes",
                summaryNotes: "/browning-summary"
            }
        },
        {
            id: 7,
            title: "The Adventure",
            description: "Jayant Narlikar's science fiction",
            icon: "🚀",
            resources: {
                videos: "/adventure-videos",
                lectureNotes: "/adventure-notes",
                summaryNotes: "/adventure-summary"
            }
        },
        {
            id: 8,
            title: "Silk Road",
            description: "Nick Middleton's travelogue",
            icon: "🛣️",
            resources: {
                videos: "/silkroad-videos",
                lectureNotes: "/silkroad-notes",
                summaryNotes: "/silkroad-summary"
            }
        }
    ];

    // Snapshots (Supplementary Reader) chapters
    const snapshotsChapters = [
        {
            id: 9,
            title: "The Summer of the Beautiful White Horse",
            description: "William Saroyan's story of childhood innocence",
            icon: "🐎",
            resources: {
                videos: "/horse-videos",
                lectureNotes: "/horse-notes",
                summaryNotes: "/horse-summary"
            }
        },
        {
            id: 10,
            title: "The Address",
            description: "Marga Minco's post-war story",
            icon: "🏠",
            resources: {
                videos: "/address-videos",
                lectureNotes: "/address-notes",
                summaryNotes: "/address-summary"
            }
        },
        {
            id: 11,
            title: "Ranga's Marriage",
            description: "Masti Venkatesha Iyengar's humorous tale",
            icon: "💍",
            resources: {
                videos: "/marriage-videos",
                lectureNotes: "/marriage-notes",
                summaryNotes: "/marriage-summary"
            }
        },
        {
            id: 12,
            title: "Albert Einstein at School",
            description: "Patrick Pringle's account of Einstein's youth",
            icon: "👨‍🏫",
            resources: {
                videos: "/einstein-videos",
                lectureNotes: "/einstein-notes",
                summaryNotes: "/einstein-summary"
            }
        },
        {
            id: 13,
            title: "Mother's Day",
            description: "J.B. Priestley's satirical play",
            icon: "👩",
            resources: {
                videos: "/mother-videos",
                lectureNotes: "/mother-notes",
                summaryNotes: "/mother-summary"
            }
        },
        {
            id: 14,
            title: "The Ghat of the Only World",
            description: "Amitav Ghosh's tribute to Shahid Ali",
            icon: "🌅",
            resources: {
                videos: "/ghat-videos",
                lectureNotes: "/ghat-notes",
                summaryNotes: "/ghat-summary"
            }
        },
        {
            id: 15,
            title: "Birth",
            description: "A.J. Cronin's medical story",
            icon: "👶",
            resources: {
                videos: "/birth-videos",
                lectureNotes: "/birth-notes",
                summaryNotes: "/birth-summary"
            }
        },
        {
            id: 16,
            title: "The Tale of Melon City",
            description: "Vikram Seth's satirical poem",
            icon: "🍈",
            resources: {
                videos: "/melon-videos",
                lectureNotes: "/melon-notes",
                summaryNotes: "/melon-summary"
            }
        }
    ];

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-2">Class 11 English Chapters</h1>
                    <p className="text-lg text-indigo-700">Complete curriculum with learning resources</p>
                </header>

                {/* Hornbill Textbook Section */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="bg-blue-100 p-2 rounded-lg mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </span>
                        Hornbill - Main Textbook
                    </h2>
                    <div className="grid grid-cols-1 gap-6">
                        {hornbillChapters.map((chapter) => (
                            <ChapterCard
                                key={chapter.id}
                                chapter={chapter}
                                activeChapter={activeChapter}
                                setActiveChapter={setActiveChapter}
                            />
                        ))}
                    </div>
                </div>

                {/* Snapshots Textbook Section */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="bg-purple-100 p-2 rounded-lg mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </span>
                        Snapshots - Supplementary Reader
                    </h2>
                    <div className="grid grid-cols-1 gap-6">
                        {snapshotsChapters.map((chapter) => (
                            <ChapterCard
                                key={chapter.id}
                                chapter={chapter}
                                activeChapter={activeChapter}
                                setActiveChapter={setActiveChapter}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const ChapterCard = ({ chapter, activeChapter, setActiveChapter }) => {
    return (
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
                            {chapter.title}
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
    );
};

export default English11Chapters;