import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  const teamMembers = [
    {
      name: "Ritik Kr Gupta",
      role: "Founder , Educator & Developer",
      image: "/ritik2.jpg",
      description:
        "NIT Silchar CSE student | Educator & Content Creator | Founder of Insight Study, empowering students through quality education.",
      social: {
        twitter: "#",
        linkedin: "https://www.linkedin.com/in/ritikkrguptaa?utm_source=share&utm_campaign=share_via&utm_content=profile",
      },
    },
    {
      name: "Chinmoy Dutta",
      role: "Educator, full stack developer & Technical Lead",
      image: "/chinmoy2.jpg",
      description:
        "NIT Silchar ECE student | Passionate educator specializing in Physics for JEE/NEET preparation materials",
      social: {
        twitter: "#",
        linkedin: "https://www.linkedin.com/in/chinmoy-dutta-85940a29a?utm_source=share&utm_campaign=share_via&utm_content=profile",
      },
    },
    {
      name: "Bisal Prasad",
      role: "Educator, full stack developer & Academic Content Manager",
      image: "/bisal.jpg",
      description:
        "NIT Silchar ECE student | Passionate educator specializing in Maths/Science | Creates intuitive learning experiences for students",
      social: {
        twitter: "#",
        linkedin: "https://www.linkedin.com/in/bisal-prasad?utm_source=share&utm_campaign=share_via&utm_content=profile",
      },
    },
  ];

  const features = [
    {
      icon: "📚",
      title: "Comprehensive Notes",
      description: "Chapter-wise notes for Classes 9-12 across all subjects",
    },
    {
      icon: "📝",
      title: "PYQ Solutions",
      description:
        "Detailed solutions for Class 10 & 12 previous year questions",
    },
    {
      icon: "🎥",
      title: "Video Lectures",
      description: "Coming soon - Visual learning for complex concepts",
    },
    {
      icon: "🧪",
      title: "JEE/NEET Tests",
      description: "Professional mock tests with detailed analytics",
    },

    {
      icon: "🌐",
      title: "Assamese Content",
      description: "Regional language support coming soon",
    },
    {
      icon: "📱",
      title: "Mobile Friendly",
      description: "Access study materials anytime, anywhere",
    },
    {
      icon: "🤖", // or "🧠" or "💡"
      title: "AI Doubt Solver",
      description:
        "Syllabus-centric AI tutor chatbot for instant academic help",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {/* About  <span className="text-black">Insight</span>
            <span className="text-red-600">Study</span> */}
            <h1 className="items-center justify-center text-3xl md:text-7xl font-bold">
              <span className="text-black">Insight</span>
              <span className="text-red-600">Study</span>
            </h1>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A platform built by students, for students - making quality
            education accessible to all
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="relative bottom-3 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          What We Offer
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story - Now comes after What We Offer */}
      <section className=" py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div className="flex items-center justify-center flex-wrap md:grid-cols-2 gap-12 ">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Journey of Insight Study
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600">
                  I started <strong>Insight Study</strong> as a small YouTube
                  channel 3–4 years ago out of a passion for teaching concepts
                  in Math and Science. I recorded and uploaded a few lecture
                  videos, but balancing JEE preparation and content creation was
                  challenging, so I had to pause the journey. However, the dream
                  never faded. After securing a seat in NIT Silchar, I began
                  working again on this platform during my second year. It took
                  time, effort, and learning—but today, on the day of our
                  official launch, that dream finally becomes reality.
                </p>
                <p className="text-lg text-gray-600">
                  With renewed vision and energy, I restarted Insight Study—this
                  time not alone, but with a dedicated team of my friends.
                  Together with <strong>Bisal</strong> and{" "}
                  <strong>Chinmoy</strong>, we've transformed Insight Study into
                  a comprehensive, student-friendly learning platform.
                </p>
                <p className="text-lg text-gray-600">
                  <span className="font-semibold">
                    🔁 A Fresh Start, A Stronger Mission
                  </span>
                  <br />
                  This isn't just a relaunch—it's a promise. With a dedicated
                  team and a clear mission, we're committed to providing
                  consistent, quality educational content that truly helps
                  students grow.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <h1 className="items-center justify-center text-3xl md:text-7xl font-bold">
                  <span className="text-black">Insight</span>
                  <span className="text-red-600">Study</span>
                </h1>
                <p className="mt-4 text-lg text-gray-600">
                  Empowering students through education
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet The Team */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Meet The Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100"
            >
              <div className="h-60 bg-gray-100 flex items-center justify-center">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-4xl font-bold text-gray-400">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-blue-600 mb-3">{member.role}</p>
                <p className="text-gray-600 mb-4">{member.description}</p>
                <div className="flex space-x-4">
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-600 transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                      </svg>
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white shadow-xl">
          <h2 className="text-2xl font-bold mb-6">Founder's Message</h2>
          <blockquote className="text-lg italic mb-6">
            "As the founder of Insight Study, I extend my heartfelt gratitude to
            my good friends Bisal and Chinmoy for believing in this vision and
            joining me in this long-run project with a similar vision and
            interest for teaching. I'm also deeply thankful to all my friends
            who encouraged, helped, and motivated me when I needed it the most.
            Your support means everything."
          </blockquote>
          <div className="flex items-center">
            <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center mr-4">
              <span className="font-bold">RG</span>
            </div>
            <div>
              <p className="font-semibold">Ritik Kr Gupta</p>
              <p className="text-blue-200">Founder, Insight Study</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Elevate Your Learning?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join thousands of students who are already using Insight Study to
            boost their academic performance
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition duration-300 transform hover:scale-105">
            Explore Our Resources
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
