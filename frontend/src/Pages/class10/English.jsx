import ChapterPage from "../../components/ui/ChapterPage.jsx";
import { useState } from "react";

const EnglishChapters10 = () => {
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

  return <ChapterPage
    title={"Class 10 English (SEBA)"}
    description={"Complete curriculum with learning resources"}
    actions={[["summary", "Chapter Summary", "Detailed summary and analysis"], ["questions", "Questions & Answers", "Important questions with solutions"], ["analysis", "Literary Analysis", "Themes, characters, and literary devices"]]}
    poemActions={[["summary", "Poem Summary", "Detailed summary and explanation"], ["questions", "Poem Questions", "Important questions with solutions"], ["analysis", "Poetic Analysis", "Poetic devices, themes, and meaning"]]}
    chapters={currentChapters}
    books={[["firstFlight", "First Flight (Main Course)"], ["footprints", "Footprints Without Feet (Supplementary)"]]}
    book={activeBook}
    onBook={setActiveBook}
    label={(chapter) => activeBook === 'firstFlight' ? `Unit ${chapter.id}: ` : `Chapter ${chapter.id}: `}
  />;
};

export default EnglishChapters10;