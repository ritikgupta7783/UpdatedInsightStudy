import ChapterPage from "../../components/ui/ChapterPage.jsx";

const ScienceChapters10 = () => {

  // Class 10 Science Chapters (CBSE/SEBA/other boards)
  const chapters = [
    {
      id: 1,
      title: "Chemical Reactions and Equations",
      description: "Types of reactions, balancing equations",
      icon: "⚗️",
      resources: {
        videos: "/chemical-reactions-videos",
        lectureNotes: "/notes/class10/chemical-reactions-and-equations",
        summaryNotes: "/chemical-reactions-summary"
      }
    },
    {
      id: 2,
      title: "Acids, Bases and Salts",
      description: "pH, indicators, neutralization reactions",
      icon: "🧪",
      resources: {
        videos: "/acids-bases-videos",
        lectureNotes: "/notes/class10/acids,-bases-and-salts",
        summaryNotes: "/acids-bases-summary"
      }
    },
    {
      id: 3,
      title: "Metals and Non-metals",
      description: "Properties, reactivity series, extraction",
      icon: "⛏️",
      resources: {
        videos: "/metals-videos",
        lectureNotes: "/notes/class10/metals-and-non-metals",
        summaryNotes: "/metals-summary"
      }
    },
    {
      id: 4,
      title: "Carbon and its Compounds",
      description: "Covalent bonding, hydrocarbons, functional groups",
      icon: "🔘",
      resources: {
        videos: "/carbon-videos",
        lectureNotes: "/carbon-notes",
        summaryNotes: "/carbon-summary"
      }
    },
    {
      id: 5,
      title: "Periodic Classification of Elements",
      description: "Modern periodic table, trends",
      icon: "🧮",
      resources: {
        videos: "/periodic-table-videos",
        lectureNotes: "/periodic-table-notes",
        summaryNotes: "/periodic-table-summary"
      }
    },
    {
      id: 6,
      title: "Life Processes",
      description: "Nutrition, respiration, transportation",
      icon: "🧬",
      resources: {
        videos: "/life-processes-videos",
        lectureNotes: "/notes/class10/life-processes",
        summaryNotes: "/life-processes-summary"
      }
    },
    {
      id: 7,
      title: "Control and Coordination",
      description: "Nervous system, hormones, reflex actions",
      icon: "🧠",
      resources: {
        videos: "/control-coordination-videos",
        lectureNotes: "/notes/class10/control-and-coordination",
        summaryNotes: "/control-coordination-summary"
      }
    },
    {
      id: 8,
      title: "How do Organisms Reproduce?",
      description: "Asexual and sexual reproduction",
      icon: "🌸",
      resources: {
        videos: "/reproduction-videos",
        lectureNotes: "/notes/class10/how-do-organisms-reproduce",
        summaryNotes: "/reproduction-summary"
      }
    },
    {
      id: 9,
      title: "Heredity and Evolution",
      description: "Mendel's laws, DNA, natural selection",
      icon: "🧬",
      resources: {
        videos: "/heredity-videos",
        lectureNotes: "/heredity-notes",
        summaryNotes: "/heredity-summary"
      }
    },
    {
      id: 10,
      title: "Light - Reflection and Refraction",
      description: "Mirrors, lenses, power of lens",
      icon: "🔦",
      resources: {
        videos: "/light-videos",
        lectureNotes: "/notes/class10/light---reflection-and-refraction",
        summaryNotes: "/light-summary"
      }
    },
    {
      id: 11,
      title: "Human Eye and Colorful World",
      description: "Eye defects, dispersion, scattering",
      icon: "👁️",
      resources: {
        videos: "/human-eye-videos",
        lectureNotes: "/human-eye-notes",
        summaryNotes: "/human-eye-summary"
      }
    },
    {
      id: 12,
      title: "Electricity",
      description: "Ohm's law, circuits, power",
      icon: "⚡",
      resources: {
        videos: "/electricity-videos",
        lectureNotes: "/electricity-notes",
        summaryNotes: "/electricity-summary"
      }
    },
    {
      id: 13,
      title: "Magnetic Effects of Electric Current",
      description: "EM induction, electric motor, generator",
      icon: "🧲",
      resources: {
        videos: "/magnetic-effects-videos",
        lectureNotes: "/magnetic-effects-notes",
        summaryNotes: "/magnetic-effects-summary"
      }
    },
    {
      id: 14,
      title: "Sources of Energy",
      description: "Renewable vs non-renewable, solar energy",
      icon: "☀️",
      resources: {
        videos: "/energy-sources-videos",
        lectureNotes: "/notes/class10/sources-of-energy",
        summaryNotes: "/energy-sources-summary"
      }
    },
    {
      id: 15,
      title: "Our Environment",
      description: "Ecosystems, food chains, waste management",
      icon: "🌍",
      resources: {
        videos: "/environment-videos",
        lectureNotes: "/environment-notes",
        summaryNotes: "/environment-summary"
      }
    },
    {
      id: 16,
      title: "Sustainable Management of Natural Resources",
      description: "Conservation, water harvesting",
      icon: "♻️",
      resources: {
        videos: "/natural-resources-videos",
        lectureNotes: "/natural-resources-notes",
        summaryNotes: "/natural-resources-summary"
      }
    }
  ];

  return <ChapterPage
    title={"Class 10 Science"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default ScienceChapters10;