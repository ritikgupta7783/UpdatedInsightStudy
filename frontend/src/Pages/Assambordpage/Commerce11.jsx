import SubjectGrid from "../../components/ui/SubjectGrid.jsx";

const Class11commerce = () => {

  const subjects = [
    { 
      name: "Accountancy", 
      icon: "📊",
      description: "Learn financial record keeping and accounting principles",
      color: "bg-amber-100/80 text-amber-900"
    },
    { 
      name: "Business Studies", 
      icon: "🏢",
      description: "Explore business organizations and management concepts",
      color: "bg-teal-100/80 text-teal-900"
    },
    { 
      name: "Economics", 
      icon: "💹",
      description: "Understand market dynamics and economic theories",
      color: "bg-emerald-100/80 text-emerald-900"
    },
    { 
      name: "Commercial Mathematics & Statistics", 
      icon: "🧮",
      description: "Master business math and statistical analysis",
      color: "bg-blue-100/80 text-blue-900"
    },
    { 
      name: "Banking", 
      icon: "🏦",
      description: "Study financial institutions and banking operations",
      color: "bg-indigo-100/80 text-indigo-900"
    },
    { 
      name: "Finance", 
      icon: "💰",
      description: "Dive into financial management and investment strategies",
      color: "bg-purple-100/80 text-purple-900"
    },
    { 
      name: "English", 
      icon: "📚",
      description: "Enhance communication and literary analysis skills",
      color: "bg-rose-100/80 text-rose-900"
    },
    { 
      name: "Alternative English", 
      icon: "✍️",
      description: "Explore diverse English literature and writing styles",
      color: "bg-pink-100/80 text-pink-900"
    }
  ];



  return <SubjectGrid title={"Class 11 Commerce"} description={"Your gateway to business and financial knowledge"} heading="Explore Subjects" subjects={subjects} base="/class11commerce" />;
};

export default Class11commerce;