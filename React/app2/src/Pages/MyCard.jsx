import React from 'react'

import './Css/myCard.css'
import MyButton from '../Component/MyButton'

const MyCard = ({tittle,dec,img}) => {
    return (

        <>
            {/* <div className="product-card">
                <div className="product-image">
                    <img
                        src={img}
                        alt="Headphones"
                    />
                    <span className="discount">20% OFF</span>
                </div>
               

                <div className="product-info">
                    <h2>{tittle}</h2>
                    <p>{dec}</p>

                    <div className="rating"> <span>(120 Reviews)</span></div>

                    <div className="price">
                        ₹1,999 <del>₹2,499</del>
                    </div>

                    <button className="cart-btn">
                        Add to Cart
                    </button>
                </div>
            </div> */}


        </>

    )
}

export default MyCard