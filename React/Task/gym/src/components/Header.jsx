import React from 'react'
import './CSS/Header.css'
import Home from '../Home'
const Header = () => {
  return (
    <>
    
    <div className="header-outer">
        <div className="header-text">
            <h3>ACMEFIT</h3>
        </div>
        <div className="header-nav">
            <ul>
                <li><a href="">Home</a></li>
                <li><a href="">Training</a></li>
                <li><a href="">Pricing</a></li>
                <li><a href="">About Us</a></li>
                <li><a href="">Contact</a></li>
            </ul>
        </div>
        <div className="header-btn">
            <button>Get Your Membership Now</button>
        </div>
    </div>
    <Home/>
    
    </>
  )
}

export default Header
