import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const BiologyChapters11 = () => {
    const [activeChapter, setActiveChapter] = useState(null);

    // Complete list of Class 11 Biology chapters with updated links
    const chapters = [
        {
            id: 1,
            title: "The Living World",
            description: "Characteristics and classification of living organisms",
            icon: "🌱",
            resources: {
                videos: "/living-world-videos",
                lectureNotes: "/living-world-notes",
                summaryNotes: "/living-world-summary"
            }
        },
        {
            id: 2,
            title: "Biological Classification",
            description: "Systems of classification of living organisms",
            icon: "📋",
            resources: {
                videos: "/biological-classification-videos",
                lectureNotes: "/biological-classification-notes",
                summaryNotes: "/biological-classification-summary"
            }
        },
        {
            id: 3,
            title: "Plant Kingdom",
            description: "Classification and characteristics of plants",
            icon: "🌿",
            resources: {
                videos: "/plant-kingdom-videos",
                lectureNotes: "/plant-kingdom-notes",
                summaryNotes: "/plant-kingdom-summary"
            }
        },
        {
            id: 4,
            title: "Animal Kingdom",
            description: "Classification and characteristics of animals",
            icon: "🦋",
            resources: {
                videos: "/animal-kingdom-videos",
                lectureNotes: "/animal-kingdom-notes",
                summaryNotes: "/animal-kingdom-summary"
            }
        },
        {
            id: 5,
            title: "Morphology of Flowering Plants",
            description: "Structure and organization of flowering plants",
            icon: "🌸",
            resources: {
                videos: "/plant-morphology-videos",
                lectureNotes: "/plant-morphology-notes",
                summaryNotes: "/plant-morphology-summary"
            }
        },
        {
            id: 6,
            title: "Anatomy of Flowering Plants",
            description: "Internal structure of plants",
            icon: "🔬",
            resources: {
                videos: "/plant-anatomy-videos",
                lectureNotes: "/plant-anatomy-notes",
                summaryNotes: "/plant-anatomy-summary"
            }
        },
        {
            id: 7,
            title: "Structural Organization in Animals",
            description: "Tissues and organization in animals",
            icon: "🦠",
            resources: {
                videos: "/animal-organization-videos",
                lectureNotes: "/animal-organization-notes",
                summaryNotes: "/animal-organization-summary"
            }
        },
        {
            id: 8,
            title: "Cell: The Unit of Life",
            description: "Cell structure and functions",
            icon: "🧫",
            resources: {
                videos: "/cell-unit-life-videos",
                lectureNotes: "/cell-unit-life-notes",
                summaryNotes: "/cell-unit-life-summary"
            }
        },
        {
            id: 9,
            title: "Biomolecules",
            description: "Chemical constituents of living cells",
            icon: "🧬",
            resources: {
                videos: "/biomolecules-videos",
                lectureNotes: "/biomolecules-notes",
                summaryNotes: "/biomolecules-summary"
            }
        },
        {
            id: 10,
            title: "Cell Cycle and Cell Division",
            description: "Processes of cell reproduction",
            icon: "🔄",
            resources: {
                videos: "/cell-cycle-videos",
                lectureNotes: "/cell-cycle-notes",
                summaryNotes: "/cell-cycle-summary"
            }
        },
        {
            id: 11,
            title: "Transport in Plants",
            description: "Movement of water, nutrients and gases",
            icon: "🌊",
            resources: {
                videos: "/plant-transport-videos",
                lectureNotes: "/plant-transport-notes",
                summaryNotes: "/plant-transport-summary"
            }
        },
        {
            id: 12,
            title: "Mineral Nutrition",
            description: "Essential minerals and their functions",
            icon: "⚗️",
            resources: {
                videos: "/mineral-nutrition-videos",
                lectureNotes: "/mineral-nutrition-notes",
                summaryNotes: "/mineral-nutrition-summary"
            }
        },
        {
            id: 13,
            title: "Photosynthesis in Higher Plants",
            description: "Process of photosynthesis and factors affecting it",
            icon: "☀️",
            resources: {
                videos: "/photosynthesis-videos",
                lectureNotes: "/photosynthesis-notes",
                summaryNotes: "/photosynthesis-summary"
            }
        },
        {
            id: 14,
            title: "Respiration in Plants",
            description: "Cellular respiration and energy production",
            icon: "🌬️",
            resources: {
                videos: "/plant-respiration-videos",
                lectureNotes: "/plant-respiration-notes",
                summaryNotes: "/plant-respiration-summary"
            }
        },
        {
            id: 15,
            title: "Plant Growth and Development",
            description: "Growth regulators and development in plants",
            icon: "🌻",
            resources: {
                videos: "/plant-growth-videos",
                lectureNotes: "/plant-growth-notes",
                summaryNotes: "/plant-growth-summary"
            }
        },
        {
            id: 16,
            title: "Digestion and Absorption",
            description: "Human digestive system and nutrition",
            icon: "🍎",
            resources: {
                videos: "/digestion-videos",
                lectureNotes: "/digestion-notes",
                summaryNotes: "/digestion-summary"
            }
        },
        {
            id: 17,
            title: "Breathing and Exchange of Gases",
            description: "Respiratory system and gas exchange",
            icon: "🫁",
            resources: {
                videos: "/respiration-videos",
                lectureNotes: "/respiration-notes",
                summaryNotes: "/respiration-summary"
            }
        },
        {
            id: 18,
            title: "Body Fluids and Circulation",
            description: "Blood, lymph and circulatory system",
            icon: "💓",
            resources: {
                videos: "/circulation-videos",
                lectureNotes: "/circulation-notes",
                summaryNotes: "/circulation-summary"
            }
        },
        {
            id: 19,
            title: "Excretory Products and their Elimination",
            description: "Excretory system and waste removal",
            icon: "🚽",
            resources: {
                videos: "/excretion-videos",
                lectureNotes: "/excretion-notes",
                summaryNotes: "/excretion-summary"
            }
        },
        {
            id: 20,
            title: "Locomotion and Movement",
            description: "Muscular and skeletal systems",
            icon: "🏃",
            resources: {
                videos: "/movement-videos",
                lectureNotes: "/movement-notes",
                summaryNotes: "/movement-summary"
            }
        },
        {
            id: 21,
            title: "Neural Control and Coordination",
            description: "Nervous system and coordination",
            icon: "🧠",
            resources: {
                videos: "/neural-control-videos",
                lectureNotes: "/neural-control-notes",
                summaryNotes: "/neural-control-summary"
            }
        },
        {
            id: 22,
            title: "Chemical Coordination and Integration",
            description: "Endocrine system and hormones",
            icon: "⚕️",
            resources: {
                videos: "/chemical-coordination-videos",
                lectureNotes: "/chemical-coordination-notes",
                summaryNotes: "/chemical-coordination-summary"
            }
        }
    ];

    return (
        <div className="min-h-screen  p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-green-900 mb-2">Class 11 Biology Chapters</h1>
                    <p className="text-lg text-green-700">Complete curriculum with learning resources</p>
                </header>

                <div className="grid grid-cols-1 gap-6">
                    {chapters.map((chapter) => (
                        <motion.div
                            key={chapter.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: chapter.id * 0.03 }}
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

export default BiologyChapters11;