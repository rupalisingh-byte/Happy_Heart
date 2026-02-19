
import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  console.log("Stored users:", users);
  console.log("Input:", email, password);
  
  const userFound = users.find(
    (user) => user.email === email && user.password === password
  );

  console.log("Found:", userFound);

  if (userFound) {
    alert("Login successful!");
     window.location.href = "/";
  } else {
    alert("Invalid email or password!");
  }
};


  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
