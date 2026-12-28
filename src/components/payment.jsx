
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./payment.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const { plan = "Pro", price = 399 } = location.state || {};

  const [method, setMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState("");

  const handlePayment = (e) => {
    e.preventDefault();

    if (method === "UPI" && !upi.trim()) {
      alert("Please enter your UPI ID");
      return;
    }

    if (method === "Card" && !card.trim()) {
      alert("Please enter your card number");
      return;
    }

    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      localStorage.setItem("Plan set", plan);

      setLoading(false);

      navigate("/payment-success", {
        state: {
          plan,
          price,
        },
      });
    }, 2500);
  };

  return (
    <div className="payment-container">

      <div className="payment-card">

        <div className="payment-header">
          <h1>Secure Checkout</h1>
          <p>Complete your Quiz Master subscription</p>
        </div>

        <div className="payment-summary">
          <span>Selected Package</span>
          <h2>{plan} Plan</h2>

          <div className="payment-price">
            {price}
          </div>

          <p>One-time demo payment</p>
        </div>

        <form onSubmit={handlePayment}>

          <h3>Select Payment Method</h3>

          <div className="payment-methods">

            <button
              type="button"
              className={method === "UPI" ? "active" : ""}
              onClick={() => setMethod("UPI")}
            >
              UPI
            </button>

            <button
              type="button"
              className={method === "Card" ? "active" : ""}
              onClick={() => setMethod("Card")}
            >
              Card
            </button>

            <button
              type="button"
              className={method === "Net Banking" ? "active" : ""}
              onClick={() => setMethod("Net Banking")}
            >
              Net Banking
            </button>

          </div>

          {method === "UPI" && (
            <div className="payment-input">
              <label>Enter UPI ID</label>
              <input
                type="text"
                placeholder="example@upi"
                value={upi}
                onChange={(e) => setUpi(e.target.value)}
              />
            </div>
          )}

          {method === "Card" && (
            <div className="payment-input">
              <label>Card Number (Demo)</label>
              <input
                type="text"
                maxLength="19"
                placeholder="1234 5678 9012 3456"
                value={card}
                onChange={(e) => setCard(e.target.value)}
              />
            </div>
          )}

          {method === "Net Banking" && (
            <div className="payment-input">
              <label>Select Bank</label>
              <select required>
                <option value="">Choose your bank</option>
                <option>State Bank of India</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="pay-now-btn"
            disabled={loading}
          >
            {loading
              ? "Processing Payment..."
              : `Pay ${price} Now`}
          </button>

        </form>

        <p className="demo-notice">
          Demo payment gateway · No actual money is charged.
        </p>

        <button
          className="cancel-payment"
          onClick={() => navigate("/")}
        >
          Cancel Payment
        </button>

      </div>
    </div>
  );
}

export default Payment;
