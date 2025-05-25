import { useState } from 'react';
import { Link } from 'react-router-dom';

const Pyqfrontpage = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleDropdown = (sectionId) => {
    setOpenSection(openSection === sectionId ? null : sectionId);
  };

  const classData = {
    class8: {
      title: "Class 8",
      subjects: [
        { name: "Mathematics", path: "/pyq-solutions/class-8-mathematics" },
        { name: "Science", path: "/pyq-solutions/class-8-science" },
        { name: "Social Science", path: "/pyq-solutions/class-8-social-science" },
        { name: "English", path: "/pyq-solutions/class-8-english" },
        { name: "Hindi", path: "/pyq-solutions/class-8-hindi" }
      ]
    },
    class9: {
      title: "Class 9",
      subjects: [
        { name: "Mathematics", path: "/pyq-solutions/class-9-mathematics" },
        { name: "Advance Mathematics", path: "/dropdown/class9advance" },
        { name: "Science", path: "/pyq-solutions/class-9-science" },
        { name: "Social Science", path: "/pyq-solutions/class-9-social-science" },
        { name: "English", path: "/pyq-solutions/class-9-english" },
        { name: "Hindi", path: "/pyq-solutions/class-9-hindi" }
      ]
    },
    class10: {
      title: "Class 10",
      subjects: [
        { name: "Mathematics", path: "/pyq-solutions/class-10-mathematics" },
        { name: "Advance Mathematics", path: "/pyq-solutions/class10advance" },
        { name: "Science", path: "/pyq-solutions/class-10-science" },
        { name: "Social Science", path: "/pyq-solutions/class-10-social-science" },
        { name: "English", path: "/pyq-solutions/class-10-english" },
        { name: "Hindi", path: "/pyq-solutions/class-10-hindi" }
      ]
    },
    class11Science: {
      title: "Class 11 Science",
      subjects: [
        { name: "Physics", path: "/pyq-solutions/class-11-physics" },
        { name: "Chemistry", path: "/pyq-solutions/class-11-chemistry" },
        { name: "Biology", path: "/pyq-solutions/class-11-biology" },
        { name: "Mathematics", path: "/pyq-solutions/class-11-mathematics" },
        { name: "English", path: "/pyq-solutions/class-11-english" },
        { name: "Alternative English", path: "/pyq-solutions/class-11-alternative-english" }
      ]
    },
    class11Commerce: {
      title: "Class 11 Commerce",
      subjects: [
        { name: "Accountancy", path: "/pyq-solutions/class-11-accountancy" },
        { name: "Business Studies", path: "/pyq-solutions/class-11-business-studies" },
        { name: "Economics", path: "/pyq-solutions/class-11-economics" },
        { name: "Banking & Finance", path: "/pyq-solutions/class-11-banking" },
        { name: "English", path: "/pyq-solutions/class-11-english" },
        { name: "Commercial Mathematics and Statistics", path: "/pyq-solutions/class-11-commercial-maths-statistics" },
        { name: "Alternative English", path: "/pyq-solutions/class-11-alternative-english" }
      ]
    },
    class11Arts: {
      title: "Class 11 Arts",
      subjects: [
        { name: "Economics", path: "/pyq-solutions/class-11-history" },
        { name: "Political Science", path: "/pyq-solutions/class-11-political-science" },
        { name: "Geography", path: "/pyq-solutions/class-11-geography" },
        { name: "Sociology", path: "/pyq-solutions/class-11-sociology" },
        { name: "Philosophy", path: "/pyq-solutions/class-11-Philosophy" },
        { name: "Psychology", path: "/pyq-solutions/class-11-sociology" },
        { name: "Education", path: "/pyq-solutions/class-11-sociology" },
        { name: "English", path: "/pyq-solutions/class-11-sociology" },
        { name: "Alternative English", path: "/pyq-solutions/class-11-sociology" },
        { name: "Environmental Studies", path: "/pyq-solutions/class-11-Environment" },
        { name:"history", path:"/pyq-solutions/class-11-history"},
      ]
    },
    class12Science: {
      title: "Class 12 Science",
      subjects: [
        { name: "Physics", path: "/pyq-solutions/class-12-physics" },
        { name: "Chemistry", path: "/pyq-solutions/class-12-chemistry" },
        { name: "Biology", path: "/pyq-solutions/class-12-biology" },
        { name: "Mathematics", path: "/pyq-solutions/class-12-mathematics" },
        { name: "English", path: "/pyq-solutions/class-12-english" },
        // // { name: "Alternative English", path: "/pyq-solutions/class-12-mathematics" },
        // {name:"Computer Science", path:"/pyq-solutions/class-12-computer-science"},
      ]
    },
    class12Commerce: {
      title: "Class 12 Commerce",
      subjects: [
        { name: "Accountancy", path: "/pyq-solutions/class-12-accountancy" },
        { name: "Business Studies", path: "/pyq-solutions/class-12-business-studies" },
        { name: "Economics", path: "/pyq-solutions/class-12-economics-commerce" },
        { name: "Banking & Finance", path: "/pyq-solutions/class-12-finance" },
        { name: "English", path: "/pyq-solutions/class-12-english" },
        // { name: "Alternative English", path: "/pyq-solutions/class-12-banking" }
      ]
    },
    class12Arts: {
      title: "Class 12 Arts",
      subjects: [
        { name: "Economics", path: "/pyq-solutions/class-12-economics-arts" },
        { name: "Political Science", path: "/pyq-solutions/class-12-political-science" },
        { name: "Geography", path: "/pyq-solutions/class-12-geography" },
        { name: "Sociology", path: "/pyq-solutions/class-12-sociology" },
        { name: "Philosophy", path: "/pyq-solutions/class-12-philosophy" },
        // { name: "Psychology", path: "/pyq-solutions/class-12-sociology" },
        // { name: "Education", path: "/pyq-solutions/class-12-sociology" },
        { name: "English", path: "/pyq-solutions/class-12-english" },
        // { name: "Alternative English", path: "/pyq-solutions/class-12-sociology" },
        // { name: "Environmental Studies", path: "/pyq-solutions/class-12-Environment" },
        {name:"history", path:"/pyq-solutions/class-12-history"},
      ]
    }
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-6">PYQ Solutions</h1>
        <h2 id="top-heading" className="text-xl text-center text-blue-600 mb-8">
          Select a class or stream below to access previous year question papers.
        </h2>

        {/* Class Sections */}
        <div className="space-y-4">
          {/* Class 8 */}
          {/* <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class8')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class8.title}
              <span>{openSection === 'class8' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class8' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class8.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Class 9 */}
          {/* <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class9')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class9.title}
              <span>{openSection === 'class9' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class9' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class9.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Class 10 */}
          <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class10')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class10.title}
              <span>{openSection === 'class10' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class10' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class10.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Class 11 Science */}
          {/* <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class11Science')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class11Science.title}
              <span>{openSection === 'class11Science' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class11Science' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class11Science.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Class 11 Commerce */}
          {/* <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class11Commerce')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class11Commerce.title}
              <span>{openSection === 'class11Commerce' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class11Commerce' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class11Commerce.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Class 11 Arts */}
          {/* <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class11Arts')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class11Arts.title}
              <span>{openSection === 'class11Arts' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class11Arts' ? 'min-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class11Arts.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Class 12 Science */}
          <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class12Science')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class12Science.title}
              <span>{openSection === 'class12Science' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class12Science' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class12Science.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Class 12 Commerce */}
          <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class12Commerce')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class12Commerce.title}
              <span>{openSection === 'class12Commerce' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class12Commerce' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class12Commerce.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Class 12 Arts */}
          <div 
            className="bg-white p-4 rounded-lg shadow-md cursor-pointer border-l-4 border-green-500"
            onClick={() => toggleDropdown('class12Arts')}
          >
            <h2 className="text-xl font-semibold flex justify-between items-center">
              {classData.class12Arts.title}
              <span>{openSection === 'class12Arts' ? '⮝' : '⮟'}</span>
            </h2>
            <ul className={`mt-2 space-y-2 overflow-hidden transition-all duration-300 ${openSection === 'class12Arts' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              {classData.class12Arts.subjects.map((subject, index) => (
                <li key={index} className="border-b border-gray-200 last:border-b-0">
                  <Link to={subject.path} className="block py-2 px-3 text-green-600 font-medium hover:bg-green-50 rounded transition">
                    {subject.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pyqfrontpage;