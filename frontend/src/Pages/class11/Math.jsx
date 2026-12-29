import ChapterPage from "../../components/ui/ChapterPage.jsx";

const MathsChapters11 = () => {

    // Complete list of Class 11 Mathematics chapters with placeholder links
    const chapters = [
        {
            id: 1,
            title: "Sets",
            description: "Understanding sets and their properties",
            icon: "⊂",
            resources: {
                videos: "/sets-videos",
                lectureNotes: "/sets-notes",
                summaryNotes: "/sets-summary"
            }
        },
        {
            id: 2,
            title: "Relations and Functions",
            description: "Fundamental concepts of relations and functions",
            icon: "ƒ",
            resources: {
                videos: "/relations-functions-videos",
                lectureNotes: "/relations-functions-notes",
                summaryNotes: "/relations-functions-summary"
            }
        },
        {
            id: 3,
            title: "Trigonometric Functions",
            description: "Trigonometric identities and graphs",
            icon: "θ",
            resources: {
                videos: "/trigonometric-functions-videos",
                lectureNotes: "/trigonometric-functions-notes",
                summaryNotes: "/trigonometric-functions-summary"
            }
        },
        {
            id: 4,
            title: "Principle of Mathematical Induction",
            description: "Proof technique using induction",
            icon: "∴",
            resources: {
                videos: "/mathematical-induction-videos",
                lectureNotes: "/mathematical-induction-notes",
                summaryNotes: "/mathematical-induction-summary"
            }
        },
        {
            id: 5,
            title: "Complex Numbers and Quadratic Equations",
            description: "Complex numbers and solving quadratic equations",
            icon: "ℂ",
            resources: {
                videos: "/complex-numbers-videos",
                lectureNotes: "/complex-numbers-notes",
                summaryNotes: "/complex-numbers-summary"
            }
        },
        {
            id: 6,
            title: "Linear Inequalities",
            description: "Solving and graphing linear inequalities",
            icon: "≠",
            resources: {
                videos: "/linear-inequalities-videos",
                lectureNotes: "/linear-inequalities-notes",
                summaryNotes: "/linear-inequalities-summary"
            }
        },
        {
            id: 7,
            title: "Permutations and Combinations",
            description: "Counting principles and arrangements",
            icon: "P",
            resources: {
                videos: "/permutations-combinations-videos",
                lectureNotes: "/permutations-combinations-notes",
                summaryNotes: "/permutations-combinations-summary"
            }
        },
        {
            id: 8,
            title: "Binomial Theorem",
            description: "Expansion of binomial expressions",
            icon: "(a+b)ⁿ",
            resources: {
                videos: "/binomial-theorem-videos",
                lectureNotes: "/binomial-theorem-notes",
                summaryNotes: "/binomial-theorem-summary"
            }
        },
        {
            id: 9,
            title: "Sequences and Series",
            description: "Arithmetic and geometric progressions",
            icon: "∑",
            resources: {
                videos: "/sequences-series-videos",
                lectureNotes: "/sequences-series-notes",
                summaryNotes: "/sequences-series-summary"
            }
        },
        {
            id: 10,
            title: "Straight Lines",
            description: "Equations and properties of straight lines",
            icon: "↗",
            resources: {
                videos: "/straight-lines-videos",
                lectureNotes: "/straight-lines-notes",
                summaryNotes: "/straight-lines-summary"
            }
        },
        {
            id: 11,
            title: "Conic Sections",
            description: "Circles, parabolas, ellipses, hyperbolas",
            icon: "◯",
            resources: {
                videos: "/conic-sections-videos",
                lectureNotes: "/conic-sections-notes",
                summaryNotes: "/conic-sections-summary"
            }
        },
        {
            id: 12,
            title: "Introduction to Three Dimensional Geometry",
            description: "Coordinates in 3D space",
            icon: "📦",
            resources: {
                videos: "/3d-geometry-videos",
                lectureNotes: "/3d-geometry-notes",
                summaryNotes: "/3d-geometry-summary"
            }
        },
        {
            id: 13,
            title: "Limits and Derivatives",
            description: "Fundamental concepts of calculus",
            icon: "lim",
            resources: {
                videos: "/limits-derivatives-videos",
                lectureNotes: "/limits-derivatives-notes",
                summaryNotes: "/limits-derivatives-summary"
            }
        },
        {
            id: 14,
            title: "Mathematical Reasoning",
            description: "Logical reasoning and proofs",
            icon: "∵",
            resources: {
                videos: "/mathematical-reasoning-videos",
                lectureNotes: "/mathematical-reasoning-notes",
                summaryNotes: "/mathematical-reasoning-summary"
            }
        },
        {
            id: 15,
            title: "Statistics",
            description: "Measures of central tendency and dispersion",
            icon: "📊",
            resources: {
                videos: "/statistics-videos",
                lectureNotes: "/statistics-notes",
                summaryNotes: "/statistics-summary"
            }
        },
        {
            id: 16,
            title: "Probability",
            description: "Basic concepts of probability",
            icon: "🎲",
            resources: {
                videos: "/probability-videos",
                lectureNotes: "/probability-notes",
                summaryNotes: "/probability-summary"
            }
        }
    ];

  return <ChapterPage
    title={"Class 11 Mathematics Chapters"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default MathsChapters11;