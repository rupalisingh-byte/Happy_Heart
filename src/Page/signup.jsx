import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const navigate = useNavigate();

  const handleSignup = () => {
    if (!name || !email || !password || !phone) {
      alert("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExists = users.find(u => u.email === email);

    if (alreadyExists) {
      alert("User already exists");
      return;
    }

    const newUser = { name, email, password, phone };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful");
    navigate("/login");
  };

  return (
    <div className="auth-box">
      <h2>Signup</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
      <input placeholder="Phone" onChange={e => setPhone(e.target.value)} />

      <button onClick={handleSignup}>Signup</button>
    </div>
  );
};

export default Signup;
