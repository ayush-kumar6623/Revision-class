
import React from 'react'
import { NavLink,Link } from 'react-router-dom'
import './CSS/Header.css'

const Header = () => {
  return (
    <>
      <div className="header-router">

        <div className="logo">
          <img src="erp.webp" alt="erp image" />
          <span className="header-logo-text">ERP</span>
        </div>

        <div className="header-menu">
          <ul>
            <li><NavLink className={({isActive})=>isActive?'navLink active':'navLink'}  to="/">Home</NavLink></li>
            <li><NavLink className={({isActive})=>isActive?'navLink active':'navLink'} to="/about">About</NavLink></li>
            <li><NavLink className={({isActive})=>isActive?'navLink active':'navLink'} to="/contact">Contact</NavLink></li>
            <li><NavLink className={({isActive})=>isActive?'navLink active':'navLink'} to="/products">Products</NavLink></li>
          </ul>
          {/* <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/products">Products</Link></li>
          </ul> */}
        </div>

        <div className="header-buttons">
          <NavLink to="/login" className="login-btn">
            Login
          </NavLink>

          <NavLink to="/signup" className="signup-btn">
            Signup
          </NavLink>
        </div>

      </div>
    </>
  )
}

export default Header
