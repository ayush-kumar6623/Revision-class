
import React, { useEffect, useState } from 'react';
import Header from '../Components/Header'
import { FaSearch, FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";
import "./Css/Home.css"

// Icons
import { TbTruckDelivery } from "react-icons/tb";
import { RiSecurePaymentFill } from "react-icons/ri";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { SiCodefresh } from "react-icons/si";
import CategoryCard from '../Components/CategoryCard';
import axios from 'axios'
import ProductCard from '../Components/ProductCard';



const Home = () => {

  const [categories, setCategories] = useState([]);
  const [slide, setSlide] = useState(0);
  const [products,setProducts]=useState([])

  const nextSlide = () => {
    setSlide((prev) => (prev === 2 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setSlide((prev) => (prev === 0 ? 2 : prev - 1));
  };

  const handleSubmit = () => {
    alert('Shop Now clicked');
  };

  const fetchCategory = async () => {
    try {
      const res = await axios.get('public/categries.json')
      console.log(res);
      setCategories(res.data)

    } catch (error) {
      console.log(error);


    }
  }
  const fetchProducts = async () => {
    try {
      const res = await axios.get('public/Products.json')
      console.log(res);
      setCategories(res.data)

    } catch (error) {
      console.log(error);


    }
  }
  useEffect(() => {
    fetchCategory()
    fetchProducts()
  }, [])
  return (
    <>
      <Header />

      {slide === 0 && (
        <div className="slider">
          <button className="side-button" onClick={prevSlide}><FaChevronCircleLeft /></button>
          <div className="slider1-text">
            <span>Welcome To Flower</span>
            <h1>Fresh Flowers</h1>
            <h1>For <span>Special</span> Moments</h1>
            <p>Express Your Love, Celebrate Life and Spread Happiness</p>
            <p>With Our Beautiful Flowers.</p>
            <button onClick={handleSubmit}>Shop Now</button>
          </div>
          <button className="side-button" onClick={nextSlide}><FaChevronCircleRight /></button>
        </div>
      )}
      {slide === 1 && (
        <div className="silder-2">
          <button className="side-button" onClick={prevSlide}><FaChevronCircleLeft /></button>
          <div className="slider2-content">
            <span className="slider2-span">Beautiful Flowers</span>
            <h1 className="slider2-heading">Make Your Moments Special</h1>
            <h2 className="slider2-subheading">With Fresh & Beautiful Flowers</h2>
            <p className="slider2-para">Send beautiful flowers to your loved ones. Make every occasion memorable with our fresh flowers.</p>
            <button className="slider2-btn" onClick={handleSubmit}>Shop Now</button>
          </div>
          <button className="side-button" onClick={nextSlide}><FaChevronCircleRight /></button>
        </div>
      )}
      {slide === 2 && (
        <div className="silder-3">
          <button className="side-button" onClick={prevSlide}><FaChevronCircleLeft /></button>
          <div className="slider3-content">
            <span className="slider3-span">Special Flower Collection</span>
            <h1 className="slider3-heading">Flowers For Every Occasion</h1>
            <h2 className="slider3-subheading">Spread Love & Happiness</h2>
            <p className="slider3-para">Celebrate birthdays, anniversaries and special days with our beautiful flower bouquets.</p>
            <button className="slider3-btn" onClick={handleSubmit}>Explore Collection</button>
          </div>
          <button className="side-button" onClick={nextSlide}><FaChevronCircleRight /></button>
        </div>
      )}


      {/* Hero End */}

      <div className="hero-feature-outer">

        <div className="hero-feature-box">
          <div className="hero-features-icons">
            <TbTruckDelivery size={60} />
          </div>
          <div className="hero-features-text">
            <h3>Free Shipping</h3>
            <p>On Order Above ₹999</p>
          </div>
        </div>

        <div className="line"></div>

        <div className="hero-feature-box">
          <div className="hero-features-icons">
            <RiSecurePaymentFill size={60} />
          </div>
          <div className="hero-features-text">
            <h3>Secure Payment</h3>
            <p>100% secure and safe</p>
          </div>
        </div>

        <div className="line"></div>
        <div className="hero-feature-box">
          <div className="hero-features-icons">
            <TfiHeadphoneAlt size={60} />
          </div>
          <div className="hero-features-text">
            <h3>24/7 Support</h3>
            <p>Always Here to help </p>
          </div>
        </div>
        <div className="line"></div>
        <div className="hero-feature-box">
          <div className="hero-features-icons">
            <SiCodefresh size={60} />
          </div>
          <div className="hero-features-text">
            <h3>Fresh Flowers</h3>
            <p>Direct From nature</p>
          </div>
        </div>
      </div>




      {/* Category start */}

      <div className="category-header">
        <h1>Shop by Category</h1>
        <p>Find the Perfect flowers for every occasion</p>
      </div>


      <div className="category-card-container">
        {categories.slice(0, 5).map((data) => (
          <CategoryCard
            key={data._id}
            title={data.categoryName}
            image={data.image}
            slug={data.slug}
          />
        ))}
      </div>

      {/* Category end */}



      {/* Best seller product start */}
      <div className="category-header">
        <h1>Best Seller</h1>
        <p>Find the perfect flowers</p>
      </div>

      <div className="best-seller-outer">
        products.slice(0,5).map((data,i)=>(
          <ProductCard title={data.productName} price={products.price}/>
        ))
      </div>
      {/* Best seller product end */}

    </>
  )
}

export default Home