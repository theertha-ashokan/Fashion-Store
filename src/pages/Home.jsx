import React from "react";
import "../App.css"; // for parallax styles

function Home() {
  return (
    <div>
      {/* Parallax Section 1 */}
      <div
        className="parallax d-flex justify-content-center align-items-center text-white"
        style={{ backgroundImage: "url('https://wallpapercave.com/wp/wp7101145.jpg')" }}
      >
        <h1 className="typewriter text-center bg-dark bg-opacity-50 px-3 py-2 rounded">
          Welcome to Zyra...
        </h1>
      </div>

      {/* Image Slider */}
      <div className="container-fluid my-5">
        <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            {[
              "https://shop.westside.com/_next/image?url=https:%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0266%2F6276%2F4597%2Ffiles%2F301001742RED_3_8c6ae1b1-0f88-4cbd-a001-7275467c4bbf.jpg%3Fv%3D1734103631&w=2048&q=75",
              "https://shop.westside.com/_next/image?url=https:%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0266%2F6276%2F4597%2Ffiles%2F301003118TEAL_1.jpg%3Fv%3D1734008076&w=2048&q=75",
              "https://shop.westside.com/_next/image?url=https:%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0266%2F6276%2F4597%2Ffiles%2F301000472BURGUNDY_1.jpg%3Fv%3D1734092169&w=2048&q=75",
              "https://shop.westside.com/_next/image?url=https:%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0266%2F6276%2F4597%2Ffiles%2F300997713DULLGOLD_1.jpg%3Fv%3D1732171704&w=2048&q=75",
              "https://shop.westside.com/_next/image?url=https:%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0266%2F6276%2F4597%2Ffiles%2F300998033BLACK_1.jpg%3Fv%3D1730346676&w=2048&q=75",
              "https://shop.westside.com/_next/image?url=https:%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0266%2F6276%2F4597%2Ffiles%2F300992098BURGUNDY_1.jpg%3Fv%3D1732680067&w=2048&q=75",
              "https://shop.westside.com/_next/image?url=https:%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0266%2F6276%2F4597%2Ffiles%2F301000274BLACK_1.jpg%3Fv%3D1733501695&w=2048&q=75",
            ].map((src, index) => (
              <div key={index} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                <img
                  src={src}
                  className="d-block w-100 carousel-img"
                  alt={`slide-${index}`}
                />
              </div>
            ))}
          </div>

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
      </div>

      {/* Parallax Section 2 */}
      <div
        className="parallax d-flex justify-content-center align-items-center text-white"
        style={{ backgroundImage: "url('https://wallpapercave.com/wp/wp7101145.jpg')" }}
      >
        <h1 className="fw-bold bg-dark bg-opacity-50 px-3 py-2 rounded">
          Dare to Wear
        </h1>
      </div>
    </div>
  );
}

export default Home;
