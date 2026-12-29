import ChapterPage from "../../components/ui/ChapterPage.jsx";

const MathsChapters9 = () => {

    // Complete list of Class 9 Maths chapters with placeholder links
    const chapters = [
        {
            id: 1,
            title: "Number Systems",
            description: "Real numbers, irrational numbers, number line",
            icon: "🔢",
            resources: {
                videos: "/number-systems-videos",
                lectureNotes: "/number-systems-notes",
                summaryNotes: "/number-systems-summary"
            }
        },
        {
            id: 2,
            title: "Polynomials",
            description: "Polynomial expressions, factor theorem",
            icon: "📈",
            resources: {
                videos: "/polynomials-videos",
                lectureNotes: "/polynomials-notes",
                summaryNotes: "/polynomials-summary"
            }
        },
        {
            id: 3,
            title: "Coordinate Geometry",
            description: "Cartesian plane, plotting points",
            icon: "📍",
            resources: {
                videos: "/coordinate-geometry-videos",
                lectureNotes: "/coordinate-geometry-notes",
                summaryNotes: "/coordinate-geometry-summary"
            }
        },
        {
            id: 4,
            title: "Linear Equations in Two Variables",
            description: "Graphical solutions, algebraic methods",
            icon: "➗",
            resources: {
                videos: "/linear-equations-videos",
                lectureNotes: "/linear-equations-notes",
                summaryNotes: "/linear-equations-summary"
            }
        },
        {
            id: 5,
            title: "Introduction to Euclid's Geometry",
            description: "Axioms, postulates, theorems",
            icon: "📐",
            resources: {
                videos: "/euclid-geometry-videos",
                lectureNotes: "/euclid-geometry-notes",
                summaryNotes: "/euclid-geometry-summary"
            }
        },
        {
            id: 6,
            title: "Lines and Angles",
            description: "Types of angles, parallel lines",
            icon: "📏",
            resources: {
                videos: "/lines-angles-videos",
                lectureNotes: "/lines-angles-notes",
                summaryNotes: "/lines-angles-summary"
            }
        },
        {
            id: 7,
            title: "Triangles",
            description: "Congruency, properties, inequalities",
            icon: "🔺",
            resources: {
                videos: "/triangles-videos",
                lectureNotes: "/triangles-notes",
                summaryNotes: "/triangles-summary"
            }
        },
        {
            id: 8,
            title: "Quadrilaterals",
            description: "Properties, mid-point theorem",
            icon: "⬛",
            resources: {
                videos: "/quadrilaterals-videos",
                lectureNotes: "/quadrilaterals-notes",
                summaryNotes: "/quadrilaterals-summary"
            }
        },
        {
            id: 9,
            title: "Areas of Parallelograms and Triangles",
            description: "Area calculation, theorems",
            icon: "🔷",
            resources: {
                videos: "/areas-videos",
                lectureNotes: "/areas-notes",
                summaryNotes: "/areas-summary"
            }
        },
        {
            id: 10,
            title: "Circles",
            description: "Circle theorems, chords, arcs",
            icon: "⭕",
            resources: {
                videos: "/circles-videos",
                lectureNotes: "/circles-notes",
                summaryNotes: "/circles-summary"
            }
        },
        {
            id: 11,
            title: "Constructions",
            description: "Geometric constructions using compass",
            icon: "✏️",
            resources: {
                videos: "/constructions-videos",
                lectureNotes: "/constructions-notes",
                summaryNotes: "/constructions-summary"
            }
        },
        {
            id: 12,
            title: "Heron's Formula",
            description: "Area of triangles using Heron's formula",
            icon: "△",
            resources: {
                videos: "/herons-formula-videos",
                lectureNotes: "/herons-formula-notes",
                summaryNotes: "/herons-formula-summary"
            }
        },
        {
            id: 13,
            title: "Surface Areas and Volumes",
            description: "Cubes, cuboids, cylinders, cones, spheres",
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
            description: "Mean, median, mode, graphical representation",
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
            description: "Basic probability concepts",
            icon: "🎲",
            resources: {
                videos: "/probability-videos",
                lectureNotes: "/probability-notes",
                summaryNotes: "/probability-summary"
            }
        }
    ];

  return <ChapterPage
    title={"Class 9 Maths Chapters"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default MathsChapters9;