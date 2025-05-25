import React, { use, useEffect } from 'react';
import { useConfigStore } from './store';

const TestConfig = ({ questionsData, onStartTest }) => {
  const { 
    class: selectedClass, 
    subject, 
    chapter, 
    testType, 
    questionCount, 
    timeLimit, 
    setConfig 
  } = useConfigStore();
  
  // Extract available classes, subjects, and chapters
  const classes = Object.keys(questionsData);
  const subjects = selectedClass ? Object.keys(questionsData[selectedClass]) : [];
  const chapters = selectedClass && subject ? 
    Object.keys(questionsData[selectedClass][subject]) : [];

  // Calculate available questions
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

  

  let availableQuestions = getAvailableQuestions().length;
  useEffect(() => {
    getAvailableQuestions();
    availableQuestions= getAvailableQuestions().length;
  },[selectedClass, subject, chapter, testType, questionCount]);

 
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 text-center">
      <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center gap-2">
        <i className="fas fa-cog"></i> Test Configuration
      </h2>
      
      <div className="space-y-4 max-w-md mx-auto">
        {/* Class Selection */}
        <div className="text-left">
          <label htmlFor="class" className="block font-medium text-gray-700 mb-1 flex items-center gap-2">
            <i className="fas fa-users-class"></i> Class:
          </label>
          <select
            id="class"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={selectedClass}
            onChange={(e) => setConfig({ class: e.target.value, subject: '', chapter: '' })}
          >
            {classes.map(cls => (
              <option key={cls} value={cls}>{cls.replace('class', 'Class ')}</option>
            ))}
          </select>
        </div>
        
        {/* Subject Selection */}
        <div className="text-left">
          <label htmlFor="subject" className="block font-medium text-gray-700 mb-1 flex items-center gap-2">
            <i className="fas fa-book"></i> Subject:
          </label>
          <select
            id="subject"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={subject}
            onChange={(e) => setConfig({ subject: e.target.value, chapter: '' })}
            disabled={!selectedClass}
          >
            <option value="">Select Subject</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject.replace('subject', 'Subject ')}</option>
            ))}
          </select>
        </div>
        
        {/* Test Type Selection */}
        <div className="text-left">
          <label className="block font-medium text-gray-700 mb-1 flex items-center gap-2">
            <i className="fas fa-tasks"></i> Test Type:
          </label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                className="form-radio h-4 w-4 text-indigo-600"
                checked={testType === 'full'}
                onChange={() => setConfig({ testType: 'full', chapter: '' })}
                disabled={!subject}
              />
              <span className="ml-2">Full Subject Test</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                className="form-radio h-4 w-4 text-indigo-600"
                checked={testType === 'chapter'}
                onChange={() => setConfig({ testType: 'chapter' })}
                disabled={!subject}
              />
              <span className="ml-2">Chapter-wise Test</span>
            </label>
          </div>
        </div>
        
        {/* Chapter Selection (only for chapter-wise test) */}
        {testType === 'chapter' && (
          <div className="text-left">
            <label htmlFor="chapter" className="block font-medium text-gray-700 mb-1 flex items-center gap-2">
              <i className="fas fa-layer-group"></i> Chapter:
            </label>
            <select
              id="chapter"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={chapter}
              onChange={(e) => setConfig({ chapter: e.target.value })}
              disabled={!subject}
            >
              <option value="">Select Chapter</option>
              {chapters.map(chapter => (
                <option key={chapter} value={chapter}>{chapter.replace('chapter', 'Chapter ')}</option>
              ))}
            </select>
          </div>
        )}
        
        {/* Question Count */}
        <div className="text-left">
          <label htmlFor="question-count" className="block font-medium text-gray-700 mb-1 flex items-center gap-2">
            <i className="fas fa-question-circle"></i> Number of Questions:
          </label>
          <select
            id="question-count"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={questionCount}
            onChange={(e) => setConfig({ questionCount: parseInt(e.target.value) })}
            disabled={!availableQuestions}
          >
            {[5, 10, 15, 20].map(num => (
              <option 
                key={num} 
                value={num}
                disabled={num > availableQuestions}
              >
                {num} Questions
                {num > availableQuestions && ' (not available)'}
              </option>
            ))}
          </select>
          <p className="text-sm text-gray-500 mt-1">
            Available: {availableQuestions} questions
          </p>
        </div>
        
        {/* Time Limit */}
        <div className="text-left">
          <label htmlFor="time-limit" className="block font-medium text-gray-700 mb-1 flex items-center gap-2">
            <i className="fas fa-clock"></i> Time Limit:
          </label>
          <select
            id="time-limit"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={timeLimit}
            onChange={(e) => setConfig({ timeLimit: parseInt(e.target.value) })}
          >
            <option value="5">5 Minutes</option>
            <option value="10">10 Minutes</option>
            <option value="30">30 Minutes</option>
            <option value="60">1 Hour</option>
            <option value="0">No Time Limit</option>
          </select>
        </div>
        
        {/* Start Button */}
        <button
          onClick={onStartTest}
          disabled={!availableQuestions}
          className={`mt-6 py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg flex items-center justify-center gap-2 mx-auto ${
            !availableQuestions
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white font-medium'
          }`}
        >
          <i className="fas fa-play"></i> Start Test
        </button>
      </div>
    </div>
  );
};

export default TestConfig;