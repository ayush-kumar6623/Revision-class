import React from 'react'
import './home.css'
import { MdOutlineVerified } from "react-icons/md";

const Home = () => {
  return (
   <>
   <div className="home-outer">
    <div className="home-text">
        <div className="home-heading">
            <h3>Start learning & </h3>
            <h3>define your future</h3>
        </div>
        <div className="home-para">
            <p>Amet minim mollit non deserunt ullamco estfgjfdj</p>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Atque ab </p>
            <p>Amet minim mollit non deserunt ullamco estfgjfdj</p>
            {/* MdOutlineVerified colour green kr de */}
            <p><MdOutlineVerified/> skilled and experiensced coaches</p>
            <p><MdOutlineVerified/> supportive 1:1 coaching</p>
        </div>
        <div className="home-btns">
            <button className='get-started'>Get Started</button>
            <button className='learn-more'>Learn More</button>
        </div>
    </div>
    <div className="home-image">
        <img className='img1' src="/boy1.webp" alt="" />
        <img className='img2' src="/girl.webp" alt="" />
    </div>
   </div>
   

   
   </>
  )
}

export default Home
