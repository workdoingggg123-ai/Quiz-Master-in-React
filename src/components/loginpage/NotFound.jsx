
import { useNavigate } from "react-router-dom";


function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound-page">

      <div className="notfound-container">

        {/* BRAND */}
        <div className="notfound-brand">
          <div className="notfound-brand-icon">Q</div>
          <span>
            QUIZ <span className="notfound-highlight">MASTER</span>
          </span>
        </div>

        {/* ERROR CODE */}
        <div className="error-illustration">
          <h1>4<span>0</span>4</h1>
          <div className="error-glow"></div>
        </div>

        {/* HEADING */}
        <div className="notfound-heading">
          <span className="notfound-tag">
            ERROR 404 // PAGE LOST
          </span>

          <h2>Oops! Page Not Found</h2>

          <p>
            Looks like you've taken a wrong turn.
            The page you're looking for doesn't exist
            or has been moved somewhere else.
          </p>
        </div>

        {/* BUTTONS */}
        <div className="notfound-actions">

          <button
            className="notfound-home"
            onClick={() => navigate("/")}
          >
            <span>⌂</span>
            Back to Dashboard
          </button>

          <button
            className="notfound-back"
            onClick={() => navigate(-1)}
          >
            ← Go Back
          </button>

        </div>

    
        <div className="notfound-footer">
          <span>QUIZ MASTER</span>
          <span>•</span>
          <span>KEEP LEARNING. KEEP WINNING.</span>
        </div>

      </div>
    </div>
  );
}

export default NotFound;
