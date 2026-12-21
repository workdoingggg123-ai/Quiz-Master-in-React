
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Hashing from "./hashing";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  async function handleSignup(e) {
    e.preventDefault();

    if (
      !user.username ||
      !user.email ||
      !user.password ||
      !user.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const AllUsers = JSON.parse(
      localStorage.getItem("Users") || "[]"
    );

   
    const ExistingUser = AllUsers.find(
      (item) => item.UserEmail === user.email
    );

    if (ExistingUser) {
      alert("This email is already registered!");
      return;
    }


    const HashedPassword = await Hashing(user.password);

    // Create new user
    const NewUser = {
      id: AllUsers.length + 1,
      Username: user.username,
      UserEmail: user.email,
      Password: HashedPassword,
    };

    AllUsers.push(NewUser);

    // Save registered users
    localStorage.setItem("Users", JSON.stringify(AllUsers));

    alert("Account created successfully!");

    navigate("/login", { replace: true });
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1 className="signup-logo">
          QUIZ<span>MASTER</span>
        </h1>

        <h2>Create Account</h2>
        <p className="signup-subtitle">
          Join Quiz Master and test your knowledge.
        </p>

        <form onSubmit={handleSignup}>
          <div className="signup-input">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={user.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={user.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="signup-btn">
            Create Account →
          </button>
        </form>

        <p className="signup-login">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
