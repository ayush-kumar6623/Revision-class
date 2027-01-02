import React from 'react'
import './CSS/Hero.css'
import Card from '../Card'
const Hero = () => {
    const handleClick=()=>{
        alert('SignUp Please')
}
    return (
        <>

            <div className="hero-outer">
                <div className="hero-text">
                    <h2>Get Your New Book</h2>
                    <h2>With the Best Price</h2>
                    <p>You can Find any kind of book with the</p>
                    <p>with the best price. Join us for a special offer</p>
                    <div className="hero-text-btn">

                    <button onClick={handleClick} >Explore Now</button>
                    </div>
                </div>
                <div className="hero-image">
                    <img src="/tree-book.png" alt="" />
                </div>
            </div>

            <div className="books-text">
                <h3>Recommended for You </h3>
            </div>

            <Card />

        </>
    )
}

export default Hero
