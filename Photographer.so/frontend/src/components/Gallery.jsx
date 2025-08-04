import React from "react";
import img1 from "../assets/AR_Wedding-044.webp";
import img2 from "../assets/AV-wed15.jpeg";
import img3 from "../assets/weddingkiss.jpeg";
import img4 from "../assets/wedding-picture.jpeg";
import img5 from "../assets/gettyimage.jpg";
import "./gallery.css"; // Import CSS

const images = [img1, img2, img3, img4, img5];

const Gallery = () => {
  return (
    <div className="gallery-container">
      {images.map((img, index) => (
        <div key={index} className="gallery-item">
          <img src={img} alt={`Gallery ${index}`} />
        </div>
      ))}
    </div>
  );
};

export default Gallery;
