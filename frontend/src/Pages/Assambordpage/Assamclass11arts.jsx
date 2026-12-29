import SubjectGrid from "../../components/ui/SubjectGrid.jsx";

const Class11ArtsAHSEC = () => {

  const subjects = [
    { 
      name: "History", 
      icon: "🏛️",
      description: "Indian history, world history and historiography with focus on Assam's rich heritage",
      color: "bg-amber-100/80 text-amber-900"
    },
    { 
      name: "Political Science", 
      icon: "📜",
      description: "Political theory, Indian constitution and comparative governments",
      color: "bg-blue-100/80 text-blue-900"
    },
    { 
      name: "Geography", 
      icon: "🌍",
      description: "Physical geography, human geography and Assam's geographical features",
      color: "bg-green-100/80 text-green-900"
    },
    { 
      name: "Economics", 
      icon: "💹",
      description: "Indian economic development, statistics and Assam's economy",
      color: "bg-purple-100/80 text-purple-900"
    },
    { 
      name: "Anthropology", 
      icon: "👥",
      description: "Study of human societies, cultures and Assam's tribal communities",
      color: "bg-indigo-100/80 text-indigo-900"
    },
    { 
      name: "English", 
      icon: "📚",
      description: "Core English with literature, composition and communication skills",
      color: "bg-red-100/80 text-red-900"
    },
    { 
      name: "Alternative English", 
      icon: "✍️",
      description: "Alternative English literature and language course",
      color: "bg-pink-100/80 text-pink-900"
    },
    { 
      name: "Assamese", 
      icon: "🪷",
      description: "Assamese literature, composition and Axomiya Bhasa",
      color: "bg-teal-100/80 text-teal-900"
    },
    { 
      name: "Hindi", 
      icon: "📖",
      description: "Hindi literature and language course",
      color: "bg-orange-100/80 text-orange-900"
    },
    { 
      name: "Philosophy", 
      icon: "🧠",
      description: "Logic, ethics and Indian philosophical traditions",
      color: "bg-yellow-100/80 text-yellow-900"
    },
    { 
      name: "Education", 
      icon: "🏫",
      description: "Educational psychology and teaching methodologies",
      color: "bg-emerald-100/80 text-emerald-900"
    },
    { 
      name: "Sociology", 
      icon: "🏘️",
      description: "Indian society, social institutions and Assam's social structure",
      color: "bg-violet-100/80 text-violet-900"
    },
    { 
      name: "Home Science", 
      icon: "🧵",
      description: "Nutrition, child development and home management",
      color: "bg-rose-100/80 text-rose-900"
    },
    { 
      name: "Fine Arts", 
      icon: "🎨",
      description: "Assamese traditional art, painting and sculpture",
      color: "bg-sky-100/80 text-sky-900"
    },
    { 
      name: "Music", 
      icon: "🎵",
      description: "Indian classical music and Assam's folk music traditions",
      color: "bg-fuchsia-100/80 text-fuchsia-900"
    }
  ];



  return (
    <SubjectGrid title={"Class 11 Arts (AHSEC)"} description={"Assam Higher Secondary Education Council Curriculum. Exploring Assam's Cultural and Academic Heritage"} heading="AHSEC Arts Stream Subjects" subjects={subjects} base="/class11/arts">
      <div className="mt-8 rounded-lg bg-warning-soft p-4 text-sm text-warning">
        <p>
              <strong>Note:</strong> As per AHSEC guidelines, students must choose:<br />
              1. English or Alternative English as compulsory language<br />
              2. One MIL (Assamese/Hindi/etc.)<br />
              3. Four elective subjects from the options above
            </p>
      </div>
    </SubjectGrid>
  );
};

export default Class11ArtsAHSEC;