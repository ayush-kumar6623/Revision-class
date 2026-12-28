
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Header.css";

const Header=()=> {

const navigate=useNavigate()
const [isLogin,setLogin]=useState(false)

  const HandleLogin=()=>{
    navigate('/login')

  }




  return (

    <>

    <header className="header">
      <div className="logo">
        <span>My</span>Website.
      </div>

      <nav >
        <NavLink to="/" >
          Home
        </NavLink>

        <NavLink to="/about" >
          About
        </NavLink>

        <NavLink to="/services" >
          Services
        </NavLink>

        <NavLink to="/contact" >
          Contact
        </NavLink>
      </nav>

    

      <button className="login-btn" onClick={HandleLogin} >Login</button>

     
    </header>

    </>
  );
}

export default Header;
