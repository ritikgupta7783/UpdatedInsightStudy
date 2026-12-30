import React from 'react';
import { useResultsStore, useConfigStore, useTestStore } from './store';

const TestResults = ({ onRetakeTest }) => {
  const { correctCount, totalQuestions, detailedResults, timeTaken } = useResultsStore();
  const { class: selectedClass, subject, chapter, testType } = useConfigStore();
  const { resetTest } = useTestStore();

  const getPerformanceMessage = (percentage) => {
    if (percentage >= 90) return "Excellent work! You've mastered this material.";
    if (percentage >= 75) return "Great job! You have a good understanding.";
    if (percentage >= 50) return "Good effort. Review the incorrect answers to improve.";
    return "Keep practicing! Review the material and try again.";
  };

  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRetake = () => {
    resetTest();
    onRetakeTest();
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <i className="fas fa-chart-bar"></i> Test Results
      </h2>
      
      <div className="bg-bg p-6 rounded-xl border-l-4 border-primary shadow-sm mb-8">
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-full bg-primary text-white flex justify-center items-center text-3xl font-bold shadow-md mb-4">
            {correctCount}/{totalQuestions}
          </div>
          
          <h3 className="text-xl font-semibold mb-1">
            Your Score: {percentage}%
          </h3>
          <p className="text-muted mb-4 text-center">
            {getPerformanceMessage(percentage)}
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 w-full max-w-2xl mb-4">
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-primary text-center">
              <div className="text-2xl font-bold">{totalQuestions}</div>
              <div className="text-sm text-muted">Total Questions</div>
            </div>
            
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-primary text-center">
              <div className="text-2xl font-bold">{Object.keys(detailedResults).length}</div>
              <div className="text-sm text-muted">Answered</div>
            </div>
            
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-border-strong text-center">
              <div className="text-2xl font-bold">{totalQuestions - Object.keys(detailedResults).length}</div>
              <div className="text-sm text-muted">Unanswered</div>
            </div>
            
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-success text-center">
              <div className="text-2xl font-bold">{correctCount}</div>
              <div className="text-sm text-muted">Correct</div>
            </div>
            
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-danger text-center">
              <div className="text-2xl font-bold">{Object.keys(detailedResults).length - correctCount}</div>
              <div className="text-sm text-muted">Incorrect</div>
            </div>
          </div>
          
          {timeTaken > 0 && (
            <div className="bg-surface-soft px-4 py-2 rounded-lg inline-flex items-center gap-2 text-sm">
              <i className="fas fa-clock text-muted"></i>
              <span>Time Taken: {formatTime(timeTaken)}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="space-y-4">
        {detailedResults.map((result, index) => (
          <div 
            key={index}
            className={`p-4 rounded-lg border-l-4 ${
              result.userAnswer === null 
                ? 'bg-bg border-border-strong' 
                : result.isCorrect 
                  ? 'bg-success-soft border-success' 
                  : 'bg-danger-soft border-danger'
            }`}
          >
            <div className={`font-medium flex items-center gap-2 mb-2 ${
              result.userAnswer === null 
                ? 'text-muted' 
                : result.isCorrect 
                  ? 'text-success' 
                  : 'text-danger'
            }`}>
              <i className={`fas ${
                result.userAnswer === null 
                  ? 'fa-question-circle' 
                  : result.isCorrect 
                    ? 'fa-check-circle' 
                    : 'fa-times-circle'
              }`}></i>
              {result.userAnswer === null ? 'Unanswered' : result.isCorrect ? 'Correct' : 'Incorrect'}
            </div>
            
            <div className="font-medium mb-2">
              Question {index + 1}: {result.question}
            </div>
            
            <div className={`p-2 rounded mb-2 flex items-center gap-2 ${
              result.userAnswer === null 
                ? 'bg-surface-soft border border-dashed border-border-strong' 
                : result.isCorrect 
                  ? 'bg-success-soft border border-dashed border-success' 
                  : 'bg-danger-soft border border-dashed border-danger'
            }`}>
              <i className={`fas ${
                result.userAnswer === null ? 'fa-user-slash' : 'fa-user'
              } text-muted`}></i>
              <span>
                {result.userAnswer !== null 
                  ? `Your answer: ${result.options[result.userAnswer]}`
                  : 'You did not answer this question'}
              </span>
            </div>
            
            {!result.isCorrect && result.userAnswer !== null && (
              <div className="p-2 rounded bg-surface-soft border border-dashed border-primary flex items-center gap-2">
                <i className="fas fa-lightbulb text-primary"></i>
                <span>Correct answer: {result.options[result.correctAnswer]}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <button
          onClick={handleRetake}
          className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg flex items-center justify-center gap-2 mx-auto"
        >
          <i className="fas fa-redo"></i> Take Another Test
        </button>
      </div>
    </div>
  );
};

export default TestResults;