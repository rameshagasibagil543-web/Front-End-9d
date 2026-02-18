import React from "react";
import "../index.css";

function Footer() {
  return (
    <div className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h3>Food App</h3>
          <p>
            Food App is a simple online food ordering platform.
            We deliver fresh and tasty food to your doorstep.
          </p>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li>About Us</li>
            <li>Our Team</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Help</h3>
          <ul>
            <li>Customer Support</li>
            <li>FAQs</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@foodapp.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Belgaum, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Food App. All rights reserved.</p>
      </div>

    </div>
  );
}

export default Footer;
