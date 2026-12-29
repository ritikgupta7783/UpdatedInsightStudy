import ChapterPage from "../../components/ui/ChapterPage.jsx";

const AdvancedMaths9 = () => {

    // Class 9 Advanced Mathematics Chapters
    const chapters = [
        {
            id: 1,
            title: "System of Numeration",
            description: "Number systems, place value, conversions",
            icon: "🔢",
            page: 1,
            resources: {
                videos: "/numeration-videos",
                lectureNotes: "/numeration-notes",
                summaryNotes: "/numeration-summary"
            }
        },
        {
            id: 2,
            title: "Sets",
            description: "Concepts of sets, operations, Venn diagrams",
            icon: "⊂",
            page: 35,
            resources: {
                videos: "/sets-videos",
                lectureNotes: "/sets-notes",
                summaryNotes: "/sets-summary"
            }
        },
        {
            id: 3,
            title: "Logarithm",
            description: "Laws of logarithms, applications",
            icon: "㏒",
            page: 71,
            resources: {
                videos: "/logarithm-videos",
                lectureNotes: "/logarithm-notes",
                summaryNotes: "/logarithm-summary"
            }
        },
        {
            id: 4,
            title: "Special Product and Factorization",
            description: "Algebraic identities, factorization methods",
            icon: "✖️",
            page: 97,
            resources: {
                videos: "/factorization-videos",
                lectureNotes: "/factorization-notes",
                summaryNotes: "/factorization-summary"
            }
        },
        {
            id: 5,
            title: "Inequalities",
            description: "Linear inequalities, graphical representation",
            icon: "≠",
            page: 127,
            resources: {
                videos: "/inequalities-videos",
                lectureNotes: "/inequalities-notes",
                summaryNotes: "/inequalities-summary"
            }
        },
        {
            id: 6,
            title: "Sequence and Series",
            description: "Arithmetic and geometric progressions",
            icon: "Σ",
            page: 179,
            resources: {
                videos: "/sequence-videos",
                lectureNotes: "/sequence-notes",
                summaryNotes: "/sequence-summary"
            }
        },
        {
            id: 7,
            title: "Plane Geometry",
            description: "Properties of plane figures, theorems",
            icon: "📐",
            page: 228,
            resources: {
                videos: "/plane-geometry-videos",
                lectureNotes: "/plane-geometry-notes",
                summaryNotes: "/plane-geometry-summary"
            }
        },
        {
            id: 8,
            title: "Some Special Geometrical Constructions",
            description: "Geometric constructions using compass",
            icon: "✏️",
            page: 241,
            resources: {
                videos: "/geometric-constructions-videos",
                lectureNotes: "/geometric-constructions-notes",
                summaryNotes: "/geometric-constructions-summary"
            }
        }
    ];

  return <ChapterPage
    title={"Class 9 Advanced Mathematics"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default AdvancedMaths9;