import React from 'react'
// css
import './CSS/Header.css'

// icons 
import { CiGift } from "react-icons/ci";
import { GiCottonFlower } from "react-icons/gi";
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <>
      {/* Headder top  */}
      <div className="header-top">
        <p><CiGift /> Free Shopping on Orders Above </p>
        <p><GiCottonFlower />Fresh Flowers . Happy Moment</p>
      </div>

      {/* header main */}
    <div className="header-router">
      <div className="header-logo">
        <img src="/Images/flowser-logo.jpg" alt="image" className='header-logo-image' />
      </div>
      <div className="header-menu">
        <ul>
          <li><NavLink to='/' className={({isActive})=>isActive? 'navLink active' : 'navLink'} >Home</NavLink></li>
          <li><NavLink to='/about' className={({isActive})=>isActive? 'navLink active' : 'navLink'} >About</NavLink></li>
          <li><NavLink to='/contact' className={({isActive})=>isActive? 'navLink active' : 'navLink'} >Contact</NavLink></li>
          <li><NavLink to='/gallery' className={({isActive})=>isActive? 'navLink active' : 'navLink'} >Gallery</NavLink></li>
          <li><NavLink to='/service' className={({isActive})=>isActive? 'navLink active' : 'navLink'} >Service</NavLink></li>
        </ul>
      </div>
      <div className="header-right">
        <div className="search-outer">
          <input type="text" />
        </div>

      </div>
    </div>
    </>
  )
}

export default Header