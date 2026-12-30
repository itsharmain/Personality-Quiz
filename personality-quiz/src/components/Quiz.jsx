 import { useContext, useState } from "react";
import { QuizContext } from "../context/QuizContext";

const questions = [
  {
    question: "How do you like to spend your free time?",
    options: ["Reading a book", "Creating something", "Spending time with friends", "Exploring new places"]
  },
  {
    question: "Choose your favourite environment:",
    options: ["A quiet library", "An art studio", "A lively party", "A beautiful outdoor place"]
  },
  {
    question: "What describes you best?",
    options: ["A dreamer", "A creative thinker", "A cheerful person", "An adventurous person"]
  },
  {
    question: "What would you choose for a perfect day?",
    options: ["Reading and relaxing", "Painting or drawing", "Meeting friends", "Going on an adventure"]
  },
  {
    question: "Which quality do you value most?",
    options: ["Wisdom", "Creativity", "Kindness", "Courage"]
  },
  {
    question: "Choose a favourite activity:",
    options: ["Writing", "Photography", "Dancing", "Travelling"]
  },
  {
    question: "How do you solve a problem?",
    options: ["Think carefully", "Find a creative idea", "Ask someone for help", "Try something new"]
  },
  {
    question: "Which place would you visit?",
    options: ["A peaceful library", "An art gallery", "A fun cafe", "A mountain"]
  },
  {
    question: "What motivates you?",
    options: ["Learning new things", "Making new things", "Making people happy", "Discovering the world"]
  },
  {
    question: "Choose one word for yourself:",
    options: ["Thoughtful", "Creative", "Friendly", "Curious"]
  }
];

function Quiz({ onComplete }) {
  const {
    answers,
    currentQuestion,
    setCurrentQuestion,
    addAnswer
  } = useContext(QuizContext);

  const [selectedAnswers, setSelectedAnswers] = useState(
    Array(questions.length).fill(null)
  );

  const question = questions[currentQuestion];

  const handleAnswer = (optionIndex) => {
    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (selectedAnswers[currentQuestion] === null) {
      alert("Please select an answer!");
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      selectedAnswers.forEach((answer) => addAnswer(answer));
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="app">
      <div className="quiz-card">
        <h2>Question {currentQuestion + 1} of {questions.length}</h2>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p>{question.question}</p>

        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            className={
              selectedAnswers[currentQuestion] === index
                ? "selected-option"
                : ""
            }
            style={{ display: "block", margin: "12px auto" }}
          >
            {option}
          </button>
        ))}

        <div className="quiz-navigation">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            Previous
          </button>

          <button onClick={handleNext}>
            {currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Quiz;