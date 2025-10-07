import React from "react";
import "./Footer.css"; // Create a CSS file for styling

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Brand Section */}
        <div className="footer-brand">
          <h2>AI Resume & Interview Assistant</h2>
          <p>
            Smarter job applications with AI-powered resume optimization
            and interview preparation.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/resume">Resume Optimizer</a></li>
            <li><a href="/interview">Mock Interview</a></li>
            <li><a href="/jobs">Job Matching</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-resources">
          <h4>Resources</h4>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/guides">Career Guides</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/support">Support</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>Email: support@airesume.com</p>
          <p>Phone: +91 98765 43210</p>
          <div className="footer-socials">
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} AI Resume & Interview Assistant. All rights reserved.</p>
      </div>
    </footer>
  );
}
