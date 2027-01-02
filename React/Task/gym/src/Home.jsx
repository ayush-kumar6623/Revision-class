import React from 'react'
import './home.css'

const Home = () => {
  return (
    <>
    
    <div className="home-text">
        <h3>TRANSFORM YOUR</h3>
        <h3>BODY AND MIND.START</h3>
        <h3>YOUR FITNESS JOURNEY</h3>
        <h3>NOW.</h3>
        <p>Acme fit-Presonalized workouts,Expert Guidance,</p>
        <p>Supportive Community</p>
    <div className="hero-btns">
        <button className='btn-free-trail'>Start Your Free Trial</button>
        <button className='btn-membership'>Get Your Membership Now</button>
    </div>
    <div className="hero-image-rating">
        <img src="/men1.webp" alt="" />
        <img src="/girl1.webp" alt="" />
        <img src="/girl2.webp" alt="" />
        <div className="rating">⭐⭐⭐⭐⭐</div>
        <div className="reviews">
            <p>1000+ reviews by professionals</p>
        </div>
    </div>
    </div>

    <div className="home-image">
        <img src="/gym1.webp" alt="" />
        <img src="/gym2.webp" alt="" />
        <img src="/gym3.webp" alt="" />
    </div>


    </>
  )
}

export default Home
