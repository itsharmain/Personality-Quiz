 import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

function Result({ onRetake }) {
  const { answers } = useContext(QuizContext);

  const personalityTypes = [
    {
      name: "The Dreamer",
      description: "You are thoughtful and imaginative. You love peaceful moments and learning new things.",
      emoji: "✨"
    },
    {
      name: "The Creative Soul",
      description: "You have a creative mind and love expressing your ideas in different ways.",
      emoji: "🎨"
    },
    {
      name: "The Sunshine",
      description: "You are cheerful, friendly and bring positive energy to people around you.",
      emoji: "☀️"
    },
    {
      name: "The Explorer",
      description: "You are curious and adventurous. You enjoy discovering new places and experiences.",
      emoji: "🌍"
    }
  ];

  const scores = [0, 0, 0, 0];

  answers.forEach((answer) => {
    scores[answer]++;
  });

  const highestScore = Math.max(...scores);
  const resultIndex = scores.indexOf(highestScore);
  const result = personalityTypes[resultIndex];

  return (
    <div className="app">
      <div className="quiz-card">
        <h1>Your Personality Result</h1>

        <h2>{result.emoji} {result.name}</h2>

        <p>{result.description}</p>

        <p>You completed all 10 questions!</p>

        <button onClick={onRetake}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default Result;