import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false); // Loading state for button

  const navigate = useNavigate();

  const handleSignup = async () => {  // 👈 'async' add kiya
    // Validation - same rakha
    if (!name || !email || !password || !phone) {
      alert("All fields are required");
      return;
    }

    setLoading(true); // Button disable karne ke liye

    try {
      // 🔥 API CALL TO BACKEND
      const response = await fetch('http://localhost:8000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, phone }) // Data bhejo
      });

      const data = await response.json();

      if (response.ok) {
        // Success - 200 status code
        alert("✅ Signup successful!");
        navigate("/login"); // Redirect to login
      } else {
        // Error - 400, 401, etc.
        alert("❌ " + (data.detail || "Signup failed"));
      }
    } catch (error) {
      // Network error - server down
      alert("❌ Cannot connect to server. Make sure backend is running.");
      console.error("Error:", error);
    } finally {
      setLoading(false); // Button wapas enable karo
    }
  };

  return (
    <div className="auth-box">
      <h2>Signup</h2>

      <input 
        placeholder="Name" 
        value={name}
        onChange={e => setName(e.target.value)} 
        disabled={loading} // Loading mein disable
      />
      
      <input 
        placeholder="Email" 
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)} 
        disabled={loading}
      />
      
      <input 
        placeholder="Password" 
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)} 
        disabled={loading}
      />
      
      <input 
        placeholder="Phone" 
        value={phone}
        onChange={e => setPhone(e.target.value)} 
        disabled={loading}
      />

      <button 
        onClick={handleSignup}
        disabled={loading} // Loading mein button disable
      >
        {loading ? "Signing up..." : "Signup"}
      </button>
    </div>
  );
};

export default Signup;