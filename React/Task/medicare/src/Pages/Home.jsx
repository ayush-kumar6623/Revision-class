import React from 'react'
import './CSS/Home.css'

import { CiBookmarkCheck } from "react-icons/ci";
import { FaArrowRight } from "react-icons/fa";

const Home = () => {
     const handleClick=()=>{
        alert("Appointment Booked")
    }
  return (
    <>
    
    <div className="home-outer">
        <div className="home-text">
            <span>Welcome to MadiCare Hospital</span>
            <h3>Quality Healthcare</h3>
            <h3>at Your <span>Service</span> </h3>
            <p>We provide comprehensive medical services with state-of-the-art facillites and experienced healthcare professionals dedicated to your well-being.</p>
            <div className="home-btns">
                <button onClick={handleClick}> <CiBookmarkCheck size={20}/>Book Appointment</button>
                <button>Explore Services <FaArrowRight/> </button>
            </div>
            <div className="hero-counter">
                <div className="counter-patients">
                    500k+
                    <p>Patients Served</p>
                </div>
                <div className="counter-doctors">
                    <h3>250+</h3>
                    <p>Expert Doctors</p>
                </div>
                <div className="counter-departments">
                    <h3>25+</h3>
                    <p>Departments</p>
                </div>
            </div>
        </div>
        <div className="home-image">
            <img src="/hospital.webp" alt="" />
        </div>

    </div>

    </>
  )
}

export default Home
