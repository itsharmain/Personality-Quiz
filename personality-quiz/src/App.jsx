
import { useState, useContext } from "react";
import Welcome from "./components/Welcome";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import { QuizContext } from "./context/QuizContext";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);

  const { resetQuiz } = useContext(QuizContext);

  const startQuiz = () => {
    resetQuiz();
    setStarted(true);
    setCompleted(false);
  };

  const restartQuiz = () => {
    resetQuiz();
    setStarted(false);
    setCompleted(false);
  };

  return (
    <>
      {!started ? (
        <Welcome onStart={startQuiz} />
      ) : completed ? (
        <Result onRetake={restartQuiz} />
      ) : (
        <Quiz onComplete={() => setCompleted(true)} />
      )}
    </>
  );
}

export default App;