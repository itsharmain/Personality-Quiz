
import { createContext, useState, useEffect } from "react";

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {

  const [answers, setAnswers] = useState([]);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    localStorage.setItem("quizAnswers", JSON.stringify(answers));
  }, [answers]);

  const addAnswer = (answer) => {
    setAnswers([...answers, answer]);
  };

  const resetQuiz = () => {
    setAnswers([]);
    setCurrentQuestion(0);
    localStorage.removeItem("quizAnswers");
  };

  return (
    <QuizContext.Provider
      value={{
        answers,
        currentQuestion,
        setCurrentQuestion,
        addAnswer,
        resetQuiz
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
