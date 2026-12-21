import "./intro.css";
import { Link } from "react-router-dom";


const confetti = Array.from({ length: 95 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  top: `${(i * 61 + 11) % 100}%`,
  delay: `${(i % 13) * -0.7}s`,
  duration: `${7 + (i % 8)}s`,
  rotate: `${(i * 47) % 180}deg`,
  color: ["#2563eb", "#7c3aed", "#db2777", "#e11d48", "#0f766e"][i % 5],
  width: `${3 + (i % 3)}px`,
  height: `${7 + (i % 5) * 2}px`,
}));

export default function IntroPage() {
  const SelectedPlan = localStorage.getItem("Plan set") || "Free";
  return (
    <main className="intro-page">
      <header className="intro-nav">
        <a className="brand" href="/" aria-label="Quiz Master home">
          <span className="brand-mark">✦</span>
          <span>Quiz Master</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <Link to = "/login"className="nav-open" >Login<span style={{margin:"10px"}}>↗</span></Link>
        </div>
      </header>

      <div className="announcement">
        <span className="new-pill">✦ NEW</span>
        <span>Challenge yourself. Learn something new every day.</span>
        <a href="#features">Explore features <span>→</span></a>
      </div>


      <div className="showplan">
           <span>
                {SelectedPlan} Plan Activated 
           </span>
      </div>

      <section className="hero" id="about">
        <div className="confetti-layer" aria-hidden="true">
          {confetti.map((piece, index) => (
            <span
              className="confetti-piece"
              key={index}
              style={{
                left: piece.left,
                top: piece.top,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
                "--piece-rotate": piece.rotate,
                "--piece-color": piece.color,
                "--piece-width": piece.width,
                "--piece-height": piece.height,
              }}
            />
          ))}
        </div>

        <div className="hero-content">
          <div className="hero-brand">
            <span className="hero-brand-mark">✦</span>
            <span>Quiz Master</span>
          </div>

          <p className="eyebrow">YOUR NEXT CHALLENGE STARTS HERE</p>
          <h1>
            Test your knowledge.
            <br />
            <span>Level up your mind.</span>
          </h1>
          <p className="hero-description">
            Take on exciting quizzes, explore different topics, and see how
            far your knowledge can take you.
          </p>

          <div className="hero-buttons">
            <Link to = "/choices"className="primary-cta" >
              Open web app <span>↗</span>
            </Link>
            <Link to = "/offers" className="secondary-cta" >
              Discover more <span>↓</span>
            </Link>
          </div>

          <div className="hero-footnote">
            <span className="status-dot" />
            Pick a category. Answer questions. Beat your best score.
          </div>
        </div>

        <div className="floating-card card-one" aria-hidden="true">
          <span className="floating-icon">✧</span>
          <span>Think faster</span>
        </div>
        <div className="floating-card card-two" aria-hidden="true">
          <span className="floating-icon">⚡</span>
          <span>Keep learning</span>
        </div>
        <div className="hero-orb orb-one" aria-hidden="true" />
        <div className="hero-orb orb-two" aria-hidden="true" />
      </section>

      <section className="feature-strip" id="features">
        <div>
          <span className="feature-number">01</span>
          <strong>Choose a topic</strong>
          <p>Explore the subjects you enjoy.</p>
        </div>
        <div>
          <span className="feature-number">02</span>
          <strong>Take the challenge</strong>
          <p>Answer questions at your own pace.</p>
        </div>
        <div>
          <span className="feature-number">03</span>
          <strong>Track your score</strong>
          <p>Review your results and improve.</p>
        </div>
      </section>
    </main>
  );
}
