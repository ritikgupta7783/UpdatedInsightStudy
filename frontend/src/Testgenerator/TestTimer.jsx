import React, { useEffect, useState } from 'react';
import { useConfigStore, useTestStore } from './store';

const TestTimer = () => {
  const { timeLimit } = useConfigStore();
  const { timeLeft, decrementTime } = useTestStore();
  const [timerColor, setTimerColor] = useState('bg-surface-soft text-text');

  useEffect(() => {
    if (timeLimit === 0) {
      setTimerColor('bg-surface-soft text-text');
      return;
    }
    
    const percentageLeft = (timeLeft / (timeLimit * 60)) * 100;
    
    if (percentageLeft < 20) {
      setTimerColor('bg-danger-soft text-danger animate-pulse');
    } else if (percentageLeft < 50) {
      setTimerColor('bg-warning-soft text-warning');
    } else {
      setTimerColor('bg-surface-soft text-text');
    }
  }, [timeLeft, timeLimit]);

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0 || timeLimit === 0) return;
    
    const timer = setInterval(() => {
      decrementTime();
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft, timeLimit, decrementTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 ${timerColor}`}>
      <i className="fas fa-stopwatch"></i>
      <span>{timeLimit > 0 ? formatTime(timeLeft) : 'No Time Limit'}</span>
    </div>
  );
};

export default TestTimer;