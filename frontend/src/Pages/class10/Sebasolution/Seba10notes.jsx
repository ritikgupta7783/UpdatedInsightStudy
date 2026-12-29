import Link from '../../RouteAwareLink.jsx';
import { motion } from 'framer-motion';

const SEBAClassSoln10Page = () => {
    const subjects = {
        "Core Subjects": {
            "Social Science": {
                "title": "Social Science",
                "parts": [
                    {
                        "name": "History - I",
                        "chapters": [
                            "Chapter 1: Partition of Bengal and Swadeshi Movement",
                            "Chapter 2: Rise of Gandhi and the Freedom Movement of India",
                            "Chapter 3: Anti-British Rising and Peasant Revolts in Assam",
                            "Chapter 4: Indian Freedom Movement and National Awakening in Assam",
                            "Chapter 5: Cultural Heritage of India and North East Region",
                        ],
                        "icon": "🕰️"
                    },
                    {
                        "name": "Geography - II",
                        "chapters": [
                            "Chapter 1: Economic Geography: Subject Matter and Resource",
                            "Chapter 2: Environment and Environmental Problems",
                            "Chapter 3: Geography of World",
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
                                    "Chapter 1: Indian Democracy",
                                    "Chapter 2: International Organization-the United Nations Organization and Others",
                                ]
                            },
                            {
                                "name": "Economics",
                                "chapters": [
                                    "Chapter 1: Money and Banking",
                                    "Chapter 2: Economic Development",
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
                    "Chapter 1: Chemical Reactions and Equations",
                    "Chapter 2: Acids, Bases and Salts",
                    "Chapter 3: Metals and Non-metals",
                    "Chapter 4: Carbon and Its Compounds",
                    "Chapter 5: Periodic Classification of Elements",
                    "Chapter 6: Life Processes",
                    "Chapter 7: Control and Coordination",
                    "Chapter 8: How do Organisms Reproduce?",
                    "Chapter 9: Heredity and Evolution",
                    "Chapter 10: Light - Reflection and Refraction",
                    "Chapter 11: Human Eye and Colourful World",
                    "Chapter 12: Electricity",
                    "Chapter 13: Magnetic Effects of Electric Current",
                    "Chapter 14: Sources of Energy",
                    "Chapter 15: Our Environment",
                    "Chapter 16: Sustainable Management of Natural Resources"
                ],
                "icon": "🔬"
            },
            "Mathematics": {
                "title": "Mathematics",
                "chapters": [
                    "Chapter 1: Real Numbers",
                    "Chapter 2: Polynomials",
                    "Chapter 3: Pair of Linear Equations in Two Variables",
                    "Chapter 4: Quadratic Equations",
                    "Chapter 5: Arithmetic Progressions",
                    "Chapter 6: Triangles",
                    "Chapter 7: Coordinate Geometry",
                    "Chapter 8: Introduction to Trigonometry",
                    "Chapter 9: Some Applications of Trigonometry",
                    "Chapter 10: Circles",
                    "Chapter 11: Constructions",
                    "Chapter 12: Areas Related to Circles",
                    "Chapter 13: Surface Areas and Volumes",
                    "Chapter 14: Statistics",
                    "Chapter 15: Probability"
                ],
                "icon": "🧮"
            },
            "English": {
                "title": "English",
                "chapters": [
                    "Chapter 1: A Letter to God",
                    "Chapter 2: Nelson Mandela: Long Walk to Freedom",
                    "Chapter 3: Two Stories About Flying",
                    "Chapter 4: From the Diary of Anne Frank",
                    "Chapter 5: The Hundred Dresses–I",
                    "Chapter 6: The Hundred Dresses–II",
                    "Chapter 7: Glimpses of India",
                    "Chapter 8: Mijbil the Otter",
                    "Chapter 9: Madam Rides the Bus",
                    "Chapter 10: The Sermon at Benares",
                    "Chapter 11: The Proposal"
                ],
                "icon": "📖"
            }
        },
        "Elective Subjects": {
            "Assamese": {
                "title": "Assamese",
                "chapters": [
                    "Chapter 1: অসমীয়া ভাষাৰ বিকাশ",
                    "Chapter 2: অসমীয়া ব্যাকৰণ",
                    "Chapter 3: অসমীয়া সাহিত্য",
                    "Chapter 4: অসমীয়া কবিতা",
                    "Chapter 5: অসমীয়া গদ্য"
                ],
                "icon": "📜"
            },
            "Hindi": {
                "title": "Hindi",
                "chapters": [
                    "Chapter 1: हिंदी व्याकरण",
                    "Chapter 2: गद्य खंड",
                    "Chapter 3: पद्य खंड",
                    "Chapter 4: अपठित गद्यांश",
                    "Chapter 5: पत्र लेखन"
                ],
                "icon": "📖"
            },
            "Computer Science": {
                "title": "Computer Science",
                "chapters": [
                    "Chapter 1: Networking",
                    "Chapter 2: HTML",
                    "Chapter 3: Cyber Security",
                    "Chapter 4: Programming in Python",
                    "Chapter 5: Database Management"
                ],
                "icon": "💻"
            },
            "Advanced Mathematics": {
                "title": "Advanced Mathematics",
                "chapters": [
                    "Chapter 1: Sets",
                    "Chapter 2: Complex Numbers",
                    "Chapter 3: Arithmetic of Integers ",
                    "Chapter 4: Quadratic Equations",
                    "Chapter 5: Application of Common Logarithm",
                    "Chapter 6: Permutation and Combination",
                    "Chapter 7: Trignometry",
                    "Chapter 8: Plane Geometry",
                    "Chapter 9: Co-ordinate Geometry"  
                ],
                "icon": "🧮"
            }
        }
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
                            to={`/notes/class10/${chapter.toLowerCase()
                                .replace(/chapter \d+: /i, '')
                                .replace(/\s+/g, '-')
                                .replace(/[:.]/g, '')}`}
                            className="flex items-center text-blue-600 hover:text-blue-800 hover:underline pl-4 py-2 rounded hover:bg-blue-50 transition-colors duration-200 group"
                        >
                            <span className="mr-2 text-blue-400 group-hover:text-blue-600 transition-colors">•</span>
                            <span className="min-w-0 whitespace-normal break-words">{chapter}</span>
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
                <div className="p-4 flex-grow">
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
                            SEBA Class 10 Curriculum
                        </motion.h1>
                    </div>
                    <motion.p
                        className="text-lg text-gray-600 max-w-3xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Comprehensive study materials for Assam Board Class 10 students.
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

export default SEBAClassSoln10Page;