
import { useLocation, useNavigate } from "react-router-dom";
import "./payment.css";

function PaymentSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  const { plan = "Pro", price = "₹399" } = location.state || {};

  const transactionId = "QM" + Date.now().toString().slice(-8);

  return (
    <main className="success-page">

      <div className="success-card">

        <div className="success-icon">
          <svg viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" />
            <path d="M14 26 L22 34 L39 17" />
          </svg>
        </div>

        <span className="success-badge">
          PAYMENT COMPLETED
        </span>

        <h1>Payment Successful!</h1>

        <p className="success-message">
          Congratulations! Your learning journey just got better.
          Your package has been successfully activated.
        </p>

        <div className="success-details">

          <div className="success-row">
            <span>Package</span>
            <strong>{plan} Plan</strong>
          </div>

          <div className="success-row">
            <span>Amount Paid</span>
            <strong>{price}</strong>
          </div>

          <div className="success-row">
            <span>Transaction ID</span>
            <strong>{transactionId}</strong>
          </div>

          <div className="success-row">
            <span>Payment Status</span>
            <strong className="paid-status">Successful</strong>
          </div>

        </div>

        <div className="success-note">
          <span>✦</span>
          Your {plan} membership is now active!
        </div>

        <button
          className="success-home-btn"
          onClick={() => navigate("/")}
        >
          Go to Dashboard →
        </button>

        <p className="demo-label">
          Quiz Master · Demo Transaction · No real payment charged
        </p>

      </div>

    </main>
  );
}

export default PaymentSuccess;
