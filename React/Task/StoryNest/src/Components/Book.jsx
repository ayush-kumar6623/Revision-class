import React from 'react'
import './CSS/Book.css'

const Book = ({ item }) => {
  const handleBuy=()=>{
    alert('Card Added')
  }
  return (
    <>
      <div className="card-outer">

        <div className="card">

          <div className="card-image">
            <img src={item.image} alt={item.title} />
          </div>
          <div className="card-content">
            <h4 className="card-title">{item.title}</h4>
            <p className="card-author">{item.author}</p>
            <span className="card-price">{item.price}</span>
            <div className="card-btn">
              <button className="buy-btn" onClick={handleBuy}>Buy Now</button>
            </div>
          </div>

        </div>

      </div>

    </>
  )
}

export default Book
