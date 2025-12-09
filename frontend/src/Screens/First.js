import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./First.css";

export default function First() {
  const location = useLocation();
  const navigate = useNavigate();

  // Incoming data from navigation (optional)
  const showSignUp = location.state?.showSignUp ?? false;

  // FIXED: Correct initial page (Login first)
  const [isLogin, setIsLogin] = useState(!showSignUp);

  const [showPassword, setShowPassword] = useState(false);

  // SIGN UP STATE
  const [signUpData, setSignUpData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });

  // LOGIN STATE
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    role: "user",
  });

  // -----------------------
  //   HANDLE SIGNUP
  // -----------------------
  const handleSignUp = () => {
    const { username, email, password, role } = signUpData;

    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    localStorage.setItem("userData", JSON.stringify(signUpData));

    alert("Account created successfully!");

    if (role === "admin") navigate("/Admin");
    else navigate("/Select");
  };

  // -----------------------
  //   HANDLE LOGIN
  // -----------------------
  const handleLogin = () => {
    const { email, password, role } = loginData;

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("userData"));

    if (!storedUser) {
      alert("No user found. Please create an account.");
      return;
    }

    if (
      email === storedUser.email &&
      password === storedUser.password &&
      role === storedUser.role
    ) {
      alert("Login successful!");

      if (role === "admin") navigate("/Admin");
      else navigate("/Select");
    } else {
      alert("Invalid credentials or selected wrong role");
    }
  };

  return (
    <div className="container">
      <h1 className="quiz-title">QUIZ</h1>

      <div className="form-container">
        {/* Toggle Buttons */}
        <div className="form-toggle">
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>

          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
        </div>

        {/* --------------------------------- */}
        {/* SIGN UP FORM */}
        {/* --------------------------------- */}
        {!isLogin ? (
          <div className="form">
            <h2>Sign Up – {signUpData.role === "admin" ? "Admin" : "User"}</h2>

            <input
              type="text"
              placeholder="User Name"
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

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password (min 6 chars)"
                value={signUpData.password}
                onChange={(e) =>
                  setSignUpData({ ...signUpData, password: e.target.value })
                }
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <select
              value={signUpData.role}
              onChange={(e) =>
                setSignUpData({ ...signUpData, role: e.target.value })
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button onClick={handleSignUp}>Create Account</button>

            <p>Already have an account?</p>
            <button className="link-button" onClick={() => setIsLogin(true)}>
              Login
            </button>
          </div>
        ) : (
          /* --------------------------------- */
          /* LOGIN FORM */
          /* --------------------------------- */
          <div className="form">
            <h2>Login – {loginData.role === "admin" ? "Admin" : "User"}</h2>

            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
            />

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <select
              value={loginData.role}
              onChange={(e) =>
                setLoginData({ ...loginData, role: e.target.value })
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button onClick={handleLogin}>Login</button>

            <p>Don't have an account?</p>
            <button className="link-button" onClick={() => setIsLogin(false)}>
              Sign Up
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
