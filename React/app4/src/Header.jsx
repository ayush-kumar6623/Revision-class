
import React from "react";
import "./Header.css";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate=useNavigate()
 
  const handleLogin=()=>{
    navigate('/login')
    
  }
  return (
    <header className="navbar">
      <div className="logo">MyWebsite</div>

      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/services">Services</a>
        <a href="/contact">Contact</a>
      </nav>

      <div className="auth-buttons">
        <button className="login-btn" onClick={handleLogin} >Login</button>
      </div>
    </header>
  );
};

export default Header;
