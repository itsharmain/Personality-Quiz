function Welcome({ onStart }) {
  return (
    <div className="app">
      <h1>Personality Quiz</h1>
      <p>Discover your personality in a fun little quiz!</p>

      <div className="quiz-card">
        <h2>Ready to discover yourself?</h2>
        <p>Answer a few fun questions and find out your personality type.</p>

        <button onClick={onStart}>Start Quiz</button>
      </div>
    </div>
  );
}

export default Welcome;