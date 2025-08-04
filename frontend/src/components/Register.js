import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import axios from "axios";
import '../styles/Register.css';


const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  
  const navigate = useNavigate(); // ✅ Hook to redirect user
  
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!username || !email || !password) {
      setError("All fields are required!");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/register/", {
        username,
        email,
        password,
      });

      console.log("Response:", response.data); // Debugging

      if (response.status === 200) {
        alert("Registration successful!");
        navigate("/login"); // ✅ Redirect to login page after successful registration
      }
    } catch (err) {
      console.error("Registration Error:", err.response ? err.response.data : err.message);
      setError(err.response?.data?.error || "Registration failed. Please try again.");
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
      backgroundSize: 'cover', // Ensures the image fully covers the div
      height: '100vh', // Full height of the viewport
      width: '100vw', // Full width of the viewport
      margin: 0, // Removes default margin
      padding: 0, // Removes default padding
      display: 'flex', // If you want to center the content
      justifyContent: 'center', // Centers content horizontally
      alignItems: 'center', // Centers content vertically
    }}
  >
    <div>
    <div className="moto">Next Generation of Stats</div> {/* Moto outside the box */}
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}
        
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <label>Already Register?
         <a href="http://localhost:3000/login"> Press here to login</a>
        </label>


      </form>
    </div>
    </div>
    </div>
  );
};

export default RegisterPage;
