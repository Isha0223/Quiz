import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./First.css";

export default function First() {
  const location = useLocation();
  const navigate = useNavigate();

  const showSignUp = location.state?.showSignUp ?? true;
  const [isLogin, setIsLogin] = useState(showSignUp);

  // State for Sign Up fields
  const [signUpData, setSignUpData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // State for Login fields
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // Handle Sign Up
  const handleSignUp = () => {
    const { username, email, password, confirmPassword } = signUpData;

    if (!username || !email || !password || !confirmPassword) {
      alert("Please fill all the details");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Store signup data in localStorage
    localStorage.setItem(
      "userData",
      JSON.stringify({ username, email, password })
    );

    alert("Sign Up successful!");
    navigate("/Select"); // ✅ directly go to Select page
  };

  // Handle Login
  const handleLogin = () => {
    const { email, password } = loginData;

    if (!email || !password) {
      alert("Please fill all the details");
      return;
    }

    // Get saved signup data
    const storedUser = JSON.parse(localStorage.getItem("userData"));

    if (!storedUser) {
      alert("No user found. Please sign up first.");
      return;
    }

    // Check credentials
    if (email === storedUser.email && password === storedUser.password) {
      alert("Login successful!");
      navigate("/Select");
    } else {
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="container">
      <h1 className="quiz-title">QUIZ</h1>

      <div className="form-container">
        <div className="form-toggle">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Sign Up
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Login
          </button>
        </div>

        {isLogin ? (
          <div className="form">
            <h2>Sign Up</h2>
            <input
              type="text"
              placeholder="UserName"
              value={signUpData.username}
              onChange={(e) =>
                setSignUpData({ ...signUpData, username: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={signUpData.email}
              onChange={(e) =>
                setSignUpData({ ...signUpData, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={signUpData.password}
              onChange={(e) =>
                setSignUpData({ ...signUpData, password: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Confirm password"
              value={signUpData.confirmPassword}
              onChange={(e) =>
                setSignUpData({
                  ...signUpData,
                  confirmPassword: e.target.value,
                })
              }
            />
            <button onClick={handleSignUp}>Sign Up</button>
            <p>Already have an account?</p>
            <button className="link-button" onClick={() => setIsLogin(false)}>
              Login
            </button>
          </div>
        ) : (
          <div className="form">
            <h2>Login</h2>
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
            />
            <button onClick={handleLogin}>Login</button>
            <button
              className="link-button"
              onClick={() => alert("Forgot password clicked")}
            >
              Forgot password?
            </button>
            <p>Don't have an account?</p>
            <button className="link-button" onClick={() => setIsLogin(true)}>
              Sign up now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
