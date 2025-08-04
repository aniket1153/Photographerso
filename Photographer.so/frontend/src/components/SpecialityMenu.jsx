// SpecialityMenu.js
import React from "react";
import { specialityData } from "../assets/assets";
import { Link } from "react-router-dom";
import "./specialityMenu.css"; // Import the custom CSS file

const SpecialityMenu = () => {
  return (
    <div id="speciality" className="speciality-menu">
      <h1>Find by Category</h1>
      <p className="description">
        Search Photographers and Book Appointment in a few clicks
      </p>
      <div className="speciality-container">
        {specialityData.map((item, index) => (
          <Link
            to={`/doctors/${item.speciality}`}
            onClick={() => scrollTo(0, 0)}
            className="speciality-item"
            key={index}
          >
            <img
              className="speciality-img"
              src={item.image}
              alt={item.speciality}
            />
            <p>{item.speciality}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SpecialityMenu;
