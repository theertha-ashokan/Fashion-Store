import React from "react";

function About() {
  return (
    <div className="py-5" style={{ backgroundColor: "#fffaf0" }}> 
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="fw-bold">
            About <span className="text-danger">Zyra👗</span>
          </h2>
          <p className="text-muted">
            Where fashion meets elegance — discover styles that define you.
          </p>
        </div>

        <div className="row align-items-center">
          {/* Left side image */}
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
              alt="Fashion"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Right side text */}
          <div className="col-md-6">
            <h4 className="fw-semibold mb-3">Why Choose Us?</h4>
            <p>
              At <strong>Zyra</strong>, we believe fashion is more than just clothing —
              it’s a way to express who you are. Our collection blends
              <em> elegance, comfort, and modern trends</em>, bringing you outfits
              that make you feel confident and stylish every day.
            </p>
            <ul className="list-unstyled mt-3">
              <li>👗 Curated trendy collections</li>
              <li>🧵 Premium quality fabrics</li>
              <li>💎 Affordable luxury fashion</li>
              <li>🌍 Worldwide shipping</li>
            </ul>
            <button className="btn btn-danger mt-3">View Collection</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
