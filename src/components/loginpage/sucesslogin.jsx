
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function SuccessLogin() {
    const navigate = useNavigate();
const [numbercount, setNumberCount] = useState(5);

useEffect(() => {
    if (numbercount === 0) {
        navigate("/userboard");
        return;
    }

    const timer = setTimeout(() => {
        setNumberCount(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
}, [numbercount, navigate]);
    return (
        <div className="success-page">

            <div className="success-container">

                <div className="success-icon">
                    ✓
                </div>

                <span className="success-tag">
                    AUTHENTICATION SUCCESSFUL
                </span>

                <h1>Welcome Back!</h1>

                <p>
                    You have successfully logged into
                    Quiz Master. Get ready to challenge
                    yourself and improve your skills.
                </p>

                
                <div className="redirect">
                    <p>You Will redirect in </p>
                    <h2>{numbercount}</h2>
                </div>
            
                <div className="success-footer">
                    QUIZ MASTER • KEEP LEARNING. KEEP WINNING.
                </div>

            </div>

        </div>
    );
}

export default SuccessLogin;
