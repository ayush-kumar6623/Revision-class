import React from 'react';
import './CSS/header.css';
import '../Pages/CSS/Home.css';

import { FaGithub } from "react-icons/fa";
import { FaArrowRight, FaLinkedinIn } from "react-icons/fa6";
import { IoMdDownload } from "react-icons/io";
import { CiTwitter } from "react-icons/ci";

const Header = ({ name }) => {

  return (
    <div className='container'>

      <div className="header-outer">
        <div className="header-text">
          <h3>Portfolio</h3>
        </div>

        <div className="header-nav">
          <ul>
            <li><a href="">About</a></li>
            <li><a href="">Projects</a></li>
            <li><a href="">Contact</a></li>
          </ul>
        </div>

        <div className="header-btns">
          <FaGithub size={20} />
          <button>Get in touch</button>
        </div>
      </div>
{/* profile */}

      <div className="profile-outer">
        <div className="profile-inner">

          <div className="inner-image">
            <img src="/avtar.png" alt="" />
          </div>

          <div className="inner-text">
            <p>AVAILABLE FOR PROJECT</p>
            <h3>HI, I'M {name}</h3>
            <span>
              I build beautiful, and high-performance web application
            </span>
            <span>
              using modern technologies. Passionate about UI/UX
            </span>
          </div>

          <div className="inner-btns">
            <button className='my-work'>
              View my Work <FaArrowRight />
            </button>

            <button className='cv-btns'>
              Download CV <IoMdDownload />
            </button>
          </div>

          <div className="inner-icons">
            <FaGithub />
            <CiTwitter />
            <FaLinkedinIn />
          </div>

        </div>
      </div>

    </div>
  );
};

export default Header;