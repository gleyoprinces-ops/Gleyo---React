import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import the hook
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // 2. Initialize navigate

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // In a real app, you'd check credentials here.
    // For now, we just redirect:
    console.log("Logging in:", email);
    
    // 3. Redirect to the dashboard path
    navigate("/dashboard"); 
  };

  return (
    <div className="login-page">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="login-card">
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <h2 className="brand-title">Welcome</h2>
            <p className="brand-subtitle">CampUs Bites Admin</p>
          </div>

          <div className="input-group">
            <input
              type="email"
              placeholder="Email Address"
              className="glass-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              className="glass-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>

          <a href="#" className="forgot-password">
            Forgot your password?
          </a>
        </form>
      </div>
    </div>
  );
}

export default Login;