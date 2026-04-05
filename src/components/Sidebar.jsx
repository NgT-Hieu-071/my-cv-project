import React from 'react';
import { FaUser, FaCog, FaCode, FaFolderOpen, FaGraduationCap, FaDownload, FaHome, FaCommentDots } from 'react-icons/fa';
import './Sidebar.css';

// Thêm prop "labels" để nhận từ ngữ
const Sidebar = ({ activeSection, scrollToSection, toggleSettings, toggleChat, labels }) => {

  const getClass = (sectionName) => {
    return `menu-item ${activeSection === sectionName ? 'active' : ''}`;
  };

  return (
    <div className="sidebar">
      <div className="brand">
        <h2>PORTFOLIO</h2>
      </div>

      <div className="menu-group">
        <div className={getClass('home')} onClick={() => scrollToSection('home')}>
          <FaHome /> <span>{labels.home}</span>
        </div>
        <div className={getClass('skills')} onClick={() => scrollToSection('skills')}>
          <FaCode /> <span>{labels.skills}</span>
        </div>
        <div className={getClass('education')} onClick={() => scrollToSection('education')}>
          <FaGraduationCap /> <span>{labels.education}</span>
        </div>
        <div className={getClass('projects')} onClick={() => scrollToSection('projects')}>
          <FaFolderOpen /> <span>{labels.projects}</span>
        </div>

      </div>

      <div className="divider"></div>

      <div className="menu-group">
        <div className="menu-item" onClick={toggleSettings}>
          <FaCog /> <span>{labels.settings}</span>
        </div>
        <div className="menu-item" onClick={toggleChat}>
          <FaCommentDots /> <span>{labels.chat}</span>
        </div>
      </div>

      <div className="download-btn">
        <FaDownload />
        <span>{labels.download}</span>
      </div>
    </div>
  );
};

export default Sidebar;