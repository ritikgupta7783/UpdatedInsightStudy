import ChapterPage from "../../components/ui/ChapterPage.jsx";

const BiologyChapters11 = () => {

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

  return <ChapterPage
    title={"Class 11 Biology Chapters"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default BiologyChapters11;