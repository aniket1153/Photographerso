// Banner.js
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import "./banner.css"; // Importing the custom CSS file

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="banner">
      {/* Left Side */}
      <div className="left-side">
        <img className="banner-img" src={assets.appointment_img} alt="Banner" />
      </div>

      {/* Right Side */}
      <div className="right-side">
        <div className="heading">
          <p>Be a part of</p>
          <p className="mt-4">Photographers.so</p>
        </div>
        <button
          onClick={() => {
            navigate("/login");
            scrollTo(0, 0);
          }}
          className="create-account-button"
        >
          Create account
        </button>
      </div>
    </div>
  );
};

export default Banner;
