import SubjectGrid from "../../components/ui/SubjectGrid.jsx";

const Class11ScienceSubjects = () => {

  const subjects = [
    {
      name: "Physics",
      icon: "⚛️",
      description: "Explore matter, energy, and fundamental forces of nature",
      color: "bg-blue-100/80 text-blue-900"
    },
    {
      name: "Chemistry",
      icon: "🧪",
      description: "Study composition, structure, and properties of matter",
      color: "bg-purple-100/80 text-purple-900"
    },
    {
      name: "Biology",
      icon: "🧬",
      description: "Understand living organisms and life processes",
      color: "bg-green-100/80 text-green-900"
    },
    {
      name: "Mathematics",
      icon: "📐",
      description: "Master abstract concepts and logical reasoning",
      color: "bg-amber-100/80 text-amber-900"
    },
    {
      name: "Computer Science",
      icon: "💻",
      description: "Learn programming and computational thinking",
      color: "bg-indigo-100/80 text-indigo-900"
    },
    {
      name: "English",
      icon: "📚",
      description: "Enhance communication and literary analysis skills",
      color: "bg-rose-100/80 text-rose-900"
    },
    {
      name: "Physical Education",
      icon: "🏃",
      description: "Develop fitness and sports knowledge",
      color: "bg-red-100/80 text-red-900"
    },
    {
      name: "Optional Subject",
      icon: "➕",
      description: "Choose your specialized subject",
      color: "bg-teal-100/80 text-teal-900"
    }
  ];



  return <SubjectGrid title={"Class 11 Science"} description={"Explore the wonders of scientific knowledge"} heading="Science Subjects" subjects={subjects} base="/assamboard/english/class11/science" />;
};

export default Class11ScienceSubjects;