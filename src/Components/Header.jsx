import React, { useState } from "react";
import "./food.css";
import logo from "../Images/logo.png";
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import Signup from "../Page/signup";
import Login from "../Page/login"


const Header = ({handleLogin,handleSignup}) => {

const [showAuth, setShowAuth] = useState(false);
const [isLogin, setIsLogin] = useState(true);


   const navigate = useNavigate();

  const handleButtonClick = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  localStorage.setItem("isLoggedIn", "true");
  console.log(isLoggedIn)

  if (isLoggedIn === "true") {
    navigate("/Cart");
    console.log(isLoggedIn)
  } else {
    alert("Please login to access cart");
    setShowAuth(true);
    setIsLogin(true);
  }
  localStorage.setItem("isLoggedIn", "true");

    
  }
  return (
    <>
    <header className="header">

       <div className="logo-container">
  <div className="navBar">
    <Link to="/">
      <img src={logo} alt="logo" className="logo" />
      <h1>HappyHeart</h1>
    </Link>
    
  </div>
   {/* <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link> */}
   <div className="right-section">   
 <span onClick={() => { setShowAuth(true); setIsLogin(true); }} style={{cursor:"pointer"}}>
  Login
</span>

<span onClick={() => { setShowAuth(true); setIsLogin(false); }} style={{cursor:"pointer"}}>
  Signup
</span>
    
  <div className="cart" onClick={handleButtonClick}>
    <h1>Cart</h1>
  </div>
 
</div>
    {showAuth && (
  <div className="auth-modal">
    <div className="auth-box">
      <span className="close-btn" onClick={() => setShowAuth(false)}>✖</span>

      {isLogin ? (
        <>
         <Login/>

          <p>
            Not registered?{" "}
            <span onClick={() => setIsLogin(false)} className="auth-link">
              Signup
            </span>
          </p>
        </>
      ) : (
        <>
          <Signup/>


          <p>
            Already have account?{" "}
            <span onClick={() => setIsLogin(true)} className="auth-link">
              Login
            </span>

          </p>
        </>
      
      )}
      
    </div>
  </div>

)}
</div>  

    </header>
    </>
  );
};

export default Header;
