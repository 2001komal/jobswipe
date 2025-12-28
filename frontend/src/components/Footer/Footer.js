import React from 'react';
import './Footer.css'; 
// Note: Icon usage relies on Font Awesome being set up (as discussed earlier)

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content-container">
        
        {/* === Column 1: Logo and Tagline === */}
        <div className="footer-col brand-info">
         <h2 className="footer-logo">
  <span className="job">Job</span>
  <span className="vibes">Vibes</span>
</h2>
          <p className="footer-tagline">
            Your one-stop solution for a smarter and faster job hunt. Find your dream job with a single tap.
          </p>
          
          {/* Social Icons */}
          <div className="social-icons">
            <a href="https://facebook.com" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="https://twitter.com" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
            <a href="https://instagram.com" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
          </div>
        </div>

        {/* === Column 2: Quick Links === */}
        <div className="footer-col">
          <h3 className="col-title">QUICK LINKS</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#jobs">Jobs</a></li>
            <li><a href="#post">Post a Job</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* === Column 3: Support === */}
        <div className="footer-col">
          <h3 className="col-title">SUPPORT</h3>
          <ul className="footer-links">
            <li><a href="#faqs">FAQs</a></li>
            <li><a href="#privacy">Privacy / Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#help">Help Center</a></li>
          </ul>
        </div>

        {/* === Column 4: Contact Us === */}
        <div className="footer-col">
          <h3 className="col-title">CONTACT US</h3>
          <div className="contact-details">
            <p>123, JobVibes Street,<br/>
             Jaipur, Rajasthan, India</p>
            <p>Email: <a href="mailto:info@jobvibes.com">info@jobvibes.com</a></p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
        
      </div>

      {/* --- Copyright Section --- */}
      <div className="footer-copyright">
        &copy; 2024 JobVibes. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;