import { useLocation, useNavigate } from "react-router-dom";

function CompleteBoard() {
  const location = useLocation();
  const navigate = useNavigate();

  const { score, total } = location.state || {};

  return (
    <main className="complete-board">
      <div className="complete-card">
        <div className="trophy">🏆</div>

        <h1>Test Completed!</h1>

        <p>Congratulations! You completed your quiz.</p>

        <div className="score-board">
          <div>
            <h2>{score ?? 0}</h2>
            <span>Your Score</span>
          </div>

          <div>
            <h2>{total ?? 0}</h2>
            <span>Total Questions</span>
          </div>
        </div>
        {score < 5 && (
          <p id="lowmarks">
            Every expert was once a beginner. Debug your mistakes and try again!
            💻
          </p>
        )}

        {score >= 5 && score < 7 && (
          <p id="midmarks">
            You're compiling your skills! Keep practicing and level up your
            logic. ⚡
          </p>
        )}

        {score >= 7 && (
          <p id="highmarks" >
            Mission accomplished("Respect ++")! Your coding instincts are on fire. Keep
            building! 🏆
          </p>
        )}
        <button onClick={()=>navigate("/solution")}>Solution</button>
        <button onClick={() => navigate("/")}>Back to Dashboard</button>
      </div>
    </main>
  );
}

export default CompleteBoard;
