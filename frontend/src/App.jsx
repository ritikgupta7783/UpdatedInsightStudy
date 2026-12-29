import { Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./container/Navbar.jsx"
import Homepage from "./Pages/Homepage.jsx"
import Loginpage from "./Pages/Login.jsx"
import Signuppage from "./Pages/Signup.jsx"
import { Toaster } from "react-hot-toast"
import Jee from "./Pages/Jee.jsx"
import Neet from "./Pages/Neet.jsx"
import OtpVerification from "./Pages/Otppage.jsx"
import { useAuthStore } from "./store/useAuthstore.js"
import { useEffect } from "react"
import { Loader, Loader2 } from "lucide-react"
import Userdashboard from "./Pages/Userdashboard.jsx"
import Footer from "./container/Fotter.jsx"
import Pyqfrontpage from "./Pages/Pyqfrontpage.jsx"
import Class10AdvancedMathspyqfront from "./Pages/yearlypyqfrontpage/class10advpyqfront.jsx"
import Class9mathpyqfront from "./Pages/yearlypyqfrontpage/class9mathematicspyqfront.jsx"
import Class9AdvancedMathspyqfront from "./Pages/yearlypyqfrontpage/class9advpyqfront.jsx"
import Class9scincepyqfront from "./Pages/yearlypyqfrontpage/class9scincepyqfront.jsx"
import Class9socialpyqfront from "./Pages/yearlypyqfrontpage/clas9socialpyqfront.jsx"
import ContactUs from "./Pages/Contact.jsx"
import AssameseClassSelection from "./Pages/Assambordinassamese.jsx"
import EngClassSelection from "./Pages/Assamboardineng.jsx"
import Class11ScienceSubjects from "./Pages/Assambordpage/Assamclass11science.jsx"
import Class11ArtsAHSEC from "./Pages/Assambordpage/Assamclass11arts.jsx"
import Class11commerce from "./Pages/Assambordpage/Commerce11.jsx"
import ChemistryChapters11 from "./Pages/class11/Cheam.jsx"
import PhysicsChapters11 from "./Pages/class11/Physics.jsx"
import BiologyChapters11 from "./Pages/class11/Bio.jsx"
import MathsChapters11 from "./Pages/class11/Math.jsx"
import English11Chapters from "./Pages/class11/English.jsx"
import Class9subject from "./Pages/Assambordpage/Assamclass9eng.jsx"
import Class10subject from "./Pages/Assambordpage/Assamclass10eng.jsx"
import ScienceChapters9 from "./Pages/class9/Science.jsx"
import MathsChapters9 from "./Pages/class9/Math.jsx"
import MathsChapters10 from "./Pages/class10/Math.jsx"
import ScienceChapters10 from "./Pages/class10/Science.jsx"
import AdvancedMaths9 from "./Pages/class9/Advmath.jsx"
import DoubtSolverChatbot from "./chatbot/Doubtsolverbot.jsx"
import SEBAClassSoln9Page from "./Pages/class9/Sebasolution/Sebanotesfront9.jsx"
import SEBAClassSoln10Page from "./Pages/class10/Sebasolution/Seba10notes.jsx"
import AdventOfTheEuropeansIntoIndia from "./Pages/class9/Sebasolution/history/Ch1.jsx"
import GrowthOfIndianNationalism from "./Pages/class9/Sebasolution/history/Ch2.jsx"
import MoamoriyaRebellion from "./Pages/class9/Sebasolution/history/Ch3.jsx"
import PartitionOfBengal from "./Pages/class10/Sebasolution/history/Ch1.jsx"
import AntiBritishRevoltsInAssam from "./Pages/class10/Sebasolution/history/Ch3.jsx"
import FreedomMovementAssam from "./Pages/class10/Sebasolution/history/Ch4.jsx"
import TypesOfGovernment from "./Pages/class9/Sebasolution/Poltical/Ch2.jsx"
import PoliticalPartiesInIndia from "./Pages/class9/Sebasolution/Poltical/Ch1.jsx"
import InternationalOrganizations from "./Pages/class10/Sebasolution/politics/Ch2.jsx"
import IndianDemocracy from "./Pages/class10/Sebasolution/politics/Ch1.jsx"
import MoneyAndBanking from "./Pages/class10/Sebasolution/economic/Ch1.jsx"
import EconomicDevelopment from "./Pages/class10/Sebasolution/economic/Ch2.jsx"
import EconomicGeography from "./Pages/class10/Sebasolution/geography(sst)/Ch1.jsx"
import EnvironmentAndEnvironmentalProblems from "./Pages/class10/Sebasolution/geography(sst)/Ch2.jsx"
import GeographyOfTheWorld from "./Pages/class10/Sebasolution/geography(sst)/Ch3.jsx"
import GeographyofAssam from "./Pages/class10/Sebasolution/geography(sst)/Ch4.jsx"
import Class12politicsfront from "./Pages/yearlypyqfrontpage/class12politicsfront.jsx"
import ExamSolutions from "./Pages/Class12/pyqsolution/2024/Politics.jsx"
import ExamSolutions2412chem from "./Pages/Class12/pyqsolution/2024/Chemistry.jsx"
import Class12chempyqfront from "./Pages/yearlypyqfrontpage/class12chemfront.jsx"
import Class12physpyqfront from "./Pages/yearlypyqfrontpage/class12physfront.jsx"
import ExamSolutions2412phys from "./Pages/Class12/pyqsolution/2024/Physics.jsx"
import Class12biopyqfront from "./Pages/yearlypyqfrontpage/class12biopyqfront.jsx"
import ExamSolutions2412bio from "./Pages/Class12/pyqsolution/2024/Biology.jsx"
import Class12engpyqfront from "./Pages/yearlypyqfrontpage/class12engpyqfront.jsx"
import ExamSolutions2312eng from "./Pages/Class12/pyqsolution/2023/English.jsx"
import ExamSolutions2312socio from "./Pages/Class12/pyqsolution/2023/Sociology.jsx"
import Class12sociopyqfront from "./Pages/yearlypyqfrontpage/class12sociologypyqfront.jsx"
import Class12mathpyqfront from "./Pages/yearlypyqfrontpage/class12mathpyqfront.jsx"
import ExamSolutions2312math from "./Pages/Class12/pyqsolution/2023/Math.jsx"
import ExamSolutions2312bio from "./Pages/Class12/pyqsolution/2023/Biology.jsx"
import ExamSolutions2312phys from "./Pages/Class12/pyqsolution/2023/Physics.jsx"
import ExamSolutions2312chem from "./Pages/Class12/pyqsolution/2023/Chemistry.jsx"
import ExamSolutions2312politics from "./Pages/Class12/pyqsolution/2023/Politics.jsx"
import Class12bus_stdfront from "./Pages/yearlypyqfrontpage/class12business_stdfront.jsx"
import ExamSolutions2412business from "./Pages/Class12/pyqsolution/2024/Business_std.jsx"
import ExamSolutions2412eng from "./Pages/Class12/pyqsolution/2024/English.jsx"
import ExamSolutions2412socio from "./Pages/Class12/pyqsolution/2024/Sociology.jsx"
import Class12finacepyqfront from "./Pages/yearlypyqfrontpage/class12financefront.jsx"
import ExamSolutions2412finance from "./Pages/Class12/pyqsolution/2024/Finance.jsx"
import Class12acountpyqfront from "./Pages/yearlypyqfrontpage/class12acountpyqfront.jsx"
import ExamSolutions2212acount from "./Pages/Class12/pyqsolution/2022/Accountancy.jsx"
import Chemicalreactions from "./Pages/class10/Sebasolution/science/Ch1.jsx"
import Class12philopyqfront from "./Pages/yearlypyqfrontpage/class12philosophyfont.jsx"
import ExamSolutions2212philosophy from "./Pages/Class12/pyqsolution/2022/Philosophy.jsx"
import Class12ecompyqfrontcomm from "./Pages/yearlypyqfrontpage/class12economicfront.jsx"
import ExamSolutions2412ecomcomm from "./Pages/Class12/pyqsolution/2024/Economics.jsx"
import Class12ecomartsfront from "./Pages/yearlypyqfrontpage/class12ecomartsfront.jsx"
import ExamSolutions2212ecomarts from "./Pages/Class12/pyqsolution/2022/Economics.jsx"
import Class12cspyqfront from "./Pages/yearlypyqfrontpage/class12csfront.jsx"
import ExamSolutions2212cs from "./Pages/Class12/pyqsolution/2022/Cs.jsx"
import ExamSolutions2212finance from "./Pages/Class12/pyqsolution/2022/Finance.jsx"
import ExamSolutions2212chem from "./Pages/Class12/pyqsolution/2022/Chemistry.jsx"
import Class12hispyqfront from "./Pages/yearlypyqfrontpage/class12historyfront.jsx"
import ExamSolutions212history from "./Pages/Class12/pyqsolution/2022/History.jsx"
import Class12geopyqfront from "./Pages/yearlypyqfrontpage/class12geofront.jsx"
import ExamSolutions2212geo from "./Pages/Class12/pyqsolution/2022/Geography.jsx"
import ExamSolutions2212socio from "./Pages/Class12/pyqsolution/2022/Sociology.jsx"
import ExamSolutions2212eng from "./Pages/Class12/pyqsolution/2022/English.jsx"
import TestEvaluator from "./Testgenerator/Landpage.jsx"
import AcidsBasesSalts from "./Pages/class10/Sebasolution/science/Ch2.jsx"
import MetalsAndNonMetals from "./Pages/class10/Sebasolution/science/Ch3.jsx"
import ControlandCoordination from "./Pages/class10/Sebasolution/science/Ch7.jsx"
import LifeProcesses from "./Pages/class10/Sebasolution/science/Ch6.jsx"
import HowDoOrganismsReproduce from "./Pages/class10/Sebasolution/science/Ch8.jsx"
import JeetestModel from "./jeetestmodel/JeeTestmodel.jsx"
import About from "./Pages/About.jsx"
import ComingSoonPage from "./Pages/yearlypyqfrontpage/Comingsoon.jsx"
import EnglishChapters10 from "./Pages/class10/English.jsx"
import EnglishChapters9 from "./Pages/class9/English.jsx"
import PrivacyPolicy from "./Pages/Privacypolicy.jsx"
import TermsAndConditions from "./Pages/TermsCondition.jsx"
import ExamSolutions2212phy from "./Pages/Class12/pyqsolution/2022/Physics.jsx"
import ExamSolutions2212math from "./Pages/Class12/pyqsolution/2022/Mathematics.jsx"
import ExamSolutions2012business from "./Pages/Class12/pyqsolution/2020/Businessstud.jsx"
import ExamSolutions2012Bio from "./Pages/Class12/pyqsolution/2020/Biology.jsx"
import ExamSolutions2012phy from "./Pages/Class12/pyqsolution/2020/Physics.jsx"
import ExamSolutions2012pol from "./Pages/Class12/pyqsolution/2020/Political.jsx"
import ExamSolutions2012chem from "./Pages/Class12/pyqsolution/2020/Chemiistry.jsx"
import ExamSolutions1912Eco from "./Pages/Class12/pyqsolution/2019/Economic.jsx"
import ExamSolutions1912Bio from "./Pages/Class12/pyqsolution/2019/Bio.jsx"
import ExamSolutions1912Eng from "./Pages/Class12/pyqsolution/2019/Eng.jsx"
import ExamSolutions1912Bank from "./Pages/Class12/pyqsolution/2019/Banking.jsx"
import ExamSolutions1912Busi from "./Pages/Class12/pyqsolution/2019/Business.jsx"
import ExamSolutions1912Phy from "./Pages/Class12/pyqsolution/2019/Physics.jsx"
import ExamSolutions1912Geo from "./Pages/Class12/pyqsolution/2019/geography.jsx"
import ExamSolutions1912Maths from "./Pages/Class12/pyqsolution/2019/maths.jsx"
import ExamSolutions1912Account from "./Pages/Class12/pyqsolution/2019/Account.jsx"
import ExamSolutions1912Chem from "./Pages/Class12/pyqsolution/2019/chemistry.jsx"
import SourcesOfEnergy from "./Pages/class10/Sebasolution/science/Ch14.jsx"
import LightReflectionRefraction from "./Pages/class10/Sebasolution/science/Ch10.jsx"
import NeettestModel from "./neettestmodel/NeetTestmodel.jsx"
import LeetCodeHome from "./Pages/LeetCodeHome.jsx";
import TopInterview150 from "./Pages/TopInterview150.jsx";
import LeetCodeProblem from "./Pages/LeetCodeProblem.jsx";
import RemoveElementProblem from "./Pages/RemoveElementProblem.jsx";
import RemoveDuplicatesProblem from "./Pages/RemoveDuplicatesProblem.jsx";
import RemoveDuplicatesIIProblem from "./Pages/RemoveDuplicatesIIProblem.jsx";
import NotFound from "./Pages/NotFound.jsx";


function ScrollToTop({ children }) {
  const location = useLocation();
  useEffect(() => window.scrollTo(0, 0), [location]);
  return children;
}

function App() {

  const { authUser, checkauth, isCheckingAuth, isSendotp } = useAuthStore();

  useEffect(() => {
    checkauth();
  }, [checkauth]);

  console.log(authUser);

  if (isCheckingAuth && !authUser) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-bg text-text" role="status" aria-live="polite">
        <Loader className="size-10 animate-spin text-primary" aria-hidden="true" />
        <span className="text-sm text-muted">Checking your session…</span>
      </div>
    )
  }

  if (isSendotp) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-bg text-text" role="status" aria-live="polite">
        <Loader2 className="size-10 animate-spin text-primary" aria-hidden="true" />
        <span className="text-sm text-muted">Sending verification code…</span>
      </div>
    )
  }
