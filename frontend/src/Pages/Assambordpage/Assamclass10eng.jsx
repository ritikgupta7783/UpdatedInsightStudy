import SubjectGrid from "../../components/ui/SubjectGrid.jsx";

const Class10subject = () => {

  const subjects = [
    {
      name: "Assamese",
      icon: "🪷",
      description: "Assamese language and literature",
      color: "bg-blue-100/80 text-blue-900"
    },
    {
      name: "English",
      icon: "📚",
      description: "English language and literature",
      color: "bg-purple-100/80 text-purple-900"
    },
    {
      name: "Mathematics",
      icon: "🧮",
      description: "General Mathematics curriculum",
      color: "bg-green-100/80 text-green-900"
    },
    {
      name: "General Science",
      icon: "🔬",
      description: "Physics, Chemistry and Biology",
      color: "bg-amber-100/80 text-amber-900"
    },
    {
      name: "Social Science", to: "/notes/class10",
      icon: "🌍",
      description: "History, Geography, Civics and Economics",
      color: "bg-indigo-100/80 text-indigo-900"
    },
    {
      name: "Hindi",
      icon: "📖",
      description: "Hindi language and literature",
      color: "bg-rose-100/80 text-rose-900"
    },
    {
      name: "Advanced Mathematics",
      icon: "🧠",
      description: "Additional mathematics topics",
      color: "bg-red-100/80 text-red-900"
    },
    {
      name: "Computer Science",
      icon: "💻",
      description: "Fundamentals of computing",
      color: "bg-teal-100/80 text-teal-900"
    },
    {
      name: "Environmental Science",
      icon: "🌱",
      description: "Environmental studies and awareness",
      color: "bg-emerald-100/80 text-emerald-900"
    }
  ];



  return <SubjectGrid title={"Class 10(SEBA)"} description={"As Per Seba Curriculam"} heading="Class 10 Subjects" subjects={subjects} base="/assamboard/english/class10" />;
};

export default Class10subject;