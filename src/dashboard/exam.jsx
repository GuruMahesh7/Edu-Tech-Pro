import React, { useState } from "react";

function Exam() {
  // Sample questions
  const questions = [
    {
      id: 1,
      question: "What does HTML stand for?",
      options: [
        "Hyper Trainer Marking Language",
        "Hyper Text Markup Language",
        "High Text Making Language",
        "Hyper Tool Multi Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      id: 2,
      question: "Which language is used for styling web pages?",
      options: ["HTML", "CSS", "Python", "C++"],
      answer: "CSS",
    },
    {
      id: 3,
      question: "React is mainly used for?",
      options: [
        "Database Management",
        "User Interface",
        "File Storage",
        "Operating Systems",
      ],
      answer: "User Interface",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50 p-6">
      {!showResult ? (
        <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
          <h2 className="text-xl font-bold mb-4">
            Question {currentQuestion + 1} of {questions.length}
          </h2>
          <p className="mb-6 text-gray-800">
            {questions[currentQuestion].question}
          </p>
          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full px-4 py-2 text-left bg-blue-100 rounded-lg hover:bg-blue-200"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">🎉 Exam Completed!</h2>
          <p className="text-lg">
            Your Score: <span className="font-bold">{score}</span> /{" "}
            {questions.length}
          </p>
        </div>
      )}
    </div>
  );
}

export default Exam;
