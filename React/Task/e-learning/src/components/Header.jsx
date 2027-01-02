import React from 'react'
import { IoIosArrowDown } from "react-icons/io";
import './CSS/Header.css'
import Home from '../Home';
const Header = () => {
  return (
   <>
   
   <div className="header-outer">
    <div className="header-text">
        <h3>E<span>-Learning</span></h3>
        
    </div>
    <div className="header-nav">
        <ul>
            <li><a href="">Home</a></li>
            <li><a href="">Course <IoIosArrowDown/></a></li>
            <li><a href="">About Us</a></li>
            <li><a href="">Contact Us</a></li>
        </ul>
    </div>
    <div className="header-btn">
        <button>Sign in</button>
    </div>
   </div>

   <Home/>
   
   </>
  )
}

export default Header
