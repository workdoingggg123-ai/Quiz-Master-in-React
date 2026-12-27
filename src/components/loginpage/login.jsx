
import { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import bcrypt from "bcryptjs";


function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [Password , setpassword]  = useState("")
  const [email , setemail] = useState("")
const navigate = useNavigate()
  

async function CheckInfo(e) {
    e.preventDefault();

    console.log("FORM SUBMITTED");

    const AllUsers = JSON.parse(
        localStorage.getItem("Users") || "[]"
    );

    console.log("Users in storage:", AllUsers);

    const CurrentUser = AllUsers.find(
        (user) =>
            user.UserEmail?.trim().toLowerCase() ===
            email.trim().toLowerCase()
    );

    console.log("Found user:", CurrentUser);

    if (!CurrentUser) {
        navigate("/invalid");
        return;
    }

    const isMatchPassword = await bcrypt.compare(
        Password,
        CurrentUser.Password
    );

    console.log("Password match:", isMatchPassword);

    if (isMatchPassword) {
        localStorage.setItem("isLoggedIn", "true");
        navigate("/sucesslogin");
    } else {
        navigate("/invalid");
    }
}

  return (
    <div className="login-page">
      <div className="login-glow glow-one"></div>
      <div className="login-glow glow-two"></div>

      <div className="login-container">

        <div className="login-brand">
         <a className="brand" href="/" aria-label="Quiz Master home">
          <span className="brand-mark">✦</span>
          <span>Quiz Master</span>
        </a>
        </div>

        <div className="login-heading">
          <span className="welcome-tag">WELCOME BACK</span>
          <h1>Welcome <span>Back!</span></h1>
          <p>Ready to challenge your knowledge again?</p>
        </div>

        <form onSubmit={CheckInfo}>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
               onChange={(e) => setemail(e.target.value)} 
              required/>
           
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              
              onChange={(e) => setpassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
               >
                {showPassword ? "🫣" : "🫪"}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label className="remember-option">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="/forgot-password">Forgot Password?</a>
          </div>
         

        <button type="submit" className="login-button" >
            Sign In <span>→</span>
        </button>
   
      
        </form>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <p className="signup-text">
          Don't have an account?
          <Link to={"/signup"} >Create Account</Link>
        </p>

        <div className="login-footer">
          © 2026 QuizMaster. All rights reserved.
        </div>

      </div>
    </div>
  );
}

export default Login;
