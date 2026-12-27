 import { replace, useLocation, useNavigate } from "react-router-dom";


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

        <button onClick={() => navigate("/userboard" , {replace : true})}>
          Back to Dashboard
        </button>

      </div>
    </main>
  );
}

export default CompleteBoard;