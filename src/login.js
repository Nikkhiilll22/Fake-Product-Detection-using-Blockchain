import React, { useState } from "react";
import { useNavigate} from "react-router-dom";
import "./App.css";

const Login = ({ setIsAuthenticated, users }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Check if the username and password match any user
    const user = users.find((user) => user.username === username && user.password === password);
    
    if (user) {
      setIsAuthenticated(true);
      navigate("/"); // Redirect to home
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div class = "login">
    <div className="uth-container">
      <h1 className="header-titles">FAKE PRODUCT DETECTION</h1> {/* Same title as signup page */}
      <div className="auth-form-containers"> {/* Wrapper for the form to match styling */}
        <h2>Login to your Account</h2>
        {error && <p className="error">{error}</p>} {/* Display error message */}
        <form onSubmit={handleLogin} className="auth-form"> {/* Use the same class for form */}
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button type="submit">Login</button>
        </form>
       
      </div>
    </div></div>
  );
  
};

export default Login;
