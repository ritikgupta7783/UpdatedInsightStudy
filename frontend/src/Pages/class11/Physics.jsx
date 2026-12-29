import ChapterPage from "../../components/ui/ChapterPage.jsx";

const PhysicsChapters11 = () => {

    // Complete list of Class 11 Physics chapters with placeholder links
    const chapters = [
        {
            id: 1,
            title: "Physical World",
            description: "Understanding the nature of physical laws",
            icon: "🌌",
            resources: {
                videos: "/physical-world-videos",
                lectureNotes: "/physical-world-notes",
                summaryNotes: "/physical-world-summary"
            }
        },
        {
            id: 2,
            title: "Units and Measurements",
            description: "Fundamental concepts of measurement",
            icon: "📏",
            resources: {
                videos: "/units-measurements-videos",
                lectureNotes: "/units-measurements-notes",
                summaryNotes: "/units-measurements-summary"
            }
        },
        {
            id: 3,
            title: "Motion in a Straight Line",
            description: "Kinematics of linear motion",
            icon: "➡️",
            resources: {
                videos: "/motion-straight-line-videos",
                lectureNotes: "/motion-straight-line-notes",
                summaryNotes: "/motion-straight-line-summary"
            }
        },
        {
            id: 4,
            title: "Motion in a Plane",
            description: "Vector quantities and 2D motion",
            icon: "↗️",
            resources: {
                videos: "/motion-plane-videos",
                lectureNotes: "/motion-plane-notes",
                summaryNotes: "/motion-plane-summary"
            }
        },
        {
            id: 5,
            title: "Laws of Motion",
            description: "Newton's laws and applications",
            icon: "⚖️",
            resources: {
                videos: "/laws-motion-videos",
                lectureNotes: "/laws-motion-notes",
                summaryNotes: "/laws-motion-summary"
            }
        },
        {
            id: 6,
            title: "Work, Energy and Power",
            description: "Concepts of work, energy and power",
            icon: "💪",
            resources: {
                videos: "/work-energy-power-videos",
                lectureNotes: "/work-energy-power-notes",
                summaryNotes: "/work-energy-power-summary"
            }
        },
        {
            id: 7,
            title: "System of Particles and Rotational Motion",
            description: "Dynamics of rigid bodies",
            icon: "🔄",
            resources: {
                videos: "/rotational-motion-videos",
                lectureNotes: "/rotational-motion-notes",
                summaryNotes: "/rotational-motion-summary"
            }
        },
        {
            id: 8,
            title: "Gravitation",
            description: "Universal law of gravitation",
            icon: "🌎",
            resources: {
                videos: "/gravitation-videos",
                lectureNotes: "/gravitation-notes",
                summaryNotes: "/gravitation-summary"
            }
        },
        {
            id: 9,
            title: "Mechanical Properties of Solids",
            description: "Elastic behavior of materials",
            icon: "🧱",
            resources: {
                videos: "/mechanical-solids-videos",
                lectureNotes: "/mechanical-solids-notes",
                summaryNotes: "/mechanical-solids-summary"
            }
        },
        {
            id: 10,
            title: "Mechanical Properties of Fluids",
            description: "Behavior of fluids",
            icon: "💧",
            resources: {
                videos: "/mechanical-fluids-videos",
                lectureNotes: "/mechanical-fluids-notes",
                summaryNotes: "/mechanical-fluids-summary"
            }
        },
        {
            id: 11,
            title: "Thermal Properties of Matter",
            description: "Heat transfer and properties",
            icon: "🌡️",
            resources: {
                videos: "/thermal-properties-videos",
                lectureNotes: "/thermal-properties-notes",
                summaryNotes: "/thermal-properties-summary"
            }
        },
        {
            id: 12,
            title: "Thermodynamics",
            description: "Laws of thermodynamics",
            icon: "🔥",
            resources: {
                videos: "/thermodynamics-videos",
                lectureNotes: "/thermodynamics-notes",
                summaryNotes: "/thermodynamics-summary"
            }
        },
        {
            id: 13,
            title: "Kinetic Theory",
            description: "Molecular theory of gases",
            icon: "🌀",
            resources: {
                videos: "/kinetic-theory-videos",
                lectureNotes: "/kinetic-theory-notes",
                summaryNotes: "/kinetic-theory-summary"
            }
        },
        {
            id: 14,
            title: "Oscillations",
            description: "Periodic motion and SHM",
            icon: "⏳",
            resources: {
                videos: "/oscillations-videos",
                lectureNotes: "/oscillations-notes",
                summaryNotes: "/oscillations-summary"
            }
        },
        {
            id: 15,
            title: "Waves",
            description: "Wave motion and sound",
            icon: "🌊",
            resources: {
                videos: "/waves-videos",
                lectureNotes: "/waves-notes",
                summaryNotes: "/waves-summary"
            }
        }
    ];

  return <ChapterPage
    title={"Class 11 Physics Chapters"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default PhysicsChapters11;