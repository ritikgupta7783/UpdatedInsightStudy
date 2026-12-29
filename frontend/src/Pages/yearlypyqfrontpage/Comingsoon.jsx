import { useNoIndex } from "../../components/useNoIndex.js";
import { BookOpen, Clock, Mail, GraduationCap, Lightbulb } from "lucide-react";
import { useState, useEffect } from "react";

const ComingSoonPage = () => {
  useNoIndex();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Set your launch date here (YYYY, MM-1, DD)
  const launchDate = new Date(2024, 11, 1).getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the email to your backend
    console.log("Email submitted:", email);
    setIsSubmitted(true);
    setEmail("");
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl w-full text-center">
        {/* Logo/Title */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <GraduationCap className="w-10 h-10 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-800"> <span className="text-black">Insight</span>
          <span className="text-red-600">Study</span></h1>
        </div>

        {/* Main Heading */}
        <h2 className="text-5xl font-bold text-gray-900 mb-4">Coming Soon</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          We're building an amazing learning platform to help students master their subjects with ease.
        </p>

        {/* Countdown Timer */}
        {/* <div className="flex justify-center gap-4 mb-12">
          <div className="bg-white p-4 rounded-lg shadow-md w-24">
            <div className="text-3xl font-bold text-blue-600">{timeLeft.days}</div>
            <div className="text-gray-500">Days</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md w-24">
            <div className="text-3xl font-bold text-blue-600">{timeLeft.hours}</div>
            <div className="text-gray-500">Hours</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md w-24">
            <div className="text-3xl font-bold text-blue-600">{timeLeft.minutes}</div>
            <div className="text-gray-500">Minutes</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md w-24">
            <div className="text-3xl font-bold text-blue-600">{timeLeft.seconds}</div>
            <div className="text-gray-500">Seconds</div>
          </div>
        </div> */}

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BookOpen className="w-10 h-10 text-blue-500 mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Comprehensive Notes</h3>
            <p className="text-gray-600">Detailed subject notes for all classes and boards</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Lightbulb className="w-10 h-10 text-yellow-500 mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Smart Solutions</h3>
            <p className="text-gray-600">Step-by-step solutions to all textbook problems</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Clock className="w-10 h-10 text-purple-500 mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Time-Saving</h3>
            <p className="text-gray-600">Quick answers to all your academic doubts</p>
          </div>
        </div>

        {/* Subscription Form */}
        <div className="bg-white p-8 rounded-2xl shadow-md max-w-2xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">Get notified when we launch</h3>
          {isSubmitted ? (
            <div className="bg-green-100 text-green-700 p-4 rounded-lg">
              Thank you! We'll notify you when we're live.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

export default ComingSoonPage;