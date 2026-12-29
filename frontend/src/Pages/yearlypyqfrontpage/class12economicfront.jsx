import React from 'react';
import Link from '../RouteAwareLink.jsx';

const Class12ecompyqfrontcomm = () => {
    const years = [
        // { year: 2025, path: "/class-12-economics-commerece/2025" },
        { year: 2024, path: "/class-12-economics-commerece/2024" },
        // { year: 2023, path: "/class-12-economics-commerece/2023" },
        // { year: 2022, path: "/class-12-economics-commerece/2022" },
        // { year: 2021, path: "/class-12-economics-commerece/2021" },
        // { year: 2020, path: "/class-12-economics-commerece/2020" },
        // { year: 2019, path: "/class-12-economics-commerece/2019" },
        // { year: 2018, path: "/class-12-economics-commerece/2018" },
        // { year: 2017, path: "/class-12-economics-commerece/2017" },
        // { year: 2016, path: "/class-12-economics-commerece/2016" },
        // { year: 2015, path: "/class-12-economics-commerece/2015" },
        // { year: 2014, path: "/class-12-economics-commerece/2014" },
        // { year: 2013, path: "/class-12-economics-commerece/2013" },
        // { year: 2012, path: "/class-12-economics-commerece/2012" },
        // { year: 2011, path: "/class-12-economics-commerece/2011" },
        // { year: 2010, path: "/class-12-economics-commerece/2010" },
      ];
      
      
      

  return (
    <div className="min-h-screen md:min-h-[80vh] bg-blue-50 flex flex-col justify-center items-center">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl relative">
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-2">
            Class 12 Economics PYQs (2010 - 2025)
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Click on a year below to access the previous year question papers with detailed solutions.
          </p>

          {/* Year List */}
          <div className="bg-white rounded-lg p-4 md:p-6">
            <ul className="flex flex-wrap justify-center gap-3">
              {years.map((item, index) => (
                <li key={index} className="w-full sm:w-auto">
                  <Link
                    to={item.path}
                    className="block px-4 py-2 text-center border border-green-500 rounded-lg text-green-600 font-medium hover:bg-green-50 hover:text-green-700 hover:shadow-sm transition-all duration-200"
                  >
                    PYQ {item.year}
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

export default Class12ecompyqfrontcomm;