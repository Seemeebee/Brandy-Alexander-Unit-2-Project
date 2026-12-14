import { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";
import Question from "./Question";

export default function AnxietyAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [answerError, setAnswerError] = useState("");
  const navigate = useNavigate();

  const question = questions[currentQuestion];
  const selectedAnswer = answers[question.id] ?? null;
  const isLastQuestion = currentQuestion === questions.length - 1;

  function handleAnswer(questionId, answerScore) {
    setAnswers((previous) => ({ ...previous, [questionId]: answerScore }));
    setAnswerError("");
  }

  function handlePrevious() {
    setAnswerError("");
    setCurrentQuestion((previous) => previous - 1);
  }

  function handleNext() {
    if (selectedAnswer === null) {
      setAnswerError("Choose an answer before continuing.");
      return;
    }

    if (!isLastQuestion) {
      setCurrentQuestion((previous) => previous + 1);
      return;
    }

    const score = questions.reduce((total, item) => total + answers[item.id], 0);
    navigate("/results", { state: { score } });
  }

  return (
    <main>
      <h1>Anxiety Assessment</h1>
      <p>Question {currentQuestion + 1} of {questions.length}</p>
      <Question
        question={question}
        selectedAnswer={selectedAnswer}
        onAnswer={handleAnswer}
      />
      {answerError && (
        <p id="assessment-answer-error" className="flow-error" role="alert">{answerError}</p>
      )}
      <div className="flow-actions">
        {currentQuestion > 0 && (
          <button type="button" className="flow-secondary" onClick={handlePrevious}>
            Previous question
          </button>
        )}
        <button
          type="button"
          className="flow-primary"
          onClick={handleNext}
          aria-describedby={answerError ? "assessment-answer-error" : undefined}
        >
          {isLastQuestion ? "See Results" : "Next Question"}
        </button>
      </div>
    </main>
  );
}
