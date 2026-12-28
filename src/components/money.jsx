
import { useState } from "react";
import { useNavigate } from "react-router-dom";



function Packages() {
  const navigate = useNavigate() ; 
 
  const mypackages = [
    {
      name: "Free",
      price: "₹0",
      description: "Perfect for beginners",
      features: [
        "Basic programming questions",
        "Limited practice tests",
        "Basic score reports",
        "Community access",
        "Easy to acess"
      ],                  
    },
    {
      name: "Pro",
      price: "₹399",
      description: "For serious learners",
      popular: true,
      features: [
        "Unlimited practice tests",
        "All programming categories",
        "Detailed performance reports",
        "Difficulty-based questions",
        "Progress tracking",
        "Personal Growth Mentor"
      ],
    },
    {
      name: "Premium",
      price: "₹699",
      description: "For dedicated developers",
      features: [
        "Everything in Pro",
        "Advanced coding challenges",
        "Mock interview questions",
        "Detailed answer explanations",
        "Priority support",
      ],
    },
  ];


  function getPlanPrice(planName) {
  const matchedPlan = mypackages.find((plan) => plan.name === planName);
  return matchedPlan ? matchedPlan.price : null;
}

  function handlePurchase(planname) {
    alert(`${planname} package selected!`);
    localStorage.setItem("Plan set" , planname);
        navigate("/payment", {
      state: {
        plan: planname,
        price: getPlanPrice(planname)
      }
    })
  }

    

  return (
    <main className="pricing-page">

      <header className="pricing-header">
        <span className="pricing-label">PRICING PLANS</span>
        <h1>Choose your learning plan</h1>
        <p>
          Practice smarter, improve your skills, and track your progress.
        </p>
      </header>

      <section className="pricing-container">

        {mypackages.map((plan) => (
          <article
            className={`pricing-card ${plan.popular ? "popular" : ""}`}
            key={plan.name}
          >

            {plan.popular && (
              <span className="popular-label">Most Popular</span>
            )}

            <h2>{plan.name}</h2>

            <p className="plan-description">
              {plan.description}
            </p>

            <div className="plan-price">
              <h3>{plan.price}</h3>
              <span>/ month</span>
            </div>

            <button
              className="purchase-btn"
              onClick={() => handlePurchase(plan.name)
              }
            >
              {plan.name === "Free" ? "Get Started" : "Buy Package"}
            </button>

            <div className="plan-divider"></div>

            <h4>What's included</h4>

            <ul>
              {plan.features.map((feature, index) => (
                <li key={index}>
                  <span className="check">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

          </article>
        ))}

      </section>

    </main>
  );

  }

export default Packages;
