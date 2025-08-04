import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../styles/Login.css'; 

const LoginPage = () => {
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!username || !password) {
      setError("Both fields are required!");
      return;
    }
  
    setLoading(true);
    setError(null);
  
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/login/", {
        username,
        password,
      });
  
      if (response.status === 200) {
        
        localStorage.setItem("access_token", response.data.access_token);
  
        
        localStorage.setItem("refresh_token", response.data.refresh_token);
  
        
        navigate("/Home"); 
      }
    } catch (err) {
      setError("Login failed. Please check your credentials and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
    style={{
      backgroundImage: 'url("https://images.unsplash.com/photo-1590227632180-80a3bf110871?q=80&w=2115&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover', 
      height: '100vh', 
      width: '100vw', 
      margin: 0, 
      padding: 0, 
      display: 'flex',
      justifyContent: 'center', 
      alignItems: 'center', 
    }}
  >
    <div className="login-page">
  <div className="moto">Next Generation of Stats</div> {/* Moto outside the box */}
  <div className="login-container">
    <h2>Login</h2>
    <form onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}

      <div>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
          required
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />
      </div>
      
      <button className="button" type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
        
      </button>
      <label>Already made an account?
         <a href="http://localhost:3000/register"> Press here to register</a>
        </label>
    </form>
  </div>
</div>

    </div>
  );
};

export default LoginPage;
