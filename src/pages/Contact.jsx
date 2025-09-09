import React from "react";

function Contact() {
  return (
    <div className="container py-5" style={{ backgroundColor: "#fffaf0" }}>
      <div className="row align-items-center">
        {/* Left side image */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="https://images3.alphacoders.com/205/205257.jpg"
            alt="Fashion Contact"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Right side form */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-4 text-center">
            Get in <span className="text-danger">Touch</span>
          </h2>
          <form>
            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input
                type="text"
                className="form-control rounded-pill shadow-sm"
                placeholder="Enter your name"
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control rounded-pill shadow-sm"
                placeholder="Enter your email"
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                className="form-control rounded shadow-sm"
                rows="4"
                placeholder="Type your message"
              ></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="btn btn-danger px-5 py-2 rounded-pill">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
