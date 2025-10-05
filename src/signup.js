
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./App.css";

const Signup = ({ handleAddUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    const newUser = { username, password };
    handleAddUser(newUser);
    setMessage("Account created successfully! Please log in.");
    navigate("/login");
  };

  return (
    <div class= "signup">
    <h1 className="header-title">FAKE PRODUCT DETECTION</h1>
    <div className="auth-container">
      
      <h2>SIGNUP TO GET SECURE</h2>
      {message && <p className="success">{message}</p>}
      <form onSubmit={handleSignup} className="signup-form">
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
        <button type="submit">Sign Up</button>
      </form>
      <p className="login-link">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
     </div>
    </div>
    
  );
};

export default Signup;


