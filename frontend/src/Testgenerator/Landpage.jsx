import React, { useEffect } from 'react';
import questionsData from './questionBank.json';
import { useConfigStore, useTestStore, useResultsStore } from './store';
import TestConfig from './TestConfig';
import TestTimer from './TestTimer';
import TestQuestion from './TestQuestion';
import TestResults from './TestResults';

const TestEvaluator = () => {
  const {
    class: selectedClass,
    subject,
    chapter,
    testType,
    questionCount,
    timeLimit,
    resetConfig
  } = useConfigStore();
  
  const {
    testStarted,
    testCompleted,
    selectedQuestions,
    userAnswers,
    startTest,
    setUserAnswer,
    completeTest,
    resetTest
  } = useTestStore();
  
  const { setResults, resetResults } = useResultsStore();

  // Start the test handler
  const handleStartTest = () => {
    const getAvailableQuestions = () => {
      if (!selectedClass || !subject) return [];
      
      const subjectQuestions = questionsData[selectedClass][subject];
      
      if (testType === 'full') {
        return Object.values(subjectQuestions).flatMap(chapter => 
          Object.values(chapter)
        );
      } else if (testType === 'chapter' && chapter) {
        return Object.values(subjectQuestions[chapter] || {});
      }
      
      return [];
    };

    const allQuestions = getAvailableQuestions();
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(questionCount, allQuestions.length));
    
    startTest(selected);
  };

  // Evaluate the test
  const evaluateTest = () => {
    let correctCount = 0;
    const detailedResults = selectedQuestions.map((q, index) => {
      const userAnswer = userAnswers[index] !== undefined ? parseInt(userAnswers[index]) : null;
      const isCorrect = userAnswer === q.answer;
      
      if (isCorrect) correctCount++;
      
      return {
        question: q.question,
        options: q.options,
        userAnswer,
        correctAnswer: q.answer,
        isCorrect
      };
    });
    
    setResults({
      correctCount,
      totalQuestions: selectedQuestions.length,
      detailedResults,
      timeTaken: (timeLimit * 60) - useTestStore.getState().timeLeft
    });
    
    completeTest();
  };

  // Reset everything
  const handleRetakeTest = () => {
    resetTest();
    resetResults();
    resetConfig();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-indigo-700 flex items-center justify-center gap-2">
          <i className="fas fa-graduation-cap"></i>
          Test Evaluator
        </h1>
        <p className="text-gray-600 mt-2">Test your knowledge and get instant feedback</p>
      </header>

      {!testStarted ? (
        <TestConfig 
          questionsData={questionsData} 
          onStartTest={handleStartTest} 
        />
      ) : testCompleted ? (
        <TestResults onRetakeTest={handleRetakeTest} />
      ) : (
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <i className="fas fa-pencil-alt"></i> 
              {selectedClass.replace('class', 'Class ')} - 
              {subject.replace('subject', 'Subject ')}
              {testType === 'chapter' && ` - ${chapter.replace('chapter', 'Chapter ')}`}
            </h2>
            <TestTimer />
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
            <div 
              className="bg-indigo-600 h-2.5 rounded-full" 
              style={{ 
                width: `${(Object.keys(userAnswers).length / selectedQuestions.length) * 100}%` 
              }}
            ></div>
          </div>
          
          <form onSubmit={(e) => { e.preventDefault(); evaluateTest(); }}>
            <div className="space-y-6">
              {selectedQuestions.map((question, index) => (
                <TestQuestion
                  key={index}
                  question={question}
                  index={index}
                />
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg flex items-center justify-center gap-2 mx-auto"
              >
                <i className="fas fa-paper-plane"></i> Submit Test
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TestEvaluator;