import { useState, useEffect, useCallback } from 'react';
import { useNavigationBlocker } from './hooks/useNavigationBlocker.js';
import SubjectTabs from './components/SubjectTabs.jsx';
import QuestionPanel from './components/QuestionPanel.jsx';
import StatusPanel from './components/StatusPanel.jsx';
import ResultsModal from './components/ResultsModal.jsx';
import WarningModal from './components/WarningModal.jsx';
import { physicsQuestions } from './data/physicsquestion.js';
import { chemistryQuestions } from './data/chemistryquestion.js';
import { biologyQuestions } from './data/biologyques.js';

function NeettestModel() {
  // Exam state
  const [examInProgress, setExamInProgress] = useState(true);
  const [currentSubject, setCurrentSubject] = useState('PHYSICS');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3 * 60 * 60); // 3 hours in seconds
  const [numericalAttempted, setNumericalAttempted] = useState(0);
  const [examInitialized, setExamInitialized] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [results, setResults] = useState(null);

  // Navigation blocker
  useNavigationBlocker(examInProgress);

  // Questions and responses
  const [questions, setQuestions] = useState({
    PHYSICS: { mcq: [], numerical: [] },
    CHEMISTRY: { mcq: [], numerical: [] },
    BIOLOGY: { mcq: [], numerical: [] }
  });

  const [questionOrder, setQuestionOrder] = useState({
    PHYSICS: [],
    CHEMISTRY: [],
    BIOLOGY: []
  });

  const [userResponses, setUserResponses] = useState({
    PHYSICS: [],
    CHEMISTRY: [],
    BIOLOGY: []
  });

  // Shuffle array function
  const shuffleArray = useCallback((array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }, []);

  // Initialize exam
  const initializeExam = useCallback(() => {
    if (examInitialized) return;

    // Load all questions
    const physicsMCQ = physicsQuestions.filter(q => q.type === 'mcq');
    const physicsNumerical = physicsQuestions.filter(q => q.type === 'numerical');
    const chemistryMCQ = chemistryQuestions.filter(q => q.type === 'mcq');
    const chemistryNumerical = chemistryQuestions.filter(q => q.type === 'numerical');
    const bioMCQ = biologyQuestions.filter(q => q.type === 'mcq');
    const bioNumerical = biologyQuestions.filter(q => q.type === 'numerical');

    setQuestions({
      PHYSICS: {
        mcq: shuffleArray(physicsMCQ),
        numerical: shuffleArray(physicsNumerical)
      },
      CHEMISTRY: {
        mcq: shuffleArray(chemistryMCQ),
        numerical: shuffleArray(chemistryNumerical)
      },
      BIOLOGY: {
        mcq: shuffleArray(bioMCQ),
        numerical: shuffleArray(bioNumerical)
      }
    });

    setExamInitialized(true);
  }, [examInitialized, shuffleArray]);

  // Create question order when questions are loaded
  useEffect(() => {
    if (!examInitialized) return;

    const newQuestionOrder = { ...questionOrder };
    const newUserResponses = { ...userResponses };

    Object.keys(questions).forEach(subject => {
      // Get first 45 MCQs and first 5 numerical questions
      const mcqs = questions[subject].mcq.slice(0, 30);
      const numericals = questions[subject].numerical.slice(0, 5);

      // Combine (don't shuffle to maintain 20 MCQs + 10 numericals order)
      newQuestionOrder[subject] = [...mcqs, ...numericals];

      // Initialize user responses
      newUserResponses[subject] = newQuestionOrder[subject].map((question, index) => ({
        id: question.id,
        selectedOption: null,
        marked: false,
        visited: false,
        isNumerical: question.type === 'numerical',
        answered: false,
        status: 'not-visited'
      }));
    });

    setQuestionOrder(newQuestionOrder);
    setUserResponses(newUserResponses);
  }, [questions, examInitialized]);

  // Start timer when exam is initialized
  useEffect(() => {
    if (!examInitialized) return;

    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          clearInterval(timerInterval);
          calculateResults();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [examInitialized]);

  // Update numerical attempt count
  useEffect(() => {
    let count = 0;
    // Object.keys(userResponses[currentSubject]).forEach(ques => {
    //   count += userResponses[currentSubject].filter(
    //     r => r.isNumerical && r.answered
    //   ).length;
    // });
    count += userResponses[currentSubject].filter(
      r => r.isNumerical && r.answered
    ).length;
    setNumericalAttempted(count);
    console.log(numericalAttempted);
  }, [userResponses, currentSubject, setCurrentSubject]);

  // Format timer display
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Update question status
  const updateQuestionStatus = (index) => {
    setUserResponses(prev => {
      const newResponses = { ...prev };
      const response = newResponses[currentSubject][index];

      if (!response) return prev;

      if (response.marked) {
        response.status = 'marked';
      } else if (response.answered) {
        response.status = 'answered';
      } else if (response.visited) {
        response.status = 'not-answered';
      } else {
        response.status = 'not-visited';
      }

      return newResponses;
    });
  };

  // Load question
  const loadQuestion = (index) => {
    if (index < 0 || index >= questionOrder[currentSubject].length) return;

    // Update current question's status before leaving
    if (userResponses[currentSubject][currentQuestionIndex]) {
      updateQuestionStatus(currentQuestionIndex);
    }

    setCurrentQuestionIndex(index);

    // Mark question as visited if not already
    setUserResponses(prev => {
      const newResponses = { ...prev };
      const response = newResponses[currentSubject][index];

      if (response && !response.visited) {
        response.visited = true;
        response.status = 'not-answered';
      }

      return newResponses;
    });
  };

  // Select option for MCQ
  const selectOption = (optionIndex) => {
    setUserResponses(prev => {
      const newResponses = { ...prev };
      const response = newResponses[currentSubject][currentQuestionIndex];

      if (response) {
        response.selectedOption = optionIndex;
        response.marked = false;
        response.answered = true;
      }

      return newResponses;
    });

    updateQuestionStatus(currentQuestionIndex);
  };

  // Handle numerical input change
  const handleNumericalInput = (value) => {
    setUserResponses(prev => {
      const newResponses = { ...prev };
      const response = newResponses[currentSubject][currentQuestionIndex];

      if (response) {
        const wasAnswered = response.answered;
        response.selectedOption = value;
        response.answered = value !== '';

        // Check if we're exceeding numerical attempt limit
        if (response.isNumerical && !wasAnswered && response.answered && numericalAttempted >= 5) {
          setWarningMessage('You have reached the maximum limit of 5 numerical attempts.');
          setShowWarningModal(true);
          response.selectedOption = null;
          response.answered = false;
          return prev;
        }
      }

      return newResponses;
    });

    updateQuestionStatus(currentQuestionIndex);
  };

  // Navigation functions
  const goToNextQuestion = () => {
    if (currentQuestionIndex < questionOrder[currentSubject].length - 1) {
      loadQuestion(currentQuestionIndex + 1);
    }
  };

  const goToPrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      loadQuestion(currentQuestionIndex - 1);
    }
  };

  // Action buttons
  const handleSaveNext = () => {
    const response = userResponses[currentSubject][currentQuestionIndex];

    if (!response) return;

    // For numerical questions, check if we're not exceeding the limit
    if (response.isNumerical && !response.answered &&
      response.selectedOption !== null && numericalAttempted >= 5) {
      setWarningMessage('You have reached the maximum limit of 5 numerical attempts.');
      setShowWarningModal(true);
      return;
    }

    // Mark as answered if option selected
    if (response.selectedOption !== null) {
      setUserResponses(prev => {
        const newResponses = { ...prev };
        newResponses[currentSubject][currentQuestionIndex].answered = true;
        newResponses[currentSubject][currentQuestionIndex].marked = false;
        return newResponses;
      });
    }

    updateQuestionStatus(currentQuestionIndex);
    goToNextQuestion();
  };

  const handleMarkReview = () => {
    const response = userResponses[currentSubject][currentQuestionIndex];

    if (!response) return;

    // For numerical questions, check if we're not exceeding the limit
    if (response.isNumerical && !response.answered &&
      response.selectedOption !== null && numericalAttempted >= 5) {
      setWarningMessage('You have reached the maximum limit of 5 numerical attempts.');
      setShowWarningModal(true);
      return;
    }

    setUserResponses(prev => {
      const newResponses = { ...prev };
      newResponses[currentSubject][currentQuestionIndex].marked = true;

      // Mark as answered if option selected
      if (newResponses[currentSubject][currentQuestionIndex].selectedOption !== null) {
        newResponses[currentSubject][currentQuestionIndex].answered = true;
      }

      return newResponses;
    });

    updateQuestionStatus(currentQuestionIndex);
    goToNextQuestion();
  };

  const handleClearResponse = () => {
    setUserResponses(prev => {
      const newResponses = { ...prev };
      const response = newResponses[currentSubject][currentQuestionIndex];

      if (response) {
        const wasAnswered = response.answered;
        response.selectedOption = null;
        response.marked = false;
        response.answered = false;

        // Update numerical count if it was a numerical question
        if (response.isNumerical && wasAnswered) {
          // The useEffect will handle updating the numericalAttempted count
        }
      }

      return newResponses;
    });

    updateQuestionStatus(currentQuestionIndex);
  };

  // Change subject
  const changeSubject = (subject) => {
    // Update current question's status before leaving
    if (userResponses[currentSubject][currentQuestionIndex]) {
      updateQuestionStatus(currentQuestionIndex);
    }

    setCurrentSubject(subject);
    setCurrentQuestionIndex(0);
  };

  // Calculate results
  const calculateResults = () => {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    let score = 0;
    let totalQuestions = 0;
    let numericalAttemptedResult = 0;

    const detailedResults = {};

    Object.keys(userResponses).forEach(subject => {
      detailedResults[subject] = [];

      userResponses[subject].forEach((response, index) => {
        if (!response) return;

        const question = questionOrder[subject][index];
        if (!question) return;

        totalQuestions++;
        const result = { questionNumber: index + 1, type: question.type };

        if (!response.answered) {
          unanswered++;
          result.status = 'Unanswered';
          result.userAnswer = '-';
          result.correctAnswer = question.type === 'mcq'
            ? String.fromCharCode(65 + question.correctAnswer)
            : question.correctAnswer;
        } else if (question.type === 'mcq') {
          if (response.selectedOption === question.correctAnswer) {
            correct++;
            score += 4;
            result.status = 'Correct';
          } else {
            incorrect++;
            score -= 1;
            result.status = 'Incorrect';
          }
          result.userAnswer = String.fromCharCode(65 + response.selectedOption);
          result.correctAnswer = String.fromCharCode(65 + question.correctAnswer);
        } else { // Numerical question
          numericalAttemptedResult++;
          if (response.selectedOption === question.correctAnswer.toString()) {
            correct++;
            score += 4;
            result.status = 'Correct';
          } else {
            incorrect++;
            score -= 1;
            result.status = 'Incorrect';
          }
          result.userAnswer = response.selectedOption;
          result.correctAnswer = question.correctAnswer;
        }

        detailedResults[subject].push(result);
      });
    });

    setResults({
      totalQuestions,
      correct,
      incorrect,
      unanswered,
      score,
      numericalAttempted: numericalAttemptedResult,
      detailedResults
    });

    setShowResultsModal(true);
  };

  // Submit exam
  const handleSubmit = () => {
    setExamInProgress(false);

    if (window.confirm('Are you sure you want to submit the exam?')) {
      calculateResults();
    }
  };

  // Initialize exam on mount
  useEffect(() => {
    initializeExam();
  }, [initializeExam]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col justify-center items-center logo mb-4 md:mb-0">
              <h1 className="text-3xl font-bold"> <span className="text-black">Insight</span>
                <span className="text-red-600">Study</span></h1>
              <p className="text-gray-500 italic">Excellence in Assessment</p>
            </div>
            <div className="exam-title text-center md:text-right">
              <h2 className="text-2xl font-bold text-pink-500">Neet Mock Test</h2>
              <div className="exam-info text-gray-500 text-sm">
                <p>Total Questions: 100 (35 Physics, 35 Chemistry, 30 Biology)</p>
                {/* <p>MCQs: 45 per subject | Numericals: 5 per subject (Max 5 attempts)</p> */}
              </div>
            </div>
          </div>
        </header>

        {/* Exam Panel */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <SubjectTabs
            currentSubject={currentSubject}
            onChangeSubject={changeSubject}
          />

          <div className="flex flex-col lg:flex-row gap-6 mt-6">
            {/* Left Panel */}
            <div className="flex-1">
              <QuestionPanel
                question={questionOrder[currentSubject]?.[currentQuestionIndex]}
                response={userResponses[currentSubject]?.[currentQuestionIndex]}
                onSelectOption={selectOption}
                onNumericalInput={handleNumericalInput}
                onSaveNext={handleSaveNext}
                onMarkReview={handleMarkReview}
                onClearResponse={handleClearResponse}
                onPrevQuestion={goToPrevQuestion}
                onNextQuestion={goToNextQuestion}
                onSubmit={handleSubmit}
                isFirstQuestion={currentQuestionIndex === 0}
                isLastQuestion={currentQuestionIndex === (questionOrder[currentSubject]?.length - 1 || 0)}
                questionorder={questionOrder[currentSubject]}
              />
            </div>

            {/* Right Panel */}
            <div className="lg:w-80">
              <StatusPanel
                timeLeft={formatTime(timeLeft)}
                numericalAttempted={numericalAttempted}
                userResponses={userResponses[currentSubject]}
                currentQuestionIndex={currentQuestionIndex}
                currentSubject={currentSubject}
                onQuestionSelect={loadQuestion}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ResultsModal
        isOpen={showResultsModal}
        onClose={() => setShowResultsModal(false)}
        results={results}
      />

      <WarningModal
        isOpen={showWarningModal}
        message={warningMessage}
        onProceed={() => setShowWarningModal(false)}
        onCancel={() => setShowWarningModal(false)}
      />
    </div>
  );
}

export default NeettestModel;