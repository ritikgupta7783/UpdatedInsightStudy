import RouteSEO from "./components/RouteSEO.jsx"
import ErrorBoundary from "./components/ErrorBoundary.jsx"
import { Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./container/Navbar.jsx"
import Homepage from "./Pages/Homepage.jsx"
import { Toaster } from "react-hot-toast"
import { useAuthStore } from "./store/useAuthstore.js"
import { lazy, Suspense, useEffect } from "react"
import { Loader } from "lucide-react"
import Footer from "./container/Fotter.jsx"
import DoubtSolverChatbot from "./chatbot/Doubtsolverbot.jsx"
const TestEvaluator = lazy(() => import("./Testgenerator/Landpage.jsx"))
const JeetestModel = lazy(() => import("./jeetestmodel/JeeTestmodel.jsx"))
const NeettestModel = lazy(() => import("./neettestmodel/NeetTestmodel.jsx"))
import NotFound from "./Pages/NotFound.jsx";
const Blog = lazy(() => import("./Pages/Blog.jsx"));


const Loginpage = lazy(() => import("./Pages/Login.jsx"))
const Signuppage = lazy(() => import("./Pages/Signup.jsx"))
const Jee = lazy(() => import("./Pages/Jee.jsx"))
const Neet = lazy(() => import("./Pages/Neet.jsx"))
const OtpVerification = lazy(() => import("./Pages/Otppage.jsx"))
const Userdashboard = lazy(() => import("./Pages/Userdashboard.jsx"))
const Pyqfrontpage = lazy(() => import("./Pages/Pyqfrontpage.jsx"))
const Class10AdvancedMathspyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class10advpyqfront.jsx"))
const Class9mathpyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class9mathematicspyqfront.jsx"))
const Class9AdvancedMathspyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class9advpyqfront.jsx"))
const Class9scincepyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class9scincepyqfront.jsx"))
const Class9socialpyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/clas9socialpyqfront.jsx"))
const ContactUs = lazy(() => import("./Pages/Contact.jsx"))
const AssameseClassSelection = lazy(() => import("./Pages/Assambordinassamese.jsx"))
const EngClassSelection = lazy(() => import("./Pages/Assamboardineng.jsx"))
const Class11ScienceSubjects = lazy(() => import("./Pages/Assambordpage/Assamclass11science.jsx"))
const Class11ArtsAHSEC = lazy(() => import("./Pages/Assambordpage/Assamclass11arts.jsx"))
const Class11commerce = lazy(() => import("./Pages/Assambordpage/Commerce11.jsx"))
const ChemistryChapters11 = lazy(() => import("./Pages/class11/Cheam.jsx"))
const PhysicsChapters11 = lazy(() => import("./Pages/class11/Physics.jsx"))
const BiologyChapters11 = lazy(() => import("./Pages/class11/Bio.jsx"))
const MathsChapters11 = lazy(() => import("./Pages/class11/Math.jsx"))
const English11Chapters = lazy(() => import("./Pages/class11/English.jsx"))
const Class9subject = lazy(() => import("./Pages/Assambordpage/Assamclass9eng.jsx"))
const Class10subject = lazy(() => import("./Pages/Assambordpage/Assamclass10eng.jsx"))
const ScienceChapters9 = lazy(() => import("./Pages/class9/Science.jsx"))
const MathsChapters9 = lazy(() => import("./Pages/class9/Math.jsx"))
const MathsChapters10 = lazy(() => import("./Pages/class10/Math.jsx"))
const ScienceChapters10 = lazy(() => import("./Pages/class10/Science.jsx"))
const AdvancedMaths9 = lazy(() => import("./Pages/class9/Advmath.jsx"))
const SEBAClassSoln9Page = lazy(() => import("./Pages/class9/Sebasolution/Sebanotesfront9.jsx"))
const SEBAClassSoln10Page = lazy(() => import("./Pages/class10/Sebasolution/Seba10notes.jsx"))
const AdventOfTheEuropeansIntoIndia = lazy(() => import("./Pages/class9/Sebasolution/history/Ch1.jsx"))
const GrowthOfIndianNationalism = lazy(() => import("./Pages/class9/Sebasolution/history/Ch2.jsx"))
const MoamoriyaRebellion = lazy(() => import("./Pages/class9/Sebasolution/history/Ch3.jsx"))
const PartitionOfBengal = lazy(() => import("./Pages/class10/Sebasolution/history/Ch1.jsx"))
const AntiBritishRevoltsInAssam = lazy(() => import("./Pages/class10/Sebasolution/history/Ch3.jsx"))
const FreedomMovementAssam = lazy(() => import("./Pages/class10/Sebasolution/history/Ch4.jsx"))
const CulturalHeritage = lazy(() => import("./Pages/class10/Sebasolution/history/Ch5.jsx"))
const TypesOfGovernment = lazy(() => import("./Pages/class9/Sebasolution/Poltical/Ch2.jsx"))
const PoliticalPartiesInIndia = lazy(() => import("./Pages/class9/Sebasolution/Poltical/Ch1.jsx"))
const InternationalOrganizations = lazy(() => import("./Pages/class10/Sebasolution/politics/Ch2.jsx"))
const IndianDemocracy = lazy(() => import("./Pages/class10/Sebasolution/politics/Ch1.jsx"))
const MoneyAndBanking = lazy(() => import("./Pages/class10/Sebasolution/economic/Ch1.jsx"))
const EconomicDevelopment = lazy(() => import("./Pages/class10/Sebasolution/economic/Ch2.jsx"))
const EconomicGeography = lazy(() => import("./Pages/class10/Sebasolution/geography(sst)/Ch1.jsx"))
const EnvironmentAndEnvironmentalProblems = lazy(() => import("./Pages/class10/Sebasolution/geography(sst)/Ch2.jsx"))
const GeographyOfTheWorld = lazy(() => import("./Pages/class10/Sebasolution/geography(sst)/Ch3.jsx"))
const GeographyofAssam = lazy(() => import("./Pages/class10/Sebasolution/geography(sst)/Ch4.jsx"))
const Class12politicsfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12politicsfront.jsx"))
const ExamSolutions = lazy(() => import("./Pages/Class12/pyqsolution/2024/Politics.jsx"))
const ExamSolutions2412chem = lazy(() => import("./Pages/Class12/pyqsolution/2024/Chemistry.jsx"))
const Class12chempyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12chemfront.jsx"))
const Class12physpyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12physfront.jsx"))
const ExamSolutions2412phys = lazy(() => import("./Pages/Class12/pyqsolution/2024/Physics.jsx"))
const Class12biopyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12biopyqfront.jsx"))
const ExamSolutions2412bio = lazy(() => import("./Pages/Class12/pyqsolution/2024/Biology.jsx"))
const Class12engpyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12engpyqfront.jsx"))
const ExamSolutions2312eng = lazy(() => import("./Pages/Class12/pyqsolution/2023/English.jsx"))
const ExamSolutions2312socio = lazy(() => import("./Pages/Class12/pyqsolution/2023/Sociology.jsx"))
const Class12sociopyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12sociologypyqfront.jsx"))
const Class12mathpyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12mathpyqfront.jsx"))
const ExamSolutions2312math = lazy(() => import("./Pages/Class12/pyqsolution/2023/Math.jsx"))
const ExamSolutions2312bio = lazy(() => import("./Pages/Class12/pyqsolution/2023/Biology.jsx"))
const ExamSolutions2312phys = lazy(() => import("./Pages/Class12/pyqsolution/2023/Physics.jsx"))
const ExamSolutions2312chem = lazy(() => import("./Pages/Class12/pyqsolution/2023/Chemistry.jsx"))
const ExamSolutions2312politics = lazy(() => import("./Pages/Class12/pyqsolution/2023/Politics.jsx"))
const Class12bus_stdfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12business_stdfront.jsx"))
const ExamSolutions2412business = lazy(() => import("./Pages/Class12/pyqsolution/2024/Business_std.jsx"))
const ExamSolutions2412eng = lazy(() => import("./Pages/Class12/pyqsolution/2024/English.jsx"))
const ExamSolutions2412socio = lazy(() => import("./Pages/Class12/pyqsolution/2024/Sociology.jsx"))
const Class12finacepyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12financefront.jsx"))
const ExamSolutions2412finance = lazy(() => import("./Pages/Class12/pyqsolution/2024/Finance.jsx"))
const Class12acountpyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12acountpyqfront.jsx"))
const ExamSolutions2212acount = lazy(() => import("./Pages/Class12/pyqsolution/2022/Accountancy.jsx"))
const Chemicalreactions = lazy(() => import("./Pages/class10/Sebasolution/science/Ch1.jsx"))
const Class12philopyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12philosophyfont.jsx"))
const ExamSolutions2212philosophy = lazy(() => import("./Pages/Class12/pyqsolution/2022/Philosophy.jsx"))
const Class12ecompyqfrontcomm = lazy(() => import("./Pages/yearlypyqfrontpage/class12economicfront.jsx"))
const ExamSolutions2412ecomcomm = lazy(() => import("./Pages/Class12/pyqsolution/2024/Economics.jsx"))
const Class12ecomartsfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12ecomartsfront.jsx"))
const ExamSolutions2212ecomarts = lazy(() => import("./Pages/Class12/pyqsolution/2022/Economics.jsx"))
const Class12cspyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12csfront.jsx"))
const ExamSolutions2212cs = lazy(() => import("./Pages/Class12/pyqsolution/2022/Cs.jsx"))
const ExamSolutions2212finance = lazy(() => import("./Pages/Class12/pyqsolution/2022/Finance.jsx"))
const ExamSolutions2212chem = lazy(() => import("./Pages/Class12/pyqsolution/2022/Chemistry.jsx"))
const Class12hispyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12historyfront.jsx"))
const ExamSolutions212history = lazy(() => import("./Pages/Class12/pyqsolution/2022/History.jsx"))
const Class12geopyqfront = lazy(() => import("./Pages/yearlypyqfrontpage/class12geofront.jsx"))
const ExamSolutions2212geo = lazy(() => import("./Pages/Class12/pyqsolution/2022/Geography.jsx"))
const ExamSolutions2212socio = lazy(() => import("./Pages/Class12/pyqsolution/2022/Sociology.jsx"))
const ExamSolutions2212eng = lazy(() => import("./Pages/Class12/pyqsolution/2022/English.jsx"))
const AcidsBasesSalts = lazy(() => import("./Pages/class10/Sebasolution/science/Ch2.jsx"))
const MetalsAndNonMetals = lazy(() => import("./Pages/class10/Sebasolution/science/Ch3.jsx"))
const ControlandCoordination = lazy(() => import("./Pages/class10/Sebasolution/science/Ch7.jsx"))
const LifeProcesses = lazy(() => import("./Pages/class10/Sebasolution/science/Ch6.jsx"))
const HowDoOrganismsReproduce = lazy(() => import("./Pages/class10/Sebasolution/science/Ch8.jsx"))
const About = lazy(() => import("./Pages/About.jsx"))
const ComingSoonPage = lazy(() => import("./Pages/yearlypyqfrontpage/Comingsoon.jsx"))
const EnglishChapters10 = lazy(() => import("./Pages/class10/English.jsx"))
const EnglishChapters9 = lazy(() => import("./Pages/class9/English.jsx"))
const PrivacyPolicy = lazy(() => import("./Pages/Privacypolicy.jsx"))
const TermsAndConditions = lazy(() => import("./Pages/TermsCondition.jsx"))
const ExamSolutions2212phy = lazy(() => import("./Pages/Class12/pyqsolution/2022/Physics.jsx"))
const ExamSolutions2212math = lazy(() => import("./Pages/Class12/pyqsolution/2022/Mathematics.jsx"))
const ExamSolutions2012business = lazy(() => import("./Pages/Class12/pyqsolution/2020/Businessstud.jsx"))
const ExamSolutions2012Bio = lazy(() => import("./Pages/Class12/pyqsolution/2020/Biology.jsx"))
const ExamSolutions2012phy = lazy(() => import("./Pages/Class12/pyqsolution/2020/Physics.jsx"))
const ExamSolutions2012pol = lazy(() => import("./Pages/Class12/pyqsolution/2020/Political.jsx"))
const ExamSolutions2012chem = lazy(() => import("./Pages/Class12/pyqsolution/2020/Chemiistry.jsx"))
const ExamSolutions1912Eco = lazy(() => import("./Pages/Class12/pyqsolution/2019/Economic.jsx"))
const ExamSolutions1912Bio = lazy(() => import("./Pages/Class12/pyqsolution/2019/Bio.jsx"))
const ExamSolutions1912Eng = lazy(() => import("./Pages/Class12/pyqsolution/2019/Eng.jsx"))
const ExamSolutions1912Bank = lazy(() => import("./Pages/Class12/pyqsolution/2019/Banking.jsx"))
const ExamSolutions1912Busi = lazy(() => import("./Pages/Class12/pyqsolution/2019/Business.jsx"))
const ExamSolutions1912Phy = lazy(() => import("./Pages/Class12/pyqsolution/2019/Physics.jsx"))
const ExamSolutions1912Geo = lazy(() => import("./Pages/Class12/pyqsolution/2019/geography.jsx"))
const ExamSolutions1912Maths = lazy(() => import("./Pages/Class12/pyqsolution/2019/maths.jsx"))
const ExamSolutions1912Account = lazy(() => import("./Pages/Class12/pyqsolution/2019/Account.jsx"))
const ExamSolutions1912Chem = lazy(() => import("./Pages/Class12/pyqsolution/2019/chemistry.jsx"))
const SourcesOfEnergy = lazy(() => import("./Pages/class10/Sebasolution/science/Ch14.jsx"))
const LightReflectionRefraction = lazy(() => import("./Pages/class10/Sebasolution/science/Ch10.jsx"))
const LeetCodeHome = lazy(() => import("./Pages/LeetCodeHome.jsx"))
const TopInterview150 = lazy(() => import("./Pages/TopInterview150.jsx"))
const LeetCodeProblem = lazy(() => import("./Pages/LeetCodeProblem.jsx"))
const TopInterviewLesson = lazy(() => import("./Pages/TopInterviewLesson.jsx"))
const RemoveElementProblem = lazy(() => import("./Pages/RemoveElementProblem.jsx"))
const RemoveDuplicatesProblem = lazy(() => import("./Pages/RemoveDuplicatesProblem.jsx"))
const RemoveDuplicatesIIProblem = lazy(() => import("./Pages/RemoveDuplicatesIIProblem.jsx"))

function ScrollToTop({ children }) {
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location]);
  return children;
}

