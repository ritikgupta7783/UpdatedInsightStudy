import YearList from "../../components/ui/YearList.jsx";

const Class12ecomartsfront = () => {
    const years = [
        // { year: 2025, path: "/class-12-arts-economics/2025" },
        // { year: 2024, path: "/class-12-arts-economics/2024" },
        // { year: 2023, path: "/class-12-arts-economics/2023" },
        { year: 2022, path: "/class-12-arts-economics/2022" },
        // { year: 2021, path: "/class-12-arts-economics/2021" },
        // { year: 2020, path: "/class-12-arts-economics/2020" },
        { year: 2019, path: "/class-12-arts-economics/2019" },
        // { year: 2018, path: "/class-12-arts-economics/2018" },
        // { year: 2017, path: "/class-12-arts-economics/2017" },
        // { year: 2016, path: "/class-12-arts-economics/2016" },
        // { year: 2015, path: "/class-12-arts-economics/2015" },
        // { year: 2014, path: "/class-12-arts-economics/2014" },
        // { year: 2013, path: "/class-12-arts-economics/2013" },
        // { year: 2012, path: "/class-12-arts-economics/2012" },
        // { year: 2011, path: "/class-12-arts-economics/2011" },
        // { year: 2010, path: "/class-12-arts-economics/2010" },
      ];
      

  return <YearList title={"Class 12 Economics PYQs (2010 - 2025)"} description={"Click on a year below to access the previous year question papers with detailed solutions."} years={years} />;
};

export default Class12ecomartsfront;