import React from 'react'

import './Css/myCard.css'

const MyCard = () => {
    return (

        <>
            <div className="product-card">
                <div className="product-image">
                    <img
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
                        alt="Headphones"
                    />
                    <span className="discount">20% OFF</span>
                </div>
               

                <div className="product-info">
                    <h2>Wireless Headphones</h2>
                    <p>Premium sound with stylish design.</p>

                    <div className="rating"> <span>(120 Reviews)</span></div>

                    <div className="price">
                        ₹1,999 <del>₹2,499</del>
                    </div>

                    <button className="cart-btn">
                        Add to Cart
                    </button>
                </div>
            </div>

        </>

    )
}

export default MyCard