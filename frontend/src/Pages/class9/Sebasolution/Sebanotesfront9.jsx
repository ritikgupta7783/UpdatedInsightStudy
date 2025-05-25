import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const SEBAClassSoln9Page = () => {
    const subjects = {
        "Core Subjects": {
            "Social Science": {
                "title": "Social Science",
                "parts": [
                    {
                        "name": "History - I",
                        "chapters": [
                            "Chapter 1: Advent of the Europeans into India",
                            "Chapter 2: Growth of Indian Nationalism",
                            "Chapter 3: The Moamoriya Rebellion",
                            "Chapter 4: Burmese Invasion of Assam",
                            "Chapter 5: Beginning of the British Administration in Assam",
                        ],
                        "icon": "🕰️"
                    },
                    {
                        "name": "Geography - II",
                        "chapters": [
                            "Chapter 1: Change of the Earth's Surface",
                            "Chapter 2: Atmosphere: Structure, Air Pressure and Wind System",
                            "Chapter 3: Geography of India",
                            "Chapter 4: Geography of Assam",
                        ],
                        "icon": "🌍"
                    },
                    {
                        "name": "Political Science and Economics - III",
                        "parts": [
                            {
                                "name": "Political Science",
                                "chapters": [
                                    "Chapter 1: Political Parties in India",
                                    "Chapter 2: Types or Classification of Government",
                                ]
                            },
                            {
                                "name": "Economics",
                                "chapters": [
                                    "Chapter 1: Basic Concepts of Economics",
                                    "Chapter 2: Basic Economic Problems",
                                ]
                            }
                        ],
                        "icon": "🏛️"
                    }
                ]
            },
            "Science": {
                "title": "Science",
                "chapters": [
                    "Chapter 1: Matter in Our Surroundings",
                    "Chapter 2: Is Matter Around Us Pure?",
                    "Chapter 3: Atoms and Molecules",
                    "Chapter 4: Structure of the Atom",
                    "Chapter 5: The Fundamental Unit of Life",
                    // "Chapter 6: Tissues",
                    // "Chapter 7: Diversity in Living Organisms",
                    // "Chapter 8: Motion",
                    // "Chapter 9: Force and Laws of Motion",
                    // "Chapter 10: Gravitation",
                    // "Chapter 11: Work and Energy",
                    // "Chapter 12: Sound",
                    // "Chapter 13: Why Do We Fall ill?",
                    // "Chapter 14: Natural Resources",
                    // "Chapter 15: Improvement in Food Resources"
                ],
                "icon": "🔬"
            },
            "Mathematics": {
                "title": "Mathematics",
                "chapters": [
                    "Chapter 1: Number Systems",
                    "Chapter 2: Polynomials",
                    "Chapter 3: Coordinate Geometry",
                    "Chapter 4: Linear Equations in Two Variables",
                    "Chapter 5: Introduction to Euclid's Geometry",
                    // "Chapter 6: Lines and Angles",
                    // "Chapter 7: Triangles",
                    // "Chapter 8: Quadrilaterals",
                    // "Chapter 9: Areas of Parallelograms and Triangles",
                    // "Chapter 10: Circles",
                    // "Chapter 11: Constructions",
                    // "Chapter 12: Heron's Formula",
                    // "Chapter 13: Surface Areas and Volumes",
                    // "Chapter 14: Statistics",
                    // "Chapter 15: Probability"
                ],
                "icon": "🧮"
            },
            "English": {
                "title": "English",
                "chapters": [
                    "Chapter 1: The Fun They Had",
                    "Chapter 2: The Sound of Music",
                    "Chapter 3: The Little Girl",
                    "Chapter 4: A Truly Beautiful Mind",
                    "Chapter 5: The Snake and the Mirror",
                    // "Chapter 6: My Childhood",
                    // "Chapter 7: Packing",
                    // "Chapter 8: Reach for the Top"
                ],
                "icon": "📖"
            }
        },
        // "Elective Subjects": {
        //     "History (Elective)": {
        //         "title": "History (Elective)",
        //         "chapters": [
        //             "Chapter 1: American War of Independence",
        //             "Chapter 2: The French Revolution",
        //             "Chapter 3: Industrial Revolution",
        //             "Chapter 4: Russian Revolution",
        //             "Chapter 5: The Revolt of 1857",
        //             "Chapter 6: Socio-Political Uprising of Northeast India",
        //         ],
        //         "icon": "📜"
        //     },
        //     "Geography (Elective)": {
        //         "title": "Geography (Elective)",
        //         "chapters": [
        //             "Chapter 1: Earth's Structure and Composition",
        //             "Chapter 2: Climate and Weather Systems",
        //             "Chapter 3: Natural Resources and Conservation",
        //             "Chapter 4: Population Dynamics",
        //             "Chapter 5: Economic Geography",
        //             "Chapter 6: Environmental Issues",
        //             "Chapter 7: Disaster Management",
        //             "Chapter 8: Geographical Information Systems"
        //         ],
        //         "icon": "🗺️"
        //     },
        //     "Advanced Mathematics": {
        //         "title": "Advanced Mathematics",
        //         "chapters": [
        //             "Chapter 1: System of Numeration",
        //             "Chapter 2: Sets",
        //             "Chapter 3: Logarithm ",
        //             "Chapter 4: Special Product and Factorization",
        //             "Chapter 5: Inequalities",
        //             "Chapter 6: Sequence and Series",
        //             "Chapter 7: Plane Geometry",
        //             "Chapter 8: Some Special Geometrical Construction"
        //         ],
        //         "icon": "🧮"
        //     }
        // }
    };

    const renderChapterList = (chapters) => {
        return (
            <ul className="space-y-2 max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 hover:scrollbar-thumb-blue-300">
                {chapters.map((chapter, index) => (
                    <motion.li 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                        <Link
                            to={`/notes/class9/${chapter.toLowerCase()
                                .replace(/chapter \d+: /i, '')
                                .replace(/\s+/g, '-')
                                .replace(/[:.]/g, '')}`}
                            className="flex items-center text-blue-600 hover:text-blue-800 hover:underline pl-4 py-2 rounded hover:bg-blue-50 transition-colors duration-200 group"
                        >
                            <span className="mr-2 text-blue-400 group-hover:text-blue-600 transition-colors">•</span>
                            <span className="truncate">{chapter}</span>
                        </Link>
                    </motion.li>
                ))}
            </ul>
        );
    };

    const renderSubjectCard = (subject) => {
        return (
            <motion.div 
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300 h-full flex flex-col"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 flex items-center">
                    <span className="text-xl mr-3">{subject.icon}</span>
                    <h3 className="text-lg font-semibold text-white">{subject.title}</h3>
                </div>
                <div className="p-4 flex-grow ">
                    {subject.chapters ? (
                        renderChapterList(subject.chapters)
                    ) : (
                        <div className="space-y-4">
                            {subject.parts?.map((part, index) => (
                                <motion.div 
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <h4 className="font-medium text-gray-700 mb-2 border-b pb-1 flex items-center">
                                        {part.icon && <span className="mr-2">{part.icon}</span>}
                                        {part.name}
                                    </h4>
                                    {renderChapterList(part.chapters)}
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>
        );
    };

    const renderSocialScienceCard = (socialScience) => {
        return (
            <motion.div 
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300 h-full flex flex-col col-span-1 md:col-span-2 lg:col-span-3 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 hover:scrollbar-thumb-blue-300"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 flex items-center">
                    <span className="text-xl mr-3">📚</span>
                    <h3 className="text-lg font-semibold text-white">Social Science</h3>
                </div>
                <div className="p-4 flex-grow grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {socialScience.parts.map((part, index) => (
                        <motion.div 
                            key={index} 
                            className="bg-blue-50 rounded-lg p-4 border border-blue-100"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15 }}
                        >
                            <h4 className="font-medium text-gray-700 mb-3 border-b pb-2 flex items-center">
                                {part.icon && <span className="mr-2">{part.icon}</span>}
                                {part.name}
                            </h4>
                            {part.chapters ? (
                                renderChapterList(part.chapters)
                            ) : (
                                <div className="space-y-4">
                                    {part.parts?.map((subPart, subIndex) => (
                                        <motion.div 
                                            key={subIndex}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: subIndex * 0.1 }}
                                        >
                                            <h5 className="font-medium text-gray-600 mb-2 text-sm">{subPart.name}</h5>
                                            {renderChapterList(subPart.chapters)}
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        );
    };

    return (
        <motion.div 
            className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-6xl mx-auto">
                {/* Header Section */}
                <motion.div 
                    className="text-center mb-10"
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center justify-center mb-4">
                        <motion.h1 
                            className="text-3xl font-bold text-gray-800"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            SEBA Class 9 Curriculum
                        </motion.h1>
                    </div>
                    <motion.p 
                        className="text-lg text-gray-600 max-w-3xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Comprehensive study materials for Assam Board Class 9 students with special focus on Assam's history and geography
                    </motion.p>
                </motion.div>

                {/* Subject Sections */}
                <motion.div 
                    className="space-y-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    {Object.entries(subjects).map(([category, categorySubjects]) => (
                        <motion.section 
                            key={category} 
                            className="bg-white rounded-xl shadow-sm p-6"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="flex items-center mb-6">
                                <motion.h2 
                                    className="text-2xl font-bold text-gray-800"
                                    whileHover={{ scale: 1.02 }}
                                >
                                    {category}
                                </motion.h2>
                                <div className="ml-4 flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent"></div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {category === "Core Subjects" && categorySubjects["Social Science"] ? (
                                    <>
                                        {renderSocialScienceCard(categorySubjects["Social Science"])}
                                        {Object.entries(categorySubjects)
                                            .filter(([key]) => key !== "Social Science")
                                            .map(([_, subject]) => (
                                                renderSubjectCard(subject)
                                            ))}
                                    </>
                                ) : (
                                    Object.values(categorySubjects).map((subject, index) => (
                                        renderSubjectCard(subject)
                                    ))
                                )}
                            </div>
                        </motion.section>
                    ))}
                </motion.div>

                {/* Exam Preparation Section */}
                <motion.div 
                    className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <motion.h3 
                        className="text-xl font-bold mb-4"
                        whileHover={{ scale: 1.02 }}
                    >
                        Exam Preparation Guide
                    </motion.h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <motion.div 
                            className="bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <h4 className="font-semibold mb-2">Study Plan</h4>
                            <ul className="space-y-1 text-sm text-blue-100">
                                <li>• 2 hours per subject daily</li>
                                <li>• Weekly revision sessions</li>
                                <li>• Focus on weak areas</li>
                            </ul>
                        </motion.div>
                        <motion.div 
                            className="bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <h4 className="font-semibold mb-2">Important Topics</h4>
                            <ul className="space-y-1 text-sm text-blue-100">
                                <li>• Assam History chapters</li>
                                <li>• Fundamental concepts in Science</li>
                                <li>• Problem-solving in Mathematics</li>
                            </ul>
                        </motion.div>
                        <motion.div 
                            className="bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <h4 className="font-semibold mb-2">Resources</h4>
                            <ul className="space-y-1 text-sm text-blue-100">
                                <li>• Previous year papers</li>
                                <li>• Reference books for electives</li>
                            </ul>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default SEBAClassSoln9Page;