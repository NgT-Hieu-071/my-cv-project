import React from 'react';
import './Header.css';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
// --- THÊM DÒNG NÀY ĐỂ GỌI HIỆU ỨNG ---
import { TypeAnimation } from 'react-type-animation';

const Header = ({ userData, profileImage }) => {
  return (
    <header className="header-wrapper">
      <div className="image-container">
        <img src={profileImage} alt="Profile" className="profile-img" />
      </div>

      <div className="info-container">
        <h1 className="name">{userData.name}</h1>
        
        {/* --- KHUNG TERMINAL HACKER CHO CHỨC DANH --- */}
        <div className="terminal-title">
          <span className="prompt-icon">{'>'}</span>
          <TypeAnimation
            sequence={[
              // Dòng 1: Chức danh gốc của bạn
              userData.title, 
              2000, // Dừng 2 giây
              // Dòng 2: Chuyên môn 1
              'Front-End Specialist (ReactJS)', 
              1500,
              // Dòng 3: Chuyên môn 2
              'Back-End Developer (Laravel)', 
              1500,
              // Dòng 4: Thêm chút cá tính
              'Building the Future of Web', 
              2000
            ]}
            wrapper="span"
            speed={50} // Tốc độ gõ phím (càng nhỏ càng nhanh)
            className="typing-text"
            repeat={Infinity} // Lặp lại mãi mãi
          />
        </div>
      </div>

      <div className="contact-card">
        <div className="contact-item"><FaEnvelope /> <span>{userData.contact.email}</span></div>
        <div className="contact-item"><FaPhone /> <span>{userData.contact.phone}</span></div>
        <div className="contact-item"><FaMapMarkerAlt /> <span>{userData.contact.location}</span></div>
      </div>
    </header>
  );
};

export default Header;