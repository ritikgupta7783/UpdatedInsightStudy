import DoubtSolverChatbot from "../components/DoubtSolverChatbot";
import { BookOpen, GraduationCap, Lightbulb } from "lucide-react";

const features = [
  {
    icon: <BookOpen className="w-8 h-8 text-blue-500" />,
    title: "NCERT Solutions",
    description: "Step-by-step explanations for all NCERT textbook problems"
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-purple-500" />,
    title: "Exam Prep",
    description: "JEE, NEET, and board exam focused guidance"
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-amber-500" />,
    title: "Concept Clarification",
    description: "Clear your fundamental doubts instantly"
  }
];

const DoubtSolverPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto py-12 px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your Personal <span className="text-blue-600">Academic Doubt Solver</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get instant explanations for math problems, science concepts, and NCERT solutions
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-center mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Chatbot Container */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          <DoubtSolverChatbot expandedMode={true} />
        </div>
      </div>
    </div>
  );
};

export default DoubtSolverPage;