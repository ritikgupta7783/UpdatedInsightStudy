// components/ChatbotIcon.jsx
import { MessageCircle } from "lucide-react";
import { useState } from "react";

const ChatbotIcon = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    isVisible && (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => {
            // Add your chatbot toggle logic here
            console.log("Chatbot opened");
          }}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all"
          aria-label="Open chatbot"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    )
  );
};

export default ChatbotIcon;