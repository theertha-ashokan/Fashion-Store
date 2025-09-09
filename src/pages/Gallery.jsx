import React from "react";
import "../App.css"; // parallax + extra styles

function Gallery() {
  return (
    <div>
      {/* Parallax  */}
     <div
  className="parallax d-flex flex-column justify-content-center align-items-center text-white"
  style={{
    backgroundImage: "url('https://wallpapers.com/images/featured/fashion-background-aa02vpfu3jchyyov.jpg')",
    height: "100vh",
    backgroundPosition: "center",
    backgroundSize: "cover",
    position: "relative",
    overflow: "hidden"
  }}
>
  {/* Gradient Overlay */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.2))"
    }}
  ></div>

  {/* Center Content */}
  <div className="text-center position-relative px-3">
    <h1 className="display-3 fw-bold mb-3" style={{
      textShadow: "2px 2px 10px rgba(0,0,0,0.7)"
    }}>
      Gallery
    </h1>
    <p className="lead mb-4" style={{
      fontSize: "1.3rem",
      textShadow: "1px 1px 6px rgba(0,0,0,0.6)"
    }}>
      Discover the elegance and style of our latest fashion collection
    </p>
    <a
      href="#collection"
      className="btn btn-outline-light btn-lg rounded-pill px-4 py-2"
      style={{
        borderWidth: "2px",
        transition: "all 0.3s ease"
      }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = "white"}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
    >
      Explore Now
    </a>
  </div>
</div>


      {/* Collection Section */}
      <div className="container py-5" style={{ backgroundColor: "#fffaf0" }}>
  <h2 className="text-center mb-5 fw-bold">
    Our <span className="text-danger">Collection</span>
  </h2>
  <div className="row g-4">
    {[
      "https://tse3.mm.bing.net/th/id/OIP.hiqsKSH3nJtD5II35UQk-gHaLG?pid=Api&P=0",
      "https://i.pinimg.com/originals/d3/99/09/d3990972659171f4699013eda62e05ce.jpg",
      "https://4.bp.blogspot.com/-md_guTNZ3Pk/TkfH8TUKv6I/AAAAAAAALkA/soewd_d8zQ8/s1600/gothic+wedding+dresses_3.jpg",
      "https://i.pinimg.com/originals/74/23/45/7423450c6971b49c30c66c7e7af094d0.jpg",
      "https://i.pinimg.com/736x/0c/98/ad/0c98ad57a8171d0dfe26cc38ac1a7960--denim-dresses-girls-denim-dress.jpg",
      "https://i.pinimg.com/originals/2c/ef/73/2cef73b8276a398c8bf7a4adeaa0834d.jpg",
      "https://i.pinimg.com/originals/c7/a5/d9/c7a5d9cf418e8d96b9f19e958841e626.jpg",
      "https://i.pinimg.com/736x/d7/52/f8/d752f8585e87ca2ade9501989583cb2c.jpg",
      "https://i.pinimg.com/originals/47/02/23/470223629fef06cd55ec6fad35cee154.jpg",
    ].map((src, i) => (
      <div key={i} className="col-md-4">
        <div className="gallery-item position-relative overflow-hidden rounded shadow">
          <img
            src={src}
            className="img-fluid gallery-img"
            alt={`gallery-${i}`}
          />
          {/* Overlay Text */}
          <div className="gallery-overlay d-flex justify-content-center align-items-center">
            <span className="fw-semibold text-white fs-5">✨ New Arrival</span>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>


      {/* Parallax Separator */}
     <div
  className="parallax d-flex flex-column justify-content-center align-items-center text-white"
  style={{
    backgroundImage: "url('https://wallpapers.com/images/featured/fashion-background-aa02vpfu3jchyyov.jpg')",
    height: "80vh",
    backgroundPosition: "center",
    backgroundSize: "cover",
    position: "relative",
    overflow: "hidden"
  }}
>
  {/* Gradient Overlay */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.2))"
    }}
  ></div>

  {/* Center Content */}
  <div className="text-center position-relative px-3">
    <h1 className="display-4 fw-bold mb-3" style={{
      textShadow: "2px 2px 10px rgba(0,0,0,0.7)",
      animation: "fadeIn 1.5s ease-in-out"
    }}>
      More Coming Soon...
    </h1>
    <p className="lead" style={{
      fontSize: "1.2rem",
      textShadow: "1px 1px 6px rgba(0,0,0,0.6)"
    }}>
      Stay tuned for our latest collection of exclusive fashion pieces
    </p>
  </div>
</div>

    </div>
  );
}

export default Gallery;
