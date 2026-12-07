import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="text-light" style={{background: 'linear-gradient(135deg, #0b1c3e, #0d2456 50%, #0a1832)'}}>

      {/* Main Footer */}
      <div className="container py-5">
        <div className="row">

          {/* About DUCAT */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h3 className="fw-bold text-warning">
              DUCAT
            </h3>

            <p className="text-white mt-3">
              DUCAT is a leading IT training institute providing
              industry-oriented courses and professional training
              to help students build successful careers in technology.
            </p>

            <div className="mt-4">
              <button className="btn me-2">
                <a style={{fontSize: '2rem',color: '#fc0'}} href="https://www.facebook.com/ducatEducation"><FaFacebookF/></a>
              </button>

              <button className="btn me-2">
                <a style={{fontSize: '2rem',color: '#fc0'}} href="https://www.instagram.com/ducateducation"><FaInstagram /></a>
              </button>

              <button className="btn me-2">
                <a style={{fontSize: '2rem',color: '#fc0'}} href="https://www.linkedin.com/company/ducateducation"><FaLinkedinIn /></a>
              </button>

              <button className="btn">
                <a style={{fontSize: '2rem',color: '#fc0'}} href="https://www.youtube.com/@DucatIndiatraining"><FaYoutube /></a>
              </button>
            
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-4 text-warning">
              Quick Links
            </h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  Home
                </a>
              </li>

              <li className="mb-2">
                <a href="/about" className="text-white text-decoration-none">
                  About Us
                </a>
              </li>

              <li className="mb-2">
                <a href="/courses" className="text-white text-decoration-none">
                  Courses
                </a>
              </li>

              <li className="mb-2">
                <a href="/placement" className="text-white text-decoration-none">
                  Placements
                </a>
              </li>

              <li>
                <a href="/contact" className="text-white text-decoration-none">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="fw-bold mb-4 text-warning">
              Popular Courses
            </h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">
                  Full Stack Development
                </a>
              </li>

              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">
                  Java Development
                </a>
              </li>

              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">
                  Python Development
                </a>
              </li>

              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">
                  Data Science
                </a>
              </li>

              <li>
                <a href="#" className="text-white text-decoration-none">
                  Digital Marketing
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5 className="fw-bold mb-4 text-warning">
              Contact Us
            </h5>

            <p className="text-white">
              📍 Noida, Uttar Pradesh
            </p>

            <p className="text-white">
              📞 +91 98765 43210
            </p>

            <p className="text-white">
              ✉ info@ducatindia.com
            </p>

          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-top border-secondary">

        <div className="container py-3">

          <div className="row align-items-center">

            <div className="col-xxl-7 col-md-6 text-center text-md-start">
              <small className="text-white">
                © 2026 DUCAT. All Rights Reserved.
              </small>
            </div>

            <div className=" col-xxl-5 col-md-6 text-center text-md-end mt-2 mt-md-0">

              <a
                href="#"
                className="text-white text-decoration-none me-3"
              >
                Privacy Policy
              </a>

              <a href="#"className="text-white">Terms & Conditions</a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;

