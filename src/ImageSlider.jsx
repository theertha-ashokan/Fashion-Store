import React from "react";

function ImageSlider() {
  return (
    <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            src="https://picsum.photos/id/1018/1200/500"
            className="d-block w-100"
            alt="slide1"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://picsum.photos/id/1024/1200/500"
            className="d-block w-100"
            alt="slide2"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://picsum.photos/id/1035/1200/500"
            className="d-block w-100"
            alt="slide3"
          />
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default ImageSlider;
