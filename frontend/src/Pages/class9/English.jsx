import ChapterPage from "../../components/ui/ChapterPage.jsx";
import { useState } from "react";

const EnglishChapters9 = () => {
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

  return <ChapterPage
    title={"Class 9 English (SEBA)"}
    description={"Complete curriculum with learning resources"}
    actions={[["summary", "Chapter Summary", "Detailed summary and analysis"], ["questions", "Questions & Answers", "Important questions with solutions"], ["analysis", "Literary Analysis", "Themes, characters, and literary devices"]]}
    poemActions={[["summary", "Poem Summary", "Detailed summary and explanation"], ["questions", "Poem Questions", "Important questions with solutions"], ["analysis", "Poetic Analysis", "Poetic devices, themes, and meaning"]]}
    chapters={currentChapters}
    books={[["beehive", "Beehive (Main Course)"], ["moments", "Moments (Supplementary)"]]}
    book={activeBook}
    onBook={setActiveBook}
    label={(chapter) => activeBook === 'beehive' ? `Unit ${chapter.id}: ` : `Chapter ${chapter.id}: `}
  />;
};

export default EnglishChapters9;