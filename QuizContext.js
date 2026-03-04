import { createContext, useState } from 'react';
import { questions as initialQuestions } from './questions';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [quizData, setQuizData] = useState(initialQuestions);
  const [timerValue, setTimerValue] = useState(60);

  return (
    <QuizContext.Provider value={{ quizData, setQuizData, timerValue, setTimerValue }}>
      {children}
    </QuizContext.Provider>
  );
};