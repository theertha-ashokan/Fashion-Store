import React from "react";
import "../ParallaxSection.css";

function ParallaxSection({ image, title }) {
  return (
    <div
      className="parallax d-flex justify-content-center align-items-center"
      style={{ backgroundImage: `url(${image})` }}
    >
      <h1 className="text-white fw-bold">{title}</h1>
    </div>
  );
}

export default ParallaxSection;
