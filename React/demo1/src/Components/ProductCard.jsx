import React from 'react'
import './CSS/ProductCard.css'
import { FaCartPlus } from 'react-icons/fa6'

const ProductCard = () => {
  return (
    <>
    <div className="product-card-outer">
        <div className="product-card-image">
            <img src="/Images/category-roses.jpg" alt="" />
        </div>
        <div className="product-card-text">
            <h1>Red Rose Bu</h1>
            <div className="product-card-price">
                <h2>₹769</h2> <del>₹999</del>
            </div>
            <button><FaCartPlus/>Add to Card</button>
        </div>
    </div>
    </>
  )
}

export default ProductCard
