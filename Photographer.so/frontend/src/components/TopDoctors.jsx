// TopDoctors.js
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "./topDoctors.css"; // Import the custom CSS file

const TopDoctors = () => {
  const navigate = useNavigate();
  const { photographers } = useContext(AppContext);

  return (
    <div className="top-doctors">
      <h1>Top Photographers to Book</h1>
      <p className="description">
        Simply browse through our extensive list of trusted doctors.
      </p>
      <div className="doctor-grid">
        {photographers.slice(0, 10).map((item, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              scrollTo(0, 0);
            }}
            className="doctor-item"
            key={index}
          >
            <img className="doctor-img" src={item.image} alt={item.name} />
            <div className="doctor-details">
              <div
                className={`availability ${
                  item.available ? "available" : "not-available"
                }`}
              >
                <p
                  className={`status-indicator ${
                    item.available ? "bg-green-500" : "bg-gray-500"
                  }`}
                ></p>
                <p>{item.available ? "Available" : "Not Available"}</p>
              </div>
              <p className="doctor-name">{item.name}</p>
              <p className="doctor-specialty">{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          navigate("/doctors");
          scrollTo(0, 0);
        }}
        className="more-button"
      >
        more
      </button>
    </div>
  );
};

export default TopDoctors;
