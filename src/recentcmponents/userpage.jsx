import { useSelector } from "react-redux";
import { replace, useNavigate } from "react-router-dom";
import "./userboard.css";

function UserBoard() {
  const navigate = useNavigate();
  const loggedInUser = JSON.parse(localStorage.getItem("Users"));

  const loggedInId = loggedInUser[0].id;
  const gameHistory = useSelector(
    (state) => state.quiz.history[loggedInId] || [],
  );
  const totalGames = gameHistory.length;

  const totalMarks = gameHistory.reduce((sum, game) => sum + game.score, 0);

  const totalPossible = gameHistory.reduce((sum, game) => sum + game.total, 0);

  const average = totalPossible
    ? Math.round((totalMarks / totalPossible) * 100)
    : 0;

  return (
    <div className="userboard">
      <div className="dashboard-header">
        <div>
          <p className="welcome-text">WELCOME BACK</p>
          <h1>Your Dashboard</h1>
          <p>Track your progress and improve your skills.</p>
        </div>
       <div className="side">
        <div className="user-avatar">M</div>

        <div className="homeback">
          <button
            className="homebtn"
            onClick={() => {
              navigate("/login",{ replace:true});
            }}
          >
            LogOut
          </button>
        </div>
      </div>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <span>Total Games</span>
          <h2>{totalGames}</h2>
          <p>Games completed</p>
        </div>

        <div className="stat-card">
          <span>Total Marks</span>
          <h2>
            {totalMarks}/{totalPossible}
          </h2>
          <p>Your collected marks</p>
        </div>

        <div className="stat-card">
          <span>Average Score</span>
          <h2>{average}%</h2>
          <p>Overall performance</p>
        </div>
      </div>

      <div className="history-section">
        <div className="history-heading">
          <div>
            <h2>Game History</h2>
            <p>Check your previous attempts.</p>
          </div>
        </div>

        <div className="history-table">
          <div className="history-row history-label">
            <span>Category</span>
            <span>Marks</span>
            <span>Performance</span>
            <span>Date</span>
          </div>

          {gameHistory.length > 0 ? (
            gameHistory.map((game, index) => (
              <div className="history-row" key={index}>
                <span className="game-name">
                  {game.category}
                  <span style={{ margin: "10px" }}>
                    {game.exit == true ? "(Exited)" : " "}
                  </span>
                </span>

                <span>
                  {game.score}/{game.total}
                </span>

                <span className="performance">
                  {Math.round((game.score / game.total) * 100)}%
                </span>

                <span className="game-date">{game.date}</span>
              </div>
            ))
          ) : (
            <p className="empty-history">
              No games played yet. Start your first quiz!
            </p>
          )}
        </div>
      </div>
      <div className="startbutton">
       <button onClick={() => navigate("/choices", { replace: true })}>Start Quize</button>

      </div>
    </div>
  );
}

export default UserBoard;
