import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const EnglishChapters10 = () => {
    const [activeChapter, setActiveChapter] = useState(null);
    const [activeBook, setActiveBook] = useState('firstFlight'); // 'firstFlight' or 'footprints'

    const firstFlightChapters = [
        {
            id: 1,
            title: "A Letter to God",
            author: "G.L. Fuentes",
            description: "A farmer's unshakable faith in God",
            icon: "✉️",
            resources: {
                summary: "/letter-to-god-summary",
                questions: "/letter-to-god-questions",
                analysis: "/letter-to-god-analysis"
            },
            poem: {
                title: "Dust of Snow & Fire and Ice",
                author: "Robert Frost",
                description: "Short philosophical poems about nature and emotions",
                icon: "❄️",
                resources: {
                    summary: "/frost-poems-summary",
                    questions: "/frost-poems-questions",
                    analysis: "/frost-poems-analysis"
                }
            }
        },
        {
            id: 2,
            title: "Nelson Mandela: Long Walk to Freedom",
            author: "Nelson Rolihlahla Mandela",
            description: "Excerpt from Mandela's autobiography",
            icon: "✊",
            resources: {
                summary: "/mandela-summary",
                questions: "/mandela-questions",
                analysis: "/mandela-analysis"
            },
            poem: {
                title: "A Tiger in the Zoo",
                author: "Leslie Norris",
                description: "Contrast between a caged tiger and its natural habitat",
                icon: "🐅",
                resources: {
                    summary: "/tiger-zoo-summary",
                    questions: "/tiger-zoo-questions",
                    analysis: "/tiger-zoo-analysis"
                }
            }
        },
        {
            id: 3,
            title: "Two Stories about Flying",
            author: "Liam O'Flaherty & Frederick Forsyth",
            description: "I. His First Flight II. Black Aeroplane",
            icon: "✈️",
            resources: {
                summary: "/flying-stories-summary",
                questions: "/flying-stories-questions",
                analysis: "/flying-stories-analysis"
            },
            poem: {
                title: "How to Tell Wild Animals & The Ball Poem",
                author: "Carolyn Wells & John Berryman",
                description: "Humorous poem on animals and a poem about loss",
                icon: "🐾",
                resources: {
                    summary: "/wild-animals-ball-summary",
                    questions: "/wild-animals-ball-questions",
                    analysis: "/wild-animals-ball-analysis"
                }
            }
        },
        {
            id: 4,
            title: "From the Diary of Anne Frank",
            author: "Anne Frank",
            description: "Excerpt from the famous diary",
            icon: "📔",
            resources: {
                summary: "/anne-frank-summary",
                questions: "/anne-frank-questions",
                analysis: "/anne-frank-analysis"
            },
            poem: {
                title: "Amanda!",
                author: "Robin Klein",
                description: "A child's response to constant nagging",
                icon: "👧",
                resources: {
                    summary: "/amanda-summary",
                    questions: "/amanda-questions",
                    analysis: "/amanda-analysis"
                }
            }
        },
        {
            id: 5,
            title: "The Hundred Dresses–I",
            author: "El Bsor Ester",
            description: "Story about bullying and empathy",
            icon: "👗",
            resources: {
                summary: "/hundred-dresses-1-summary",
                questions: "/hundred-dresses-1-questions",
                analysis: "/hundred-dresses-1-analysis"
            }
        },
        {
            id: 6,
            title: "The Hundred Dresses–II",
            author: "El Bsor Ester",
            description: "Conclusion of the story about Wanda",
            icon: "👗",
            resources: {
                summary: "/hundred-dresses-2-summary",
                questions: "/hundred-dresses-2-questions",
                analysis: "/hundred-dresses-2-analysis"
            },
            poem: {
                title: "Animals",
                author: "Walt Whitman",
                description: "Comparing animal simplicity with human complexity",
                icon: "🐕",
                resources: {
                    summary: "/animals-summary",
                    questions: "/animals-questions",
                    analysis: "/animals-analysis"
                }
            }
        },
        {
            id: 7,
            title: "Glimpses of India",
            author: "Lucio Rodrigues, Lokesh Abrol, Arup Kumar Datta",
            description: "I. A Baker from Goa II. Coorg III. Tea from Assam",
            icon: "🇮🇳",
            resources: {
                summary: "/glimpses-india-summary",
                questions: "/glimpses-india-questions",
                analysis: "/glimpses-india-analysis"
            },
            poem: {
                title: "The Trees",
                author: "Adrienne Rich",
                description: "Symbolic poem about trees breaking free",
                icon: "🌳",
                resources: {
                    summary: "/trees-summary",
                    questions: "/trees-questions",
                    analysis: "/trees-analysis"
                }
            }
        },
        {
            id: 8,
            title: "Mijbil the Otter",
            author: "Gavin Maxwell",
            description: "Author's experience with his pet otter",
            icon: "🦦",
            resources: {
                summary: "/mijbil-summary",
                questions: "/mijbil-questions",
                analysis: "/mijbil-analysis"
            },
            poem: {
                title: "Fog",
                author: "Carl Sandburg",
                description: "Short metaphorical poem about fog",
                icon: "🌫️",
                resources: {
                    summary: "/fog-summary",
                    questions: "/fog-questions",
                    analysis: "/fog-analysis"
                }
            }
        },
        {
            id: 9,
            title: "Madam Rides the Bus",
            author: "Vallikkannan",
            description: "A young girl's first bus journey",
            icon: "🚌",
            resources: {
                summary: "/madam-bus-summary",
                questions: "/madam-bus-questions",
                analysis: "/madam-bus-analysis"
            },
            poem: {
                title: "The Tale of Custard the Dragon",
                author: "Ogden Nash",
                description: "Humorous poem about a cowardly dragon",
                icon: "🐉",
                resources: {
                    summary: "/custard-dragon-summary",
                    questions: "/custard-dragon-questions",
                    analysis: "/custard-dragon-analysis"
                }
            }
        },
        {
            id: 10,
            title: "The Sermon at Benares",
            author: "",
            description: "Buddha's teachings on sorrow",
            icon: "☸️",
            resources: {
                summary: "/sermon-benares-summary",
                questions: "/sermon-benares-questions",
                analysis: "/sermon-benares-analysis"
            },
            poem: {
                title: "For Anne Gregory",
                author: "William Butler Yeats",
                description: "Conversation about love and appearance",
                icon: "💛",
                resources: {
                    summary: "/anne-gregory-summary",
                    questions: "/anne-gregory-questions",
                    analysis: "/anne-gregory-analysis"
                }
            }
        },
        {
            id: 11,
            title: "The Proposal",
            author: "Anton Chekhov",
            description: "One-act play about a marriage proposal",
            icon: "💍",
            resources: {
                summary: "/proposal-summary",
                questions: "/proposal-questions",
                analysis: "/proposal-analysis"
            }
        }
    ];

    const footprintsChapters = [
        {
            id: 1,
            title: "A Triumph of Surgery",
            author: "James Herriot",
            description: "A veterinarian's clever solution for a pampered dog",
            icon: "🐕",
            resources: {
                summary: "/surgery-summary",
                questions: "/surgery-questions",
                analysis: "/surgery-analysis"
            }
        },
        {
            id: 2,
            title: "The Thief's Story",
            author: "Ruskin Bond",
            description: "A thief's transformation through mentorship",
            icon: "👤",
            resources: {
                summary: "/thief-summary",
                questions: "/thief-questions",
                analysis: "/thief-analysis"
            }
        },
        {
            id: 3,
            title: "The Midnight Visitor",
            author: "Robert Arthur",
            description: "A spy's narrow escape from danger",
            icon: "🕵️",
            resources: {
                summary: "/midnight-visitor-summary",
                questions: "/midnight-visitor-questions",
                analysis: "/midnight-visitor-analysis"
            }
        },
        {
            id: 4,
            title: "A Question of Trust",
            author: "Victor Canning",
            description: "Ironical story about a thief getting robbed",
            icon: "🔐",
            resources: {
                summary: "/trust-summary",
                questions: "/trust-questions",
                analysis: "/trust-analysis"
            }
        },
        {
            id: 5,
            title: "Footprints without Feet",
            author: "H.G. Wells",
            description: "Story of a scientist who becomes invisible",
            icon: "👣",
            resources: {
                summary: "/footprints-summary",
                questions: "/footprints-questions",
                analysis: "/footprints-analysis"
            }
        },
        {
            id: 6,
            title: "The Making of a Scientist",
            author: "Robert W. Peterson",
            description: "Richard Ebright's journey to becoming a scientist",
            icon: "🔬",
            resources: {
                summary: "/scientist-summary",
                questions: "/scientist-questions",
                analysis: "/scientist-analysis"
            }
        },
        {
            id: 7,
            title: "The Necklace",
            author: "Guy de Maupassant",
            description: "A woman's life ruined by vanity and pride",
            icon: "💎",
            resources: {
                summary: "/necklace-summary",
                questions: "/necklace-questions",
                analysis: "/necklace-analysis"
            }
        },
        {
            id: 8,
            title: "The Hack Driver",
            author: "Sinclair Lewis",
            description: "A lawyer gets fooled during an investigation",
            icon: "🚖",
            resources: {
                summary: "/hack-driver-summary",
                questions: "/hack-driver-questions",
                analysis: "/hack-driver-analysis"
            }
        },
        {
            id: 9,
            title: "Bholi",
            author: "K.A. Abbas",
            description: "Story of an underprivileged girl gaining confidence",
            icon: "👧",
            resources: {
                summary: "/bholi-summary",
                questions: "/bholi-questions",
                analysis: "/bholi-analysis"
            }
        },
        {
            id: 10,
            title: "The Book That Saved the Earth",
            author: "Claire Boiko",
            description: "Humorous play about aliens misunderstanding Earth",
            icon: "👽",
            resources: {
                summary: "/book-earth-summary",
                questions: "/book-earth-questions",
                analysis: "/book-earth-analysis"
            }
        }
    ];

    const currentChapters = activeBook === 'firstFlight' ? firstFlightChapters : footprintsChapters;

    return (
        <div className="min-h-screen p-4 md:p-8 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">Class 10 English (SEBA)</h1>
                    <p className="text-lg text-blue-700">Complete curriculum with learning resources</p>
                    
                    <div className="flex justify-center mt-6">
                        <div className="inline-flex rounded-md shadow-sm">
                            <button
                                onClick={() => setActiveBook('firstFlight')}
                                className={`px-4 py-2 text-sm font-medium rounded-l-lg ${activeBook === 'firstFlight' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 hover:bg-blue-50'}`}
                            >
                                First Flight (Main Course)
                            </button>
                            <button
                                onClick={() => setActiveBook('footprints')}
                                className={`px-4 py-2 text-sm font-medium rounded-r-lg ${activeBook === 'footprints' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 hover:bg-blue-50'}`}
                            >
                                Footprints Without Feet (Supplementary)
                            </button>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 gap-6">
                    {currentChapters.map((chapter) => (
                        <div key={chapter.id}>
                            {/* Main Chapter */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: chapter.id * 0.05 }}
                                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mb-4"
                            >
                                <div
                                    className="p-5 md:p-6 cursor-pointer flex justify-between items-center hover:bg-gray-50 transition-colors"
                                    onClick={() => setActiveChapter(activeChapter === `chapter-${chapter.id}` ? null : `chapter-${chapter.id}`)}
                                >
                                    <div className="flex items-center space-x-4">
                                        <span className="text-3xl">{chapter.icon}</span>
                                        <div>
                                            <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                                                {activeBook === 'firstFlight' ? `Unit ${chapter.id}:` : `Chapter ${chapter.id}:`} {chapter.title}
                                            </h2>
                                            <p className="text-gray-600 text-sm md:text-base italic">{chapter.author}</p>
                                            <p className="text-gray-600 text-sm md:text-base">{chapter.description}</p>
                                        </div>
                                    </div>
                                    <motion.div
                                        animate={{ rotate: activeChapter === `chapter-${chapter.id}` ? 180 : 0 }}
                                        className="text-gray-500"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </motion.div>
                                </div>

                                <AnimatePresence>
                                    {activeChapter === `chapter-${chapter.id}` && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="px-5 pb-5 md:px-6 md:pb-6"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {/* Summary */}
                                                <Link
                                                    to={chapter.resources.summary}
                                                    className="group block p-4 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
                                                >
                                                    <div className="flex items-center space-x-3">
                                                        <div className="bg-blue-100 p-2 rounded-lg">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h3 className="font-medium text-gray-800 group-hover:text-blue-700">Chapter Summary</h3>
                                                            <p className="text-sm text-gray-600">Detailed summary and analysis</p>
                                                        </div>
                                                    </div>
                                                </Link>

                                                {/* Questions */}
                                                <Link
                                                    to={chapter.resources.questions}
                                                    className="group block p-4 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors"
                                                >
                                                    <div className="flex items-center space-x-3">
                                                        <div className="bg-purple-100 p-2 rounded-lg">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h3 className="font-medium text-gray-800 group-hover:text-purple-700">Questions & Answers</h3>
                                                            <p className="text-sm text-gray-600">Important questions with solutions</p>
                                                        </div>
                                                    </div>
                                                </Link>

                                                {/* Analysis */}
                                                <Link
                                                    to={chapter.resources.analysis}
                                                    className="group block p-4 rounded-lg bg-green-50 hover:bg-green-100 border border-green-200 transition-colors"
                                                >
                                                    <div className="flex items-center space-x-3">
                                                        <div className="bg-green-100 p-2 rounded-lg">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h3 className="font-medium text-gray-800 group-hover:text-green-700">Literary Analysis</h3>
                                                            <p className="text-sm text-gray-600">Themes, characters, and literary devices</p>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>

                            {/* Poem Section (only for First Flight chapters that have poems) */}
                            {activeBook === 'firstFlight' && chapter.poem && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: chapter.id * 0.05 + 0.1 }}
                                    className="bg-white rounded-xl shadow-md overflow-hidden border border-blue-200"
                                >
                                    <div
                                        className="p-5 md:p-6 cursor-pointer flex justify-between items-center hover:bg-blue-50 transition-colors"
                                        onClick={() => setActiveChapter(activeChapter === `poem-${chapter.id}` ? null : `poem-${chapter.id}`)}
                                    >
                                        <div className="flex items-center space-x-4">
                                            <span className="text-3xl">{chapter.poem.icon}</span>
                                            <div>
                                                <h2 className="text-lg md:text-xl font-semibold text-blue-800">
                                                    Poem: {chapter.poem.title}
                                                </h2>
                                                <p className="text-blue-600 text-sm md:text-base italic">{chapter.poem.author}</p>
                                                <p className="text-blue-600 text-sm md:text-base">{chapter.poem.description}</p>
                                            </div>
                                        </div>
                                        <motion.div
                                            animate={{ rotate: activeChapter === `poem-${chapter.id}` ? 180 : 0 }}
                                            className="text-blue-500"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </motion.div>
                                    </div>

                                    <AnimatePresence>
                                        {activeChapter === `poem-${chapter.id}` && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="px-5 pb-5 md:px-6 md:pb-6"
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    {/* Poem Summary */}
                                                    <Link
                                                        to={chapter.poem.resources.summary}
                                                        className="group block p-4 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
                                                    >
                                                        <div className="flex items-center space-x-3">
                                                            <div className="bg-blue-100 p-2 rounded-lg">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                                </svg>
                                                            </div>
                                                            <div>
                                                                <h3 className="font-medium text-gray-800 group-hover:text-blue-700">Poem Summary</h3>
                                                                <p className="text-sm text-gray-600">Detailed summary and explanation</p>
                                                            </div>
                                                        </div>
                                                    </Link>

                                                    {/* Poem Questions */}
                                                    <Link
                                                        to={chapter.poem.resources.questions}
                                                        className="group block p-4 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors"
                                                    >
                                                        <div className="flex items-center space-x-3">
                                                            <div className="bg-purple-100 p-2 rounded-lg">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                </svg>
                                                            </div>
                                                            <div>
                                                                <h3 className="font-medium text-gray-800 group-hover:text-purple-700">Poem Questions</h3>
                                                                <p className="text-sm text-gray-600">Important questions with solutions</p>
                                                            </div>
                                                        </div>
                                                    </Link>

                                                    {/* Poem Analysis */}
                                                    <Link
                                                        to={chapter.poem.resources.analysis}
                                                        className="group block p-4 rounded-lg bg-green-50 hover:bg-green-100 border border-green-200 transition-colors"
                                                    >
                                                        <div className="flex items-center space-x-3">
                                                            <div className="bg-green-100 p-2 rounded-lg">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                                </svg>
                                                            </div>
                                                            <div>
                                                                <h3 className="font-medium text-gray-800 group-hover:text-green-700">Poetic Analysis</h3>
                                                                <p className="text-sm text-gray-600">Poetic devices, themes, and meaning</p>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EnglishChapters10;