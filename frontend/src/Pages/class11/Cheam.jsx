import ChapterPage from "../../components/ui/ChapterPage.jsx";

const ChemistryChapters11 = () => {

  const chapters = [
    {
      id: 1,
      title: "Some Basic Concepts of Chemistry",
      description: "Introduction to chemistry concepts and calculations",
      icon: "🧪",
      resources: {
        videos: "#basic-concepts-videos",
        lectureNotes: "#basic-concepts-notes",
        summaryNotes: "#basic-concepts-summary"
      }
    },
    {
      id: 2,
      title: "Structure of Atom",
      description: "Atomic models and quantum mechanical concepts",
      icon: "⚛️",
      resources: {
        videos: "#atomic-structure-videos",
        lectureNotes: "#atomic-structure-notes",
        summaryNotes: "#atomic-structure-summary"
      }
    },
    {
      id: 3,
      title: "Classification of Elements and Periodicity in Properties",
      description: "Periodic table and periodic trends",
      icon: "📊",
      resources: {
        videos: "#periodic-table-videos",
        lectureNotes: "#periodic-table-notes",
        summaryNotes: "#periodic-table-summary"
      }
    },
    {
      id: 4,
      title: "Chemical Bonding and Molecular Structure",
      description: "Types of chemical bonds and molecular shapes",
      icon: "🔗",
      resources: {
        videos: "#chemical-bonding-videos",
        lectureNotes: "#chemical-bonding-notes",
        summaryNotes: "#chemical-bonding-summary"
      }
    },
    {
      id: 5,
      title: "States of Matter: Gases and Liquids",
      description: "Behavior of gases and liquids",
      icon: "💨",
      resources: {
        videos: "#states-matter-videos",
        lectureNotes: "#states-matter-notes",
        summaryNotes: "#states-matter-summary"
      }
    },
    {
      id: 6,
      title: "Thermodynamics",
      description: "Laws of thermodynamics and thermochemistry",
      icon: "🔥",
      resources: {
        videos: "#thermodynamics-videos",
        lectureNotes: "#thermodynamics-notes",
        summaryNotes: "#thermodynamics-summary"
      }
    },
    {
      id: 7,
      title: "Equilibrium",
      description: "Chemical equilibrium concepts",
      icon: "⚖️",
      resources: {
        videos: "#equilibrium-videos",
        lectureNotes: "#equilibrium-notes",
        summaryNotes: "#equilibrium-summary"
      }
    },
    {
      id: 8,
      title: "Redox Reactions",
      description: "Oxidation-reduction reactions",
      icon: "🔄",
      resources: {
        videos: "#redox-videos",
        lectureNotes: "#redox-notes",
        summaryNotes: "#redox-summary"
      }
    },
    {
      id: 9,
      title: "Hydrogen",
      description: "Properties and compounds of hydrogen",
      icon: "H",
      resources: {
        videos: "#hydrogen-videos",
        lectureNotes: "#hydrogen-notes",
        summaryNotes: "#hydrogen-summary"
      }
    },
    {
      id: 10,
      title: "The s-Block Elements",
      description: "Alkali and alkaline earth metals",
      icon: "🧂",
      resources: {
        videos: "#s-block-videos",
        lectureNotes: "#s-block-notes",
        summaryNotes: "#s-block-summary"
      }
    },
    {
      id: 11,
      title: "The p-Block Elements",
      description: "Boron, carbon, nitrogen family elements",
      icon: "🧬",
      resources: {
        videos: "#p-block-videos",
        lectureNotes: "#p-block-notes",
        summaryNotes: "#p-block-summary"
      }
    },
    {
      id: 12,
      title: "Organic Chemistry: Some Basic Principles and Techniques",
      description: "Fundamentals of organic chemistry",
      icon: "🛢️",
      resources: {
        videos: "#organic-basics-videos",
        lectureNotes: "#organic-basics-notes",
        summaryNotes: "#organic-basics-summary"
      }
    },
    {
      id: 13,
      title: "Hydrocarbons",
      description: "Alkanes, alkenes, alkynes and aromatic compounds",
      icon: "⛽",
      resources: {
        videos: "#hydrocarbons-videos",
        lectureNotes: "#hydrocarbons-notes",
        summaryNotes: "#hydrocarbons-summary"
      }
    },
    {
      id: 14,
      title: "Environmental Chemistry",
      description: "Chemistry of the environment",
      icon: "🌍",
      resources: {
        videos: "#environmental-videos",
        lectureNotes: "#environmental-notes",
        summaryNotes: "#environmental-summary"
      }
    }
  ];

  return <ChapterPage
    title={"Class 11 Chemistry Chapters"}
    description={"Complete curriculum with learning resources"}
    actions={[["videos", "Video Lectures", "Detailed video explanations"], ["lectureNotes", "Lecture Notes", "Complete chapter notes"], ["summaryNotes", "Summary Notes", "Quick revision material"]]}
    chapters={chapters}
  />;
};

export default ChemistryChapters11;