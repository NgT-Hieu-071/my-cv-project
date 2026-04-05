import React from 'react';
import './Footer.css';
import { FaFacebook, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="social-links">
            {/* Bạn có thể thay link thật của bạn vào href */}
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon"><FaFacebook /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon"><FaGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon"><FaLinkedin /></a>
            <a href="mailto:hieu.nguyen@example.com" className="social-icon"><FaEnvelope /></a>
        </div>
        <p className="copyright">
          &copy; {currentYear} <strong>Nguyễn Thái Hiếu</strong>. All rights reserved.
        </p>
        <p className="sub-text">
          Designed & Built with ReactJS
        </p>
      </div>
    </footer>
  );
};

export default Footer; 