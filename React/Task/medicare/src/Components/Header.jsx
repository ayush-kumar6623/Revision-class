import React from 'react'
import { FaHospitalAlt } from "react-icons/fa";
import './CSS/Header.css'
import Home from '../Pages/Home';
const Header = () => {
    const handleClick=()=>{
        alert("Appointment Booked")
    }
  return (
    
    <>
    
    <div className="header-outer">
        <div className="header-text">
            <div className="header-logo">
                <FaHospitalAlt/>
            </div>
            <div className="header-logo-text">
                <h3>Medicare</h3>
                <p>Hospital</p>
            </div>
        </div>


        <div className="header-nav">
            <ul>
                <li><a href="">Home</a></li>
                <li><a href="">About</a></li>
                <li><a href="">Departments</a></li>
                <li><a href="">Doctors</a></li>
                <li><a href="">Services</a></li>
                <li><a href="">Blog</a></li>
                <li><a href="">Contact</a></li>
            </ul>
        </div>
        <div className="header-btns">
            <button onClick={handleClick}>Book Apportment</button>
        </div>
    </div>

<Home/> 
    </>
  )
}

export default Header
