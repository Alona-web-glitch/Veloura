import React from "react";
import "../css/Footer.css";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          <h1 className="footer-logo">Veloura</h1>
          <p className="footer-tagline">FROM STYLE TO CONFIDENCE</p>
        </div>

        <div className="footer-center">
          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="">Home</a>
            <a href="">Collections</a>
            <a href="">About Us</a>
            <a href="">Latest Trends</a>
            <a href="">Contact</a>
          </div>

          <div className="footer-column">
            <h3>Customer Care</h3>
            <a href="">Shipping Info</a>
            <a href="">Return Policy</a>
            <a href="">Terms & Conditions</a>
            <a href="">Privacy Policy</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Connect With Us</h3>
            <p>Email: veloura@gmail.com</p>
            <p>Phone: +91 98765 43210</p>

            <div className="footer-social">
              <FaFacebook />
              <FaInstagram />
              <FaTwitter />
            </div>
          </div>

          <div className="footer-column footer-newsletter">
            <h3>Newsletter Signup</h3>

            <p>
              Stay updated with the latest fashion trends, collections and
              exclusive offers.
            </p>

            <div className="footer-newsletter-box">
              <input type="email" placeholder="Enter your email" />
              <button>Submit</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Veloura. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
