import React from 'react';
import { useTestStore } from './store';

const TestQuestion = ({ question, index }) => {
  const { userAnswers, setUserAnswer } = useTestStore();
  const selectedAnswer = userAnswers[index];

  return (
    <div className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
      <div className="font-medium text-lg mb-3">
        {index + 1}. {question.question}
      </div>
      
      <div className="space-y-2">
        {question.options.map((option, oIndex) => (
          <div 
            key={oIndex}
            className={`p-3 border rounded-lg cursor-pointer transition-all ${
              selectedAnswer === oIndex 
                ? 'border-primary bg-surface-soft font-medium' 
                : 'border-border hover:border-primary hover:bg-bg'
            }`}
            onClick={() => setUserAnswer(index, oIndex)}
          >
            <input
              type="radio"
              name={`question-${index}`}
              id={`question-${index}-option-${oIndex}`}
              className="hidden"
              checked={selectedAnswer === oIndex}
              onChange={() => {}}
            />
            <label 
              htmlFor={`question-${index}-option-${oIndex}`}
              className="cursor-pointer flex items-center gap-3"
            >
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                selectedAnswer === oIndex 
                  ? 'border-primary bg-primary text-white' 
                  : 'border-border-strong'
              }`}>
                {selectedAnswer === oIndex && <i className="fas fa-check text-xs"></i>}
              </div>
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestQuestion;