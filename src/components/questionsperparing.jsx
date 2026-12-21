
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";


function QuestionsPreparing() {

    const navigate = useNavigate();
    const location = useLocation();

    const category = location.state?.category;

    const [numbercount, setNumberCount] = useState(5);

    useEffect(() => {

       
        if (!category) {
            navigate("/choices", { replace: true });
            return;
        }

        if (numbercount === 0) {
            navigate("/questions", {
                state: { category: category },
                replace: true
            });

            return;
        }

        const timer = setTimeout(() => {
            setNumberCount(prev => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);

    }, [numbercount, category, navigate]);


    return (
        <div className="preparing-page">

            <div className="preparing-container">

                <div className="preparing-loader">
                    <div className="loader-ring"></div>
                    <div className="loader-icon">Q</div>
                </div>

                <span className="preparing-tag">
                    QUIZ MASTER // INITIALIZING
                </span>

                <h1>Preparing Your Questions</h1>

                <p>
                    Preparing your {category} questions.
                    Get ready for your next challenge!
                </p>

                <div className="redirect">
                    <p>Your quiz starts in</p>
                    <h2>{numbercount}</h2>
                </div>

                <div className="preparing-footer">
                    PLEASE WAIT • YOUR CHALLENGE IS LOADING
                </div>

            </div>

        </div>
    );
}

export default QuestionsPreparing;
