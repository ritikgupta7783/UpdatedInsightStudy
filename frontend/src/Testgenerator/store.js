import { create } from 'zustand';

// Configuration store
export const useConfigStore = create((set) => ({
  class: 'class9',
  subject: '',
  chapter: '',
  testType: 'full', // 'full' or 'chapter'
  questionCount: 5,
  timeLimit: 30, // in minutes
  
  setConfig: (newConfig) => set((state) => ({ ...state, ...newConfig })),
  resetConfig: () => set({
    class: 'class9',
    subject: '',
    chapter: '',
    testType: 'full',
    questionCount: 5,
    timeLimit: 30
  })
}));

// Test state store
export const useTestStore = create((set) => ({
  testStarted: false,
  testCompleted: false,
  selectedQuestions: [],
  userAnswers: {},
  timeLeft: 0,
  
  startTest: (questions) => set({
    testStarted: true,
    testCompleted: false,
    selectedQuestions: questions,
    userAnswers: {},
    timeLeft: useConfigStore.getState().timeLimit * 60
  }),
  
  setUserAnswer: (questionIndex, optionIndex) => set((state) => ({
    userAnswers: { ...state.userAnswers, [questionIndex]: optionIndex }
  })),
  
  completeTest: (results) => set({
    testCompleted: true,
    ...results
  }),
  
  resetTest: () => set({
    testStarted: false,
    testCompleted: false,
    selectedQuestions: [],
    userAnswers: {},
    timeLeft: 0
  }),
  
  decrementTime: () => set((state) => ({
    timeLeft: state.timeLeft > 0 ? state.timeLeft - 1 : 0
  }))
}));

// Results store
export const useResultsStore = create((set) => ({
  correctCount: 0,
  totalQuestions: 0,
  detailedResults: [],
  timeTaken: 0,
  
  setResults: (results) => set(results),
  resetResults: () => set({
    correctCount: 0,
    totalQuestions: 0,
    detailedResults: [],
    timeTaken: 0
  })
}));