import { useEffect, useState, useRef } from "react";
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
  const [bank, setBank] = useState("");
  const [ifsc, setifsc] = useState("");
  const [isvalid, setvalid] = useState(false);
  const [click, setclick] = useState(false);
  const [bankdata, setdata] = useState("");
  const [showinfo, setinfo] = useState(0);
  const [fetchload, setfetchload] = useState(0); // 0 = intial state unmount

  const isFirstRender = useRef(true);

  async function BankDetails() {
    try {
      const response = await fetch(`https://ifsc.razorpay.com/${ifsc}`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error("Invalid IFSC Code");
      } else if (data.BANKCODE === newbankIFSC[bank]) {
        setTimeout(() => {
                  setfetchload(2); // make it false because it find the set of bank

        }, 1500);
        setTimeout(() => {
          setdata(data);
        setinfo(1);
        setvalid(true);
        }, 0);
      } else {
        setinfo(2);
  
  setvalid(false);
  setfetchload(2);
  setdata("");
      }
    } catch (error) {
    
      console.error(error.message);
    }
  }
  const newbankIFSC = {
    SBI: "SBIN",
    HDFC: "HDFC",
    ICICI: "ICIC",
    AXIS: "UTIB",
    IND: "INDB",
  };
  const bankIFSC = {
    SBI: "Example: SBIN0001234",
    HDFC: "Example: HDFC0001234",
    ICICI: "Example: ICIC0001234",
    AXIS: "Example: UTIB0001234",
    IND: "Example : INDZ0032659",
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (ifsc.length !== 11) {
      setvalid(false);
    } else {
      BankDetails();
    }
  }, [bank, ifsc, click]);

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
      if (isvalid) {
        navigate("/payment-success", {
          state: {
            plan,
            price,
          },
        });
      }
    }, 1500);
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

          <div className="payment-price">{price}</div>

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

              <select
                required
                onChange={(e) => {
                  setBank(e.target.value);
                  setvalid(false);
                  setinfo(0);
                  setdata("");

                  setfetchload(1);
                }}
              >
                <option value="">Choose your bank</option>
                <option value="SBI">State Bank of India</option>
                <option value="IND">Indusland Bank</option>
                <option value="HDFC">HDFC Bank</option>
                <option value="ICICI">ICICI Bank</option>
                <option value="AXIS">Axis Bank</option>
              </select>

              <label>Enter Your Account Number</label>
              <input
                type="text"
                placeholder="Enter account number"
                maxLength="19"
              />
              {!isvalid && click && (
                <div className="message">
                  <p>Invalid IFSC Code. Try Again!</p>
                </div>
              )}
              <label>Enter Your IFSC Code</label>
              <input
                type="text"
                placeholder={bankIFSC[bank] || "Select a bank first"}
                maxLength="11"
                value={ifsc}
                onChange={(e) => {setifsc(e.target.value.toUpperCase()) ; }}
              />
              {fetchload == 1 && (
                <div className="loader-container">
                  <div className="circular-loader"></div>
                  <p>Verifying bank details...</p>
                </div>
              )}
              {isvalid && showinfo == 1 && fetchload == 2 && (
                <div className="bank-details">
                  <div className="bank-header">
                    <div className="bank-icon">🏦</div>
                    <div>
                      <h3>Bank Details</h3>
                      <p>Verified bank information</p>
                    </div>
                    <span className="verified">Verified</span>
                  </div>

                  <div className="bank-info">
                    <div className="info-item">
                      <label>Bank Name</label>
                      <h4>{bankdata.BANK}</h4>
                    </div>

                    <div className="info-item">
                      <label>Branch Name </label>
                      <h4>{bankdata.BRANCH}</h4>
                    </div>

                    <div className="info-item">
                      <label>UPI</label>
                      <h4>{bankdata.UPI ? "Available" : "Not Available"}</h4>
                    </div>
                    <div className="info-item">
                      <label>Address</label>
                      <h4>{bankdata.ADDRESS}</h4>
                    </div>
                  </div>
                </div>
              )}
              {showinfo == 2 && (
                <div className="message">
                  <p> IFSC Code Not Match Bank Name</p>
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            className="pay-now-btn"
            disabled={loading}
            onClick={() => setclick(true)}
          >
            {loading ? "Processing Payment..." : `Pay ${price} Now`}
          </button>
        </form>

        <p className="demo-notice">
          Demo payment gateway · No actual money is charged.
        </p>

        <button className="cancel-payment" onClick={() => navigate("/")}>
          Cancel Payment
        </button>
      </div>
    </div>
  );
}

export default Payment;
