
import { useNavigate } from "react-router-dom";


function InvalidCredentials() {
  const navigate = useNavigate();

  return (
    <div className="invalid-page">

      <div className="invalid-container">

        <div className="invalid-icon">!</div>

        <span className="invalid-tag">LOGIN ERROR</span>

        <h1>Invalid Credentials</h1>

        <p>
          The email or password you entered is incorrect.
          Please check your details and try again.
        </p>

        <button
          className="invalid-button"
          onClick={() => navigate("/login")}
        >
          Try Again →
        </button>

        <span className="invalid-footer">
          QUIZ MASTER • SECURE LOGIN
        </span>

      </div>

    </div>
  );
}

export default InvalidCredentials;