const inactivePaths = ["/notes/class9/burmese-invasion-of-assam", "/notes/class9/beginning-of-the-british-administration-in-assam", "/notes/class9/change-of-the-earth's-surface", "/notes/class9/atmosphere-structure,-air-pressure-and-wind-system","/notes/class9/geography-of-india","/notes/class9/geography-of-assam","/notes/class9/basic-concepts-of-economics","/notes/class9/basic-economic-problems","/notes/class9/matter-in-our-surroundings","/notes/class9/is-matter-around-us-pure", "/notes/class9/atoms-and-molecules", "/notes/class9/structure-of-the-atom", "/notes/class9/the-fundamental-unit-of-life", "/notes/class9/number-systems", "/notes/class9/polynomials", "/notes/class9/coordinate-geometry", "/notes/class9/linear-equations-in-two-variables", "/notes/class9/introduction-to-euclid's-geometry", "/notes/class9/the-fun-they-had", "/notes/class9/the-sound-of-music", "/notes/class9/the-little-girl", "/notes/class9/a-truly-beautiful-mind", "/notes/class9/the-snake-and-the-mirror","/notes/class10/rise-of-gandhi-and-the-freedom-movement-of-india", "/notes/class10/real-numbers", "/notes/class10/polynomials", "/notes/class10/pair-of-linear-equations-in-two-variables", "/notes/class10/quadratic-equations", "/class10/arithmetic-progressions", "/notes/class10/a-letter-to-god", "/notes/class10/nelson-mandela-long-walk-to-freedom", "/notes/class10/two-stories-about-flying", "/notes/class10/from-the-diary-of-anne-frank", "/notes/class10/the-hundred-dresses–i","/assamboard/english/class8", "/class11/arts/history", "/class11/arts/political-science", "/class11/arts/geography", "/class11/arts/economics", "/class11/arts/anthropology", "/class11/arts/english", "/class11/arts/alternative-english", "/class11/arts/assamese", ];


  return (
    <div className="relative min-h-screen">
      <a href="#main-content" className="sr-only z-[100] rounded-md bg-surface px-4 py-3 text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>
      <ScrollToTop>
        <main id="main-content" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/leetcode" element={<LeetCodeHome />} />
          <Route path="/leetcode/top-interview-150" element={<TopInterview150 />} />
          <Route path="/leetcode/top-interview-150/remove-element" element={<RemoveElementProblem />} />
          <Route path="/leetcode/top-interview-150/remove-duplicates-from-sorted-array" element={<RemoveDuplicatesProblem />} />
          <Route path="/leetcode/top-interview-150/remove-duplicates-from-sorted-array-ii" element={<RemoveDuplicatesIIProblem />} />
          <Route path="/leetcode/top-interview-150/:slug" element={<LeetCodeProblem />} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<ContactUs />} />
          {/* todo */}
          <Route path="/userdashboard" element={authUser ? <Userdashboard /> : <Homepage />} />
          <Route path="/signup" element={!authUser ? <Signuppage /> : <Homepage />} />
          <Route path="/login" element={!authUser ? <Loginpage /> : <Homepage />} />
          {/* todo */}
          {/* <Route path="/jee" element={<Jee />} />
          <Route path="/neet" element={<Neet />} /> */}
          <Route path="/assamboard/assamese" element={<ComingSoonPage/>} />
          <Route path="/assamboard/english" element={<EngClassSelection />} />
          {/* todo */}
          <Route path="/request-otp" element={!authUser ? <OtpVerification /> : <Homepage />} />
          <Route path="/pyq-solutions" element={<Pyqfrontpage />} />
          {/* <Route path="/pyq-solutions/class10advance" element={<Class10AdvancedMathspyqfront />} /> */}
          {/* <Route path="/pyq-solutions/class-9-mathematics" element={<Class9mathpyqfront />} /> */}
          {/* <Route path="/dropdown/class9advance" element={<Class9AdvancedMathspyqfront />} /> */}
          {/* <Route path="/pyq-solutions/class-9-science" element={<Class9scincepyqfront />} />
          <Route path="/pyq-solutions/class-9-social-science" element={<Class9socialpyqfront />} /> */}
          <Route path="/assamboard/english/class10" element={<Class10subject />} />
          <Route path="/assamboard/english/class9" element={<Class9subject />} />
          <Route path="/assamboard/english/class10/mathematics" element={<MathsChapters10 />} />
          <Route path="/assamboard/english/class9/mathematics" element={<MathsChapters9 />} />
          <Route path="/assamboard/english/class9/general-science" element={<ScienceChapters9 />} />
          <Route path="/assamboard/english/class10/general-science" element={<ScienceChapters10 />} />
          <Route path="/assamboard/english/class9/advanced-mathematics" element={<AdvancedMaths9 />} />
          <Route path="/assamboard/english/class11/science" element={<Class11ScienceSubjects />} />
          <Route path="/assamboard/english/class11/arts" element={<Class11ArtsAHSEC />} />
          <Route path="/assamboard/english/class11/commerce" element={<Class11commerce />} />
          <Route path="/assamboard/english/class11/science/chemistry" element={<ChemistryChapters11 />} />
          <Route path="/assamboard/english/class11/science/physics" element={<PhysicsChapters11 />} />
          <Route path="/assamboard/english/class11/science/biology" element={<BiologyChapters11 />} />
          <Route path="/assamboard/english/class11/science/mathematics" element={<MathsChapters11 />} />
          <Route path="/assamboard/english/class11/science/english" element={<English11Chapters />} />
          <Route path="/notes/class9" element={<SEBAClassSoln9Page />} />
          <Route path="/notes/class10" element={<SEBAClassSoln10Page />} />
          <Route path="/notes/class9/advent-of-the-europeans-into-india" element={<AdventOfTheEuropeansIntoIndia />} />
          <Route path="/notes/class9/growth-of-indian-nationalism" element={<GrowthOfIndianNationalism />} />
          <Route path="/notes/class9/the-moamoriya-rebellion" element={<MoamoriyaRebellion />} />
          <Route path="notes/class10/partition-of-bengal-and-swadeshi-movement" element={<PartitionOfBengal />} />
          {/* <Route path="notes/class10/rise-of-gandhi-and-the-freedom-movement-of-india" element={<GandhiFreedomMovement/>}/> */}
          <Route path="notes/class10/anti-british-rising-and-peasant-revolts-in-assam" element={<AntiBritishRevoltsInAssam />} />
          <Route path="notes/class10/cultural-heritage-of-india-and-north-east-region" element={<FreedomMovementAssam />} />
          <Route path="notes/class9/types-or-classification-of-government" element={<TypesOfGovernment />} />
          <Route path="notes/class9/political-parties-in-india" element={<PoliticalPartiesInIndia/>}/>
          <Route path="notes/class10/international-organization-the-united-nations-organization-and-others" element={<InternationalOrganizations />} />
          <Route path="notes/class10/indian-democracy" element={<IndianDemocracy/>}/>
          <Route path="notes/class10/money-and-banking" element={<MoneyAndBanking/>}/>
          <Route path="notes/class10/economic-development" element={<EconomicDevelopment/>}/>
          <Route path="notes/class10/economic-geography-subject-matter-and-resource" element={<EconomicGeography/>}/>
          <Route path="notes/class10/environment-and-environmental-problems" element={<EnvironmentAndEnvironmentalProblems/>}/>
          <Route path="notes/class10/geography-of-world" element={<GeographyOfTheWorld/>}/>
          <Route path="notes/class10/geography-of-assam" element={<GeographyofAssam/>}/>
          <Route path="/pyq-solutions/class-12-political-science" element={<Class12politicsfront />} />
          <Route path="/class-12-political-science/2024" element={<ExamSolutions />} />
          <Route path="/pyq-solutions/class-12-chemistry" element={<Class12chempyqfront/>} />
          <Route path="/class-12-chemistry/2024" element={<ExamSolutions2412chem />} />
          <Route path="/pyq-solutions/class-12-physics" element={<Class12physpyqfront/>}/>
          <Route path="/class-12-physics/2024" element={<ExamSolutions2412phys />} />
          <Route path="/pyq-solutions/class-12-biology" element={<Class12biopyqfront/>}/>
          <Route path="/class-12-biology/2024" element={<ExamSolutions2412bio/>}/>
          <Route path="/pyq-solutions/class-12-english" element={<Class12engpyqfront />} />
          <Route path="/class-12-english/2023" element={<ExamSolutions2312eng />} />
          <Route path="/pyq-solutions/class-12-sociology" element={<Class12sociopyqfront/>}/>
          <Route path="/class-12-sociology/2023" element={<ExamSolutions2312socio />} />
          <Route path="/pyq-solutions/class-12-mathematics" element={<Class12mathpyqfront/>}/>
          <Route path="/class-12-math/2023" element={<ExamSolutions2312math />} />
          <Route path="/class-12-biology/2023" element={<ExamSolutions2312bio />} />
          <Route path="/class-12-physics/2023" element={<ExamSolutions2312phys />} />
          <Route path="/class-12-chemistry/2023" element={<ExamSolutions2312chem/>}/>
          <Route path="/class-12-political-science/2023" element={<ExamSolutions2312politics/>}/>
          <Route path="/pyq-solutions/class-12-business-studies" element={<Class12bus_stdfront />} />
          <Route path="/class-12-business-studies/2024" element={<ExamSolutions2412business />} />
          <Route path="/class-12-english/2024" element={<ExamSolutions2412eng />} />
          <Route path="/pyq-solutions/class-12-economics-commerce" element={<Class12ecompyqfrontcomm />} />
          <Route path="/class-12-economics-commerece/2024" element={<ExamSolutions2412ecomcomm />} />
          <Route path="/class-12-sociology/2024" element={<ExamSolutions2412socio/>} />
          <Route path="/pyq-solutions/class-12-finance" element={<Class12finacepyqfront />} />
          <Route path="/class-12-finance/2024" element={<ExamSolutions2412finance />} />
          <Route path="/pyq-solutions/class-12-accountancy" element={<Class12acountpyqfront />} />
          <Route path="/class-12-accountancy/2022" element={<ExamSolutions2212acount/>} />
          <Route path="notes/class10/chemical-reactions-and-equations" element={<Chemicalreactions />} />
          <Route path="/pyq-solutions/class-12-philosophy" element={<Class12philopyqfront />} />
          <Route path="/class-12-philosophy/2022" element={<ExamSolutions2212philosophy />} />
          <Route path="/pyq-solutions/class-12-economics-arts" element={<Class12ecomartsfront />} />
          <Route path="/class-12-arts-economics/2022" element={<ExamSolutions2212ecomarts />} />
          <Route path="/pyq-solutions/class-12-computer-science" element={<Class12cspyqfront />} />
          <Route path="/class-12-computer-science/2022" element={<ExamSolutions2212cs />} />
          <Route path="/class-12-finance/2022" element={<ExamSolutions2212finance />} />
          <Route path="/class-12-chemistry/2022" element={<ExamSolutions2212chem />} />
          <Route path="/pyq-solutions/class-12-history" element={<Class12hispyqfront/>} />
          <Route path="/class-12-history/2022" element={<ExamSolutions212history />} />
          <Route path="/pyq-solutions/class-12-geography" element={<Class12geopyqfront />} />
          <Route path="/class-12-geography/2022" element={<ExamSolutions2212geo />} />
          <Route path="/class-12-sociology/2022" element={<ExamSolutions2212socio />} />
          <Route path="/class-12-english/2022" element={<ExamSolutions2212eng />} />
          <Route path="/test" element={<TestEvaluator/>} />
          <Route path="/notes/class10/acids,-bases-and-salts" element={<AcidsBasesSalts />} />
          <Route path="/notes/class10/metals-and-non-metals" element={<MetalsAndNonMetals />} />
          <Route path="/notes/class10/control-and-coordination" element={<ControlandCoordination />} />
          <Route path="/notes/class10/life-processes" element={<LifeProcesses />} />
          <Route path="/notes/class10/how-do-organisms-reproduce" element={<HowDoOrganismsReproduce />} />
          <Route path="/jeetest" element={<JeetestModel />} />
          <Route path="/neettest" element={<NeettestModel/>}/>
          <Route path="/comingsoon" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-8-mathematics" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-8-science" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-8-social-science" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-8-english" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-8-hindi" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-9-mathematics" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-9-english" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-9-hindi" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-9-science" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-9-social-science" element={<ComingSoonPage />} />
          <Route path="/dropdown/class9advance" element={<ComingSoonPage />} />


          <Route path="/pyq-solutions/class-10-mathematics" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-10-science" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-10-social-science" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-10-english" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class-10-hindi" element={<ComingSoonPage />} />
          <Route path="/pyq-solutions/class10advance" element={<ComingSoonPage />} />
          <Route path="/assamboard/english/class10/english" element={<EnglishChapters10/>}/>
          <Route path="/assamboard/english/class9/english" element={<EnglishChapters9/>}/>
          <Route path="/privacy" element={<PrivacyPolicy/>}/>
          <Route path="/termsandcondition" element={<TermsAndConditions/>}/>
          <Route path="/class-12-physics/2022" element={<ExamSolutions2212phy/>}/>
          <Route path="/class-12-math/2022" element={<ExamSolutions2212math/>}/>
          <Route path="/class-12-business-studies/2020" element={<ExamSolutions2012business/>}/>
          <Route path="/class-12-biology/2020" element={<ExamSolutions2012Bio/>}/>
          <Route path="/class-12-physics/2020" element={<ExamSolutions2012phy/>}/>
          <Route path="/class-12-political-science/2020" element={<ExamSolutions2012pol/>}/>
          <Route path="/class-12-chemistry/2020" element={<ExamSolutions2012chem/>}/>
          <Route path="/class-12-arts-economics/2019" element={<ExamSolutions1912Eco />}/>
          <Route path="/class-12-biology/2019" element={<ExamSolutions1912Bio/>}/>    
          <Route path="/class-12-english/2019" element={<ExamSolutions1912Eng/>}/>   
          <Route path="/class-12-finance/2019" element={<ExamSolutions1912Bank/>}/>
          <Route path="/class-12-business-studies/2019" element={<ExamSolutions1912Busi/>}/>
          <Route path="/class-12-physics/2019" element={<ExamSolutions1912Phy/>}/>
          <Route path="/class-12-geography/2019" element={<ExamSolutions1912Geo/>}/>
          <Route path="/class-12-math/2019" element={<ExamSolutions1912Maths/>}/>
          <Route path="/class-12-accountancy/2019" element={<ExamSolutions1912Account/>}/>
          <Route path="/class-12-chemistry/2019" element={<ExamSolutions1912Chem/>}/>
            <Route path="/notes/class10/sources-of-energy" element={<SourcesOfEnergy/>}/>
            <Route path="/notes/class10/light---reflection-and-refraction" element={<LightReflectionRefraction/>}/>
           
           {/* Inactive Routes */}
   {inactivePaths.map((path) => (<Route key={path} path={path} element={< ComingSoonPage/>} />))}
       
        <Route path="*" element={<NotFound />} />
        </Routes>
        </main>
      </ScrollToTop>
      <Footer />
      <Toaster position="top-right" toastOptions={{ duration: 3500, style: { background: "var(--color-surface)", color: "var(--color-text)", border: "1px solid var(--color-border)", boxShadow: "var(--shadow-overlay)" }, success: { iconTheme: { primary: "var(--color-success)", secondary: "var(--color-surface)" } }, error: { iconTheme: { primary: "var(--color-danger)", secondary: "var(--color-surface)" } } }} />
      <DoubtSolverChatbot />
    </div>
  )
}

export default App