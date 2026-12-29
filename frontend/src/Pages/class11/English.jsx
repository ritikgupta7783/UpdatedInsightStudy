import { useState } from "react";
import ChapterPage from "../../components/ui/ChapterPage.jsx";

const English11Chapters = () => {
    const [book, setBook] = useState("hornbill");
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

    return <ChapterPage
        title="Class 11 English Chapters"
        chapters={book === "hornbill" ? hornbillChapters : snapshotsChapters}
        books={[["hornbill", "Hornbill - Main Textbook"], ["snapshots", "Snapshots - Supplementary Reader"]]}
        book={book}
        onBook={setBook}
        label={() => ""}
        actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    />;
};

export default English11Chapters;
