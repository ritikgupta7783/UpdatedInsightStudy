import ChapterPage from "../../components/ui/ChapterPage.jsx";

const ScienceChapters9 = () => {

    // Complete list of Class 9 Science chapters with placeholder links
    const chapters = [
        {
            id: 1,
            title: "Matter in Our Surroundings",
            description: "States of matter, evaporation, condensation",
            icon: "🧪",
            resources: {
                videos: "/matter-videos",
                lectureNotes: "/matter-notes",
                summaryNotes: "/matter-summary"
            }
        },
        {
            id: 2,
            title: "Is Matter Around Us Pure?",
            description: "Mixtures, solutions, colloids, separation techniques",
            icon: "🔬",
            resources: {
                videos: "/pure-matter-videos",
                lectureNotes: "/pure-matter-notes",
                summaryNotes: "/pure-matter-summary"
            }
        },
        {
            id: 3,
            title: "Atoms and Molecules",
            description: "Atomic theory, molecules, chemical formulae",
            icon: "⚛️",
            resources: {
                videos: "/atoms-videos",
                lectureNotes: "/atoms-notes",
                summaryNotes: "/atoms-summary"
            }
        },
        {
            id: 4,
            title: "Structure of the Atom",
            description: "Electrons, protons, neutrons, atomic models",
            icon: "🔍",
            resources: {
                videos: "/atom-structure-videos",
                lectureNotes: "/atom-structure-notes",
                summaryNotes: "/atom-structure-summary"
            }
        },
        {
            id: 5,
            title: "The Fundamental Unit of Life",
            description: "Cell structure, organelles, cell division",
            icon: "🧫",
            resources: {
                videos: "/cell-videos",
                lectureNotes: "/cell-notes",
                summaryNotes: "/cell-summary"
            }
        },
        {
            id: 6,
            title: "Tissues",
            description: "Plant and animal tissues, their functions",
            icon: "🦠",
            resources: {
                videos: "#tissues-videos",
                lectureNotes: "#tissues-notes",
                summaryNotes: "#tissues-summary"
            }
        },
        {
            id: 7,
            title: "Diversity in Living Organisms",
            description: "Classification of plants and animals",
            icon: "🌿",
            resources: {
                videos: "/diversity-videos",
                lectureNotes: "/diversity-notes",
                summaryNotes: "/diversity-summary"
            }
        },
        {
            id: 8,
            title: "Motion",
            description: "Speed, velocity, acceleration, graphs",
            icon: "🏃",
            resources: {
                videos: "/motion-videos",
                lectureNotes: "/motion-notes",
                summaryNotes: "/motion-summary"
            }
        },
        {
            id: 9,
            title: "Force and Laws of Motion",
            description: "Newton's laws, inertia, momentum",
            icon: "💨",
            resources: {
                videos: "/force-videos",
                lectureNotes: "/force-notes",
                summaryNotes: "/force-summary"
            }
        },
        {
            id: 10,
            title: "Gravitation",
            description: "Universal law, free fall, weight",
            icon: "🌎",
            resources: {
                videos: "/gravitation-videos",
                lectureNotes: "/gravitation-notes",
                summaryNotes: "/gravitation-summary"
            }
        },
        {
            id: 11,
            title: "Work and Energy",
            description: "Work, power, kinetic and potential energy",
            icon: "⚡",
            resources: {
                videos: "/work-energy-videos",
                lectureNotes: "/work-energy-notes",
                summaryNotes: "/work-energy-summary"
            }
        },
        {
            id: 12,
            title: "Sound",
            description: "Waves, frequency, amplitude, echo",
            icon: "🔊",
            resources: {
                videos: "/sound-videos",
                lectureNotes: "/sound-notes",
                summaryNotes: "/sound-summary"
            }
        },
        {
            id: 13,
            title: "Why Do We Fall Ill?",
            description: "Health, diseases, prevention",
            icon: "🤒",
            resources: {
                videos: "/health-videos",
                lectureNotes: "/health-notes",
                summaryNotes: "/health-summary"
            }
        },
        {
            id: 14,
            title: "Natural Resources",
            description: "Air, water, soil, biogeochemical cycles",
            icon: "🌳",
            resources: {
                videos: "/resources-videos",
                lectureNotes: "/resources-notes",
                summaryNotes: "/resources-summary"
            }
        },
        {
            id: 15,
            title: "Improvement in Food Resources",
            description: "Crop production, animal husbandry",
            icon: "🌾",
            resources: {
                videos: "/food-resources-videos",
                lectureNotes: "/food-resources-notes",
                summaryNotes: "/food-resources-summary"
            }
        }
    ];

  return <ChapterPage
    title={"Class 9 Science Chapters"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default ScienceChapters9;