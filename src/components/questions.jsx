import CreateQuestions from "../questions";
import checkans from "./checkans";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageLogo from "../languagelogo";

function Displayresult() {
  const Categoryans = checkans();
  const navigate = useNavigate();
}
function Questions() {
  const categories = CreateQuestions();

  const location = useLocation();
  const navigate = useNavigate();
 

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const category = location.state?.category;

  const currentCategory = categories.find((cat) => cat.name === category);

  useEffect(() => {
    if (!currentCategory) {
      navigate("/", { replace: true });
    }
  }, [currentCategory, navigate]);

  useEffect(() => {
    if (currentCategory && questionIndex >= currentCategory.questions.length) {
      navigate("/results", {
        replace: true,
        state: {
          score: score,
          total: currentCategory.questions.length,
        },
      });
    }
    // if (selectedOption != currentQuestion.answer) {
    //   setlocalstorage();
    // }
  }, [questionIndex, currentCategory, navigate]);

  if (!currentCategory) return null;

  if (questionIndex >= currentCategory.questions.length) {
    return null;
  }
  function setlocalstorage() {
    let wrongans = JSON.parse(localStorage.getItem("wrong")) || [];

     wrongans.push(currentQuestion.id);

    localStorage.setItem("wrong", JSON.stringify(wrongans));
  }
  const currentQuestion = currentCategory.questions[questionIndex];

  return (
    <main>
      <div className="mainquestion">
        <div className="category-card">
          <div className="category-heading">
            <LanguageLogo language={currentCategory.name} />
            <h2>{currentCategory.name}</h2>
          </div>
          <div className="info-question">
            <p>Total Questions: {currentCategory.questions.length}</p>
            <p className={`difficulty ${currentQuestion.level.toLowerCase()}`}>
              Type: {currentQuestion.level}
            </p>
          </div>

          <div className="question-list">
            <div className="question-item">
              <h3>
                {questionIndex + 1}. {currentQuestion.question}
              </h3>

              <ul>
                {currentQuestion.options.map((option, index) => (
                  <li
                    key={index}
                    className={selectedOption === option ? "Selected" : ""}
                    onClick={() => setSelectedOption(option)}
                  >
                    <span>{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </li>
                ))}
              </ul>
            </div>
            <div className="btn">
              <button
                disabled={questionIndex < 1}
                onClick={() => setQuestionIndex((prev) => prev - 1)}
              >
                Previous Question
              </button>
              <button
                onClick={() => {
                  if (selectedOption === currentQuestion.answer) {
                    setScore((prev) => prev + 1);
                  }

                  setSelectedOption(null);
                  setQuestionIndex((prev) => prev + 1);
                }}
              >
                Next Question
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Questions;
