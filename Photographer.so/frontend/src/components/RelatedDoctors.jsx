// RelatedDoctors.js
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "./relatedDoctors.css"; // Import the custom CSS file

const RelatedDoctors = ({ speciality, photographerId }) => {
  const navigate = useNavigate();
  const { photographers } = useContext(AppContext);

  const [relPhotographer, setRelPhotographer] = useState([]);

  useEffect(() => {
    if (photographers.length > 0 && speciality) {
      const photographersData = photographers.filter(
        (photographer) =>
          photographer.speciality === speciality &&
          photographer._id !== photographerId
      );
      setRelPhotographer(photographersData);
    }
  }, [photographers, speciality, photographerId]);

  return (
    <div className="related-doctors">
      <h1>Related Doctors</h1>
      <p className="description">
        Simply browse through our extensive list of trusted doctors.
      </p>
      <div className="doctor-grid">
        {relPhotographer.map((item, index) => (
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
    </div>
  );
};

export default RelatedDoctors;
