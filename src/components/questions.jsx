import CreateQuestions from "../questions";
import { useState, useEffect } from "react";

import { useDispatch } from "react-redux";
import {
  setCategory,
  setScore as setScoreAction,
  saveGame,
} from "../recentcmponents/redux/quizeslice";

import { useNavigate, useLocation, replace } from "react-router-dom";
import LanguageLogo from "../languagelogo";

function Questions() {
  const categories = CreateQuestions();
const users = JSON.parse(localStorage.getItem("Users")) || [];

const loggedinid = users.length > 0 ? users[0].id : null;
  const location = useLocation();
  const navigate = useNavigate();

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const category = location.state?.category;




  // 
const [timeLeft, setTimeLeft] = useState(10 * 60);
useEffect(() => {
  if (timeLeft === 0) {
    dispatch(setScoreAction(score));

    dispatch(
      saveGame({
        userId: loggedinid,
        game: {
          category: currentCategory.name,
          score: score,
          total: currentCategory.questions.length,
          date: new Date().toLocaleDateString(),
        },
      })
    );

    navigate("/results", {
      state: {
        score: score,
        total: currentCategory.questions.length,
      },
      replace: true,
    });
  }
}, [timeLeft]);
useEffect(() => {
  if (timeLeft <= 0) {
    console.log("Time's up!");
    return;
  }

  const timer = setInterval(() => {
    setTimeLeft((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [timeLeft]);

const formattedMinutes = String(
  Math.floor(timeLeft / 60)
).padStart(2, "0");

const formattedSeconds = String(
  timeLeft % 60
).padStart(2, "0");
  const currentCategory = categories.find((cat) => cat.name === category);

  const dispatch = useDispatch(); 

  useEffect(() => {
    if (!currentCategory) {
      navigate("/", { replace: true });
    }
  }, [currentCategory, navigate]);

 
  if (!currentCategory) return null;


  const currentQuestion = currentCategory.questions[questionIndex];

  return (
    <>
      <main>
        <div className="mainquestion">
          <div className="category-card">
            <div className="category-heading">
              <LanguageLogo language={currentCategory.name} />
              <h2>{currentCategory.name}</h2>
              <h4 className="time">{formattedMinutes}:{formattedSeconds}</h4>
            
              <div className="exit" >
                <button className="exitbtn" onClick={()=>{
                          dispatch(
                        saveGame(
                          {
                          userId : loggedinid  ,
                          game:{
                          category: currentCategory.name,
                          score: score,
                          total: currentCategory.questions.length,
                          date: new Date().toLocaleDateString(),
                          exit : true
                          }
                        }),
                      );
                      navigate("/userboard"  ,{replace :true})
                      
                }}>Exit Test</button>
              </div>


            </div>

            <div className="info-question">
              <p>Total Questions: {currentCategory.questions.length}</p>
              <p
                className={`difficulty ${currentQuestion.level.toLowerCase()}`}
              >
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
                    const isCorrect = selectedOption === currentQuestion.answer;

                    const finalScore = isCorrect ? score + 1 : score;

                    if (
                      questionIndex ===
                      currentCategory.questions.length - 1
                    ) {
                      dispatch(setScoreAction(finalScore));
                      dispatch(
                        saveGame({
                          userId: loggedinid,
                          game:{
                          category: currentCategory.name,
                          score: finalScore,
                          total: currentCategory.questions.length,
                          date: new Date().toLocaleDateString()
                        }
                        }),
                      );
                      navigate("/results", {
                        state: {
                          score: finalScore,
                          total: currentCategory.questions.length,
                        },
                        
                    replace : true  });
                    } else {
                      setScore(finalScore);
                      setQuestionIndex((prev) => prev + 1);
                      setSelectedOption(null);
                    }
                  }}
                >
                  Next Question
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Questions;
