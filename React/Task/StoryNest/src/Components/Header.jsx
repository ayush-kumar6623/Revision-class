import React from 'react'
import './CSS/Header.css'

import Hero from './Hero'

// icons
import { FaBook } from "react-icons/fa6";
const Header = () => {
        const handleClick=()=>{
        alert('SignUp Please')
}
  return (
    <div className="conatiner">
        <div className="header-outer">
            <div className="header-text">
                <FaBook size={20} />
                <h3>Story<span>Nest</span> </h3>
            </div>
            <div className="header-nav">
                <ul>
                    <li><a href="">Home</a></li>
                    <li><a href="">Categories</a></li>
                    <li><a href="">Best Seller</a></li>
                    <li><a href="">New Arrivals</a></li>
                    <li><a href="">Blog</a></li>
                </ul>
            </div>
            <div className="header-btns">
                <button onClick={handleClick} >SignUp</button>
            </div>
        </div>
        <Hero/>
    </div>
  )
}

export default Header
