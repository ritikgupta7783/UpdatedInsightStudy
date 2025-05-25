import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const EnglishChapters9 = () => {
    const [activeChapter, setActiveChapter] = useState(null);
    const [activeBook, setActiveBook] = useState('beehive'); // 'beehive' or 'moments'

    const beehiveChapters = [
        {
            id: 1,
            title: "The Fun They Had",
            author: "Isaac Asimov",
            description: "A futuristic story about education and technology",
            icon: "📚",
            resources: {
                summary: "/fun-they-had-summary",
                questions: "/fun-they-had-questions",
                analysis: "/fun-they-had-analysis"
            },
            poem: {
                title: "The Road Not Taken",
                author: "Robert Frost",
                description: "Poem about choices and their consequences",
                icon: "🛤️",
                resources: {
                    summary: "/road-not-taken-summary",
                    questions: "/road-not-taken-questions",
                    analysis: "/road-not-taken-analysis"
                }
            }
        },
        {
            id: 2,
            title: "The Sound of Music",
            author: "Deborah Cowley & Bismillah Khan",
            description: "I. Evelyn Glennie II. Bismillah Khan",
            icon: "🎵",
            resources: {
                summary: "/sound-music-summary",
                questions: "/sound-music-questions",
                analysis: "/sound-music-analysis"
            },
            poem: {
                title: "Wind",
                author: "Subramania Bharati",
                description: "Poem about overcoming challenges",
                icon: "🌬️",
                resources: {
                    summary: "/wind-summary",
                    questions: "/wind-questions",
                    analysis: "/wind-analysis"
                }
            }
        },
        {
            id: 3,
            title: "The Little Girl",
            author: "Katherine Mansfield",
            description: "Story about a girl's relationship with her father",
            icon: "👧",
            resources: {
                summary: "/little-girl-summary",
                questions: "/little-girl-questions",
                analysis: "/little-girl-analysis"
            },
            poem: {
                title: "Rain on the Roof",
                author: "Coates Kinney",
                description: "Poem about memories evoked by rain",
                icon: "🌧️",
                resources: {
                    summary: "/rain-roof-summary",
                    questions: "/rain-roof-questions",
                    analysis: "/rain-roof-analysis"
                }
            }
        },
        {
            id: 4,
            title: "A Truly Beautiful Mind",
            author: "",
            description: "Story about Albert Einstein",
            icon: "🧠",
            resources: {
                summary: "/beautiful-mind-summary",
                questions: "/beautiful-mind-questions",
                analysis: "/beautiful-mind-analysis"
            },
            poem: {
                title: "The Lake Isle of Innisfree",
                author: "William Butler Yeats",
                description: "Poem about longing for a peaceful place",
                icon: "🏝️",
                resources: {
                    summary: "/innisfree-summary",
                    questions: "/innisfree-questions",
                    analysis: "/innisfree-analysis"
                }
            }
        },
        {
            id: 5,
            title: "The Snake and the Mirror",
            author: "Vaikom Muhammad Basheer",
            description: "Humorous encounter with a snake",
            icon: "🐍",
            resources: {
                summary: "/snake-mirror-summary",
                questions: "/snake-mirror-questions",
                analysis: "/snake-mirror-analysis"
            },
            poem: {
                title: "A Legend of the Northland",
                author: "Phoebe Cary",
                description: "Folktale about greed and punishment",
                icon: "❄️",
                resources: {
                    summary: "/northland-summary",
                    questions: "/northland-questions",
                    analysis: "/northland-analysis"
                }
            }
        },
        {
            id: 6,
            title: "My Childhood",
            author: "A. P. J. Abdul Kalam",
            description: "Excerpt from Kalam's autobiography",
            icon: "👦",
            resources: {
                summary: "/childhood-summary",
                questions: "/childhood-questions",
                analysis: "/childhood-analysis"
            },
            poem: {
                title: "No Men Are Foreign",
                author: "James Kirkup",
                description: "Poem about universal brotherhood",
                icon: "🌍",
                resources: {
                    summary: "/no-men-foreign-summary",
                    questions: "/no-men-foreign-questions",
                    analysis: "/no-men-foreign-analysis"
                }
            }
        },
        {
            id: 7,
            title: "Packing",
            author: "Jerome K. Jerome",
            description: "Humorous account of packing for a trip",
            icon: "🎒",
            resources: {
                summary: "/packing-summary",
                questions: "/packing-questions",
                analysis: "/packing-analysis"
            },
            poem: {
                title: "The Duck and the Kangaroo",
                author: "Edward Lear",
                description: "Nonsense poem about an unusual friendship",
                icon: "🦆",
                resources: {
                    summary: "/duck-kangaroo-summary",
                    questions: "/duck-kangaroo-questions",
                    analysis: "/duck-kangaroo-analysis"
                }
            }
        },
        {
            id: 8,
            title: "Reach for the Top",
            author: "Santosh Yadav & Maria Sharapova",
            description: "I. Santosh Yadav II. Maria Sharapova",
            icon: "🏆",
            resources: {
                summary: "/reach-top-summary",
                questions: "/reach-top-questions",
                analysis: "/reach-top-analysis"
            },
            poem: {
                title: "On Killing a Tree & Trees",
                author: "Gieve Patel & Joyce Kilmer",
                description: "Poems about trees and nature",
                icon: "🌳",
                resources: {
                    summary: "/trees-poems-summary",
                    questions: "/trees-poems-questions",
                    analysis: "/trees-poems-analysis"
                }
            }
        },
        {
            id: 9,
            title: "The Bond of Love",
            author: "Kenneth Anderson",
            description: "Story about a man's bond with a bear",
            icon: "🐻",
            resources: {
                summary: "/bond-love-summary",
                questions: "/bond-love-questions",
                analysis: "/bond-love-analysis"
            },
            poem: {
                title: "The Snake Trying",
                author: "W. W. E. Ross",
                description: "Poem about a harmless snake",
                icon: "🐍",
                resources: {
                    summary: "/snake-trying-summary",
                    questions: "/snake-trying-questions",
                    analysis: "/snake-trying-analysis"
                }
            }
        },
        {
            id: 10,
            title: "Kathmandu",
            author: "Vikram Seth",
            description: "Travelogue about Kathmandu",
            icon: "✈️",
            resources: {
                summary: "/kathmandu-summary",
                questions: "/kathmandu-questions",
                analysis: "/kathmandu-analysis"
            },
            poem: {
                title: "A Slumber Did My Spirit Seal",
                author: "William Wordsworth",
                description: "Poem about death and immortality",
                icon: "💤",
                resources: {
                    summary: "/slumber-summary",
                    questions: "/slumber-questions",
                    analysis: "/slumber-analysis"
                }
            }
        },
        {
            id: 11,
            title: "If I Were You",
            author: "Douglas James",
            description: "Drama about an intruder and a playwright",
            icon: "🎭",
            resources: {
                summary: "/if-i-were-you-summary",
                questions: "/if-i-were-you-questions",
                analysis: "/if-i-were-you-analysis"
            }
        }
    ];

    const momentsChapters = [
        {
            id: 1,
            title: "The Lost Child",
            author: "Mulk Raj Anand",
            description: "Story of a child separated from parents at a fair",
            icon: "👶",
            resources: {
                summary: "/lost-child-summary",
                questions: "/lost-child-questions",
                analysis: "/lost-child-analysis"
            }
        },
        {
            id: 2,
            title: "The Adventures of Toto",
            author: "Ruskin Bond",
            description: "Story about a mischievous monkey",
            icon: "🐒",
            resources: {
                summary: "/toto-summary",
                questions: "/toto-questions",
                analysis: "/toto-analysis"
            }
        },
        {
            id: 3,
            title: "Iswaran the Storyteller",
            author: "R. K. Laxman",
            description: "Story about a cook with amazing storytelling skills",
            icon: "🍳",
            resources: {
                summary: "/iswaran-summary",
                questions: "/iswaran-questions",
                analysis: "/iswaran-analysis"
            }
        },
        {
            id: 4,
            title: "In the Kingdom of Fools",
            author: "Kannada Folktale (ed. A. K. Ramanujan)",
            description: "Folktale about a kingdom where everything is reversed",
            icon: "👑",
            resources: {
                summary: "/fools-summary",
                questions: "/fools-questions",
                analysis: "/fools-analysis"
            }
        },
        {
            id: 5,
            title: "The Happy Prince",
            author: "Oscar Wilde",
            description: "Story about a statue and a swallow helping the poor",
            icon: "👑",
            resources: {
                summary: "/happy-prince-summary",
                questions: "/happy-prince-questions",
                analysis: "/happy-prince-analysis"
            }
        },
        {
            id: 6,
            title: "Weathering the Storm in Ersama",
            author: "Harsh Mander",
            description: "Account of surviving a super cyclone",
            icon: "🌪️",
            resources: {
                summary: "/ersama-summary",
                questions: "/ersama-questions",
                analysis: "/ersama-analysis"
            }
        },
        {
            id: 7,
            title: "The Last Leaf",
            author: "O. Henry",
            description: "Story about hope and sacrifice",
            icon: "🍃",
            resources: {
                summary: "/last-leaf-summary",
                questions: "/last-leaf-questions",
                analysis: "/last-leaf-analysis"
            }
        },
        {
            id: 8,
            title: "A House Is Not a Home",
            author: "Zan Gaudioso",
            description: "Story about losing and rebuilding a home",
            icon: "🏠",
            resources: {
                summary: "/house-home-summary",
                questions: "/house-home-questions",
                analysis: "/house-home-analysis"
            }
        },
        {
            id: 9,
            title: "The Accidental Tourist",
            author: "Bill Bryson",
            description: "Humorous travel mishaps",
            icon: "🧳",
            resources: {
                summary: "/accidental-tourist-summary",
                questions: "/accidental-tourist-questions",
                analysis: "/accidental-tourist-analysis"
            }
        },
        {
            id: 10,
            title: "The Beggar",
            author: "Anton Chekhov",
            description: "Story about a beggar's transformation",
            icon: "🧎",
            resources: {
                summary: "/beggar-summary",
                questions: "/beggar-questions",
                analysis: "/beggar-analysis"
            }
        }
    ];

    const currentChapters = activeBook === 'beehive' ? beehiveChapters : momentsChapters;

    return (
        <div className="min-h-screen p-4 md:p-8 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">Class 9 English (SEBA)</h1>
                    <p className="text-lg text-blue-700">Complete curriculum with learning resources</p>
                    
                    <div className="flex justify-center mt-6">
                        <div className="inline-flex rounded-md shadow-sm">
                            <button
                                onClick={() => setActiveBook('beehive')}
                                className={`px-4 py-2 text-sm font-medium rounded-l-lg ${activeBook === 'beehive' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 hover:bg-blue-50'}`}
                            >
                                Beehive (Main Course)
                            </button>
                            <button
                                onClick={() => setActiveBook('moments')}
                                className={`px-4 py-2 text-sm font-medium rounded-r-lg ${activeBook === 'moments' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 hover:bg-blue-50'}`}
                            >
                                Moments (Supplementary)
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
                                                {activeBook === 'beehive' ? `Unit ${chapter.id}:` : `Chapter ${chapter.id}:`} {chapter.title}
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

                            {/* Poem Section (only for Beehive chapters that have poems) */}
                            {activeBook === 'beehive' && chapter.poem && (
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

export default EnglishChapters9;