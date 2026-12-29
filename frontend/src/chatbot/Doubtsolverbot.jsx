import { MessageCircle, X, Send, BookOpen, Image, Trash2, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { usebotstore } from "../store/botcontroll.store.js";

const sampleQuestions = [
  "Explain quadratic equations?",
  "What is Newton's First Law?",
  "Class 10 Maths Chapter 3 solution"
];

const DoubtSolverChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [selectedImages, setSelectedImages] = useState([]);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const { getresponse, isresponseload } = usebotstore();

  const formatResponse = (msg) => {
    return msg.split('\n').map((line, i) => (
      <p key={i} className="mb-2">
        {line.split('**').map((segment, j) =>
          j % 2 === 1 ? <strong key={j}>{segment}</strong> : segment
        )}
      </p>
    ));
  };

  const handleSend = async () => {
    if (input.trim() || selectedImages.length > 0) {
      const newMessage = {
        text: input,
        sender: "user",
        images: [...selectedImages]
      };

      setMessages([...messages, newMessage]);
      setInput("");
      setSelectedImages([]);

      const file = selectedImages[0]?.file;
      const botresponse = await getresponse(input, file);
      
      setMessages(prev => [
        ...prev,
        {
          text: formatResponse(botresponse.reply),
          sender: "bot"
        }
      ]);
    }
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newImages = files.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      }));
      setSelectedImages([...selectedImages, ...newImages]);
    }
    e.target.value = null;
  };

  const removeImage = (index) => {
    const newImages = [...selectedImages];
    URL.revokeObjectURL(newImages[index].preview);
    newImages.splice(index, 1);
    setSelectedImages(newImages);
  };

  useEffect(() => {
    return () => {
      selectedImages.forEach(image => URL.revokeObjectURL(image.preview));
    };
  }, [selectedImages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isresponseload]);

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div className="flex h-[min(500px,calc(100dvh-2rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-lg border border-border bg-surface text-text shadow-overlay">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-primary p-3 text-white">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <h3 className="font-semibold">Academic Doubt Solver</h3>
            </div>
            <button type="button" aria-label="Close academic doubt solver" onClick={() => setIsOpen(false)} className="min-h-11 min-w-11 rounded p-2 hover:bg-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Welcome Screen */}
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col">
              <div className="p-4 flex flex-col items-center justify-center text-center bg-gray-50 flex-1">
                <BookOpen className="w-10 h-10 text-blue-500 mb-3" />
                <h4 className="font-medium text-lg mb-1">How can I help you today?</h4>
                <p className="text-sm text-gray-600 mb-4">Ask questions about Math, Science or NCERT syllabus</p>

                <div className="w-full">
                  <h5 className="text-xs font-semibold text-gray-500 mb-2">TRY ASKING</h5>
                  <div className="space-y-2">
                    {sampleQuestions.map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          setInput(q);
                          document.getElementById("chat-input")?.focus();
                        }}
                        className="w-full text-sm p-2 bg-blue-50 hover:bg-blue-100 rounded text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="p-3 border-t relative bottom-2">
                {selectedImages.length > 0 && (
                  <div className="flex gap-2 mb-2 overflow-x-auto pb-2">
                    {selectedImages.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image.preview}
                          alt={`Preview ${index}`}
                          className="h-12 w-12 object-cover rounded border"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="Attach image"
                  >
                    <Image className="w-5 h-5" />
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageSelect}
                      accept="image/*"
                      multiple
                      className="hidden"
                    />
                  </button>
                  <input
                    id="chat-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your doubt..."
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleSend}
                    disabled={(!input.trim() && selectedImages.length === 0) || isresponseload}
                    className="p-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.sender === "user"
                          ? "bg-blue-600 text-white rounded-br-none"
                          : "bg-gray-100 text-gray-800 rounded-bl-none"
                      }`}
                    >
                      {msg.text}
                      {msg.images && msg.images.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {msg.images.map((img, idx) => (
                            <img
                              key={idx}
                              src={img.preview}
                              alt={`Attachment ${idx}`}
                              className="max-h-24 max-w-full rounded border border-white/50"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isresponseload && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-800 p-3 rounded-lg rounded-bl-none max-w-[80%]">
                      <Loader2 className="w-5 h-5 animate-spin" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3 border-t relative bottom-2">
                {selectedImages.length > 0 && (
                  <div className="flex gap-2 mb-2 overflow-x-auto pb-2">
                    {selectedImages.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image.preview}
                          alt={`Preview ${index}`}
                          className="h-12 w-12 object-cover rounded border"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="Attach image"
                  >
                    <Image className="w-5 h-5" />
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageSelect}
                      accept="image/*"
                      multiple
                      className="hidden"
                    />
                  </button>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your doubt..."
                    className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleSend}
                    disabled={(!input.trim() && selectedImages.length === 0) || isresponseload}
                    className="p-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-full bg-primary p-3 text-white shadow-overlay transition hover:bg-primary-hover" aria-label="Open academic doubt solver"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default DoubtSolverChatbot;