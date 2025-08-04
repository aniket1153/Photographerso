// Header.js
import React from "react";
import { assets } from "../assets/assets";
import "./header.css"; // Import the custom CSS file

const Header = () => {
  return (
    <div className="header">
      {/* --------- Header Left --------- */}
      <div className="header-left">
        <p className="header-title">Find Photographer in Clicks</p>

        <p className="header-description">
          It's never been so easy to navigate through hundreds of profiles of
          photographers, navigate, delve into their art and find a perfect fit.
        </p>

        <div>
          <a href="#speciality" className="explore-btn">
            Explore <img src={assets.arrow_icon} alt="Arrow Icon" />
          </a>
        </div>

        <div>
          <img className="header-img" src={assets.header_img} alt="Header" />
        </div>
      </div>

      {/* --------- Header Right --------- */}
    </div>
  );
};

export default Header;
