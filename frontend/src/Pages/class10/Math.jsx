import ChapterPage from "../../components/ui/ChapterPage.jsx";

const MathsChapters10 = () => {

    // Class 10 Maths Chapters (CBSE/SEBA/other boards)
    const chapters = [
        {
            id: 1,
            title: "Real Numbers",
            description: "Euclid's algorithm, irrational numbers, HCF/LCM",
            icon: "ℝ",
            resources: {
                videos: "/real-numbers-videos",
                lectureNotes: "/real-numbers-notes",
                summaryNotes: "/real-numbers-summary"
            }
        },
        {
            id: 2,
            title: "Polynomials",
            description: "Zeroes of polynomials, division algorithm",
            icon: "📈",
            resources: {
                videos: "/polynomials-videos",
                lectureNotes: "/polynomials-notes",
                summaryNotes: "/polynomials-summary"
            }
        },
        {
            id: 3,
            title: "Pair of Linear Equations",
            description: "Graphical and algebraic methods",
            icon: "⎧",
            resources: {
                videos: "/linear-equations-videos",
                lectureNotes: "/linear-equations-notes",
                summaryNotes: "/linear-equations-summary"
            }
        },
        {
            id: 4,
            title: "Quadratic Equations",
            description: "Factorization, quadratic formula",
            icon: "𝑥²",
            resources: {
                videos: "/quadratic-videos",
                lectureNotes: "/quadratic-notes",
                summaryNotes: "/quadratic-summary"
            }
        },
        {
            id: 5,
            title: "Arithmetic Progressions",
            description: "nth term, sum of n terms",
            icon: "Σ",
            resources: {
                videos: "/ap-videos",
                lectureNotes: "/ap-notes",
                summaryNotes: "/ap-summary"
            }
        },
        {
            id: 6,
            title: "Triangles",
            description: "Similarity, Pythagoras theorem",
            icon: "🔺",
            resources: {
                videos: "/triangles-videos",
                lectureNotes: "/triangles-notes",
                summaryNotes: "/triangles-summary"
            }
        },
        {
            id: 7,
            title: "Coordinate Geometry",
            description: "Distance formula, section formula",
            icon: "📐",
            resources: {
                videos: "/coordinate-videos",
                lectureNotes: "/coordinate-notes",
                summaryNotes: "/coordinate-summary"
            }
        },
        {
            id: 8,
            title: "Trigonometry",
            description: "Ratios, identities, heights & distances",
            icon: "θ",
            resources: {
                videos: "/trigonometry-videos",
                lectureNotes: "/trigonometry-notes",
                summaryNotes: "/trigonometry-summary"
            }
        },
        {
            id: 9,
            title: "Applications of Trigonometry",
            description: "Real-life applications, angle of elevation",
            icon: "🏗️",
            resources: {
                videos: "/app-trigonometry-videos",
                lectureNotes: "/app-trigonometry-notes",
                summaryNotes: "/app-trigonometry-summary"
            }
        },
        {
            id: 10,
            title: "Circles",
            description: "Tangents, theorems",
            icon: "○",
            resources: {
                videos: "/circles-videos",
                lectureNotes: "/circles-notes",
                summaryNotes: "/circles-summary"
            }
        },
        {
            id: 11,
            title: "Constructions",
            description: "Division of line segments, tangent construction",
            icon: "✏️",
            resources: {
                videos: "/constructions-videos",
                lectureNotes: "/constructions-notes",
                summaryNotes: "/constructions-summary"
            }
        },
        {
            id: 12,
            title: "Areas Related to Circles",
            description: "Sector, segment, arc length",
            icon: "◍",
            resources: {
                videos: "/circle-areas-videos",
                lectureNotes: "/circle-areas-notes",
                summaryNotes: "/circle-areas-summary"
            }
        },
        {
            id: 13,
            title: "Surface Areas & Volumes",
            description: "Combination of solids, conversions",
            icon: "📦",
            resources: {
                videos: "/surface-areas-videos",
                lectureNotes: "/surface-areas-notes",
                summaryNotes: "/surface-areas-summary"
            }
        },
        {
            id: 14,
            title: "Statistics",
            description: "Mean, median, mode, ogive curves",
            icon: "📊",
            resources: {
                videos: "/statistics-videos",
                lectureNotes: "/statistics-notes",
                summaryNotes: "/statistics-summary"
            }
        },
        {
            id: 15,
            title: "Probability",
            description: "Theoretical vs experimental probability",
            icon: "🎲",
            resources: {
                videos: "/probability-videos",
                lectureNotes: "/probability-notes",
                summaryNotes: "/probability-summary"
            }
        }
    ];

  return <ChapterPage
    title={"Class 10 Mathematics"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default MathsChapters10;