function App() {

  const { authUser, checkauth, isCheckingAuth } = useAuthStore();
  const { pathname } = useLocation();

  useEffect(() => {
    checkauth();
  }, [checkauth]);

  const pageLoader = (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3" role="status" aria-live="polite">
      <Loader className="size-10 animate-spin text-primary" aria-hidden="true" />
      <span className="text-sm text-muted">Loading…</span>
    </div>
  );

const inactivePaths = ["/notes/class9/burmese-invasion-of-assam", "/notes/class9/beginning-of-the-british-administration-in-assam", "/notes/class9/change-of-the-earth's-surface", "/notes/class9/atmosphere-structure,-air-pressure-and-wind-system","/notes/class9/geography-of-india","/notes/class9/geography-of-assam","/notes/class9/basic-concepts-of-economics","/notes/class9/basic-economic-problems","/notes/class9/matter-in-our-surroundings","/notes/class9/is-matter-around-us-pure", "/notes/class9/atoms-and-molecules", "/notes/class9/structure-of-the-atom", "/notes/class9/the-fundamental-unit-of-life", "/notes/class9/number-systems", "/notes/class9/polynomials", "/notes/class9/coordinate-geometry", "/notes/class9/linear-equations-in-two-variables", "/notes/class9/introduction-to-euclid's-geometry", "/notes/class9/the-fun-they-had", "/notes/class9/the-sound-of-music", "/notes/class9/the-little-girl", "/notes/class9/a-truly-beautiful-mind", "/notes/class9/the-snake-and-the-mirror","/notes/class10/rise-of-gandhi-and-the-freedom-movement-of-india", "/notes/class10/real-numbers", "/notes/class10/polynomials", "/notes/class10/pair-of-linear-equations-in-two-variables", "/notes/class10/quadratic-equations", "/class10/arithmetic-progressions", "/notes/class10/a-letter-to-god", "/notes/class10/nelson-mandela-long-walk-to-freedom", "/notes/class10/two-stories-about-flying", "/notes/class10/from-the-diary-of-anne-frank", "/notes/class10/the-hundred-dresses–i","/assamboard/english/class8", "/class11/arts/history", "/class11/arts/political-science", "/class11/arts/geography", "/class11/arts/economics", "/class11/arts/anthropology", "/class11/arts/english", "/class11/arts/alternative-english", "/class11/arts/assamese", ];


  return (
    <div className="relative min-h-screen">
      <a href="#main-content" className="sr-only z-[100] rounded-md bg-surface px-4 py-3 text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>
      <RouteSEO />
      <ScrollToTop>
        <main id="main-content" tabIndex="-1">
        <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={pageLoader}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/category/:category" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />
          <Route path="/leetcode" element={<LeetCodeHome />} />
          <Route path="/leetcode/top-interview-150" element={<TopInterview150 />} />
          <Route path="/leetcode/top-interview-150/remove-element" element={<RemoveElementProblem />} />
          <Route path="/leetcode/top-interview-150/remove-duplicates-from-sorted-array" element={<RemoveDuplicatesProblem />} />
          <Route path="/leetcode/top-interview-150/remove-duplicates-from-sorted-array-ii" element={<RemoveDuplicatesIIProblem />} />
          <Route path="/leetcode/top-interview-150/group-anagrams" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/valid-anagram" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/word-pattern" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/isomorphic-strings" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/ransom-note" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/game-of-life" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/set-matrix-zeroes" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/rotate-image" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/spiral-matrix" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/minimum-window-substring" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/substring-with-concatenation-of-all-words" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/minimum-size-subarray-sum" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/two-sum-ii-input-array-is-sorted" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/is-subsequence" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/valid-palindrome" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/text-justification" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/majority-element" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/rotate-array" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/best-time-to-buy-and-sell-stock" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/best-time-to-buy-and-sell-stock-ii" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/jump-game" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/jump-game-ii" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/h-index" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/insert-delete-getrandom-o1" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/product-of-array-except-self" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/gas-station" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/candy" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/trapping-rain-water" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/roman-to-integer" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/integer-to-roman" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/length-of-last-word" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/longest-common-prefix" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/reverse-words-in-a-string" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/zigzag-conversion" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/find-the-index-of-the-first-occurrence-in-a-string" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/container-with-most-water" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/3sum" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/longest-substring-without-repeating-characters" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/valid-sudoku" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/longest-consecutive-sequence" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/happy-number" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/contains-duplicate-ii" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/summary-ranges" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/merge-intervals" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/insert-interval" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/minimum-number-of-arrows-to-burst-balloons" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/valid-parentheses" element={<TopInterviewLesson />} />
          <Route path="/leetcode/top-interview-150/:slug" element={<LeetCodeProblem />} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<ContactUs />} />
          {/* todo */}
          <Route path="/userdashboard" element={authUser ? <Userdashboard /> : isCheckingAuth ? pageLoader : <Homepage />} />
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
          <Route path="notes/class10/cultural-heritage-of-india-and-north-east-region" element={<CulturalHeritage />} />
          <Route path="/notes/class10/indian-freedom-movement-and-national-awakening-in-assam" element={<FreedomMovementAssam />} />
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
        </Suspense>
        </ErrorBoundary>
        </main>
      </ScrollToTop>
      <Footer />
      <Toaster position="top-right" toastOptions={{ duration: 3500, style: { background: "var(--color-surface)", color: "var(--color-text)", border: "1px solid var(--color-border)", boxShadow: "var(--shadow-overlay)" }, success: { iconTheme: { primary: "var(--color-success)", secondary: "var(--color-surface)" } }, error: { iconTheme: { primary: "var(--color-danger)", secondary: "var(--color-surface)" } } }} />
      <DoubtSolverChatbot />
    </div>
  )
}

export default App