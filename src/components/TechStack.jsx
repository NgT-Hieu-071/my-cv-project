import React from 'react';
import { FaReact, FaLaravel, FaNodeJs, FaDocker, FaGitAlt } from 'react-icons/fa';
import { SiMysql, SiFirebase, SiTailwindcss, SiJavascript, SiTypescript } from 'react-icons/si';
import './TechStack.css';

const TechStack = () => {
  const techs = [
    { name: "React", icon: <FaReact color="#61DAFB" /> },
    { name: "Laravel", icon: <FaLaravel color="#FF2D20" /> },
    { name: "Node.js", icon: <FaNodeJs color="#339933" /> },
    { name: "MySQL", icon: <SiMysql color="#00758F" /> },
    { name: "Firebase", icon: <SiFirebase color="#FFCA28" /> },
    { name: "Tailwind", icon: <SiTailwindcss color="#06B6D4" /> },
    { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
    { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
    { name: "Git", icon: <FaGitAlt color="#F05032" /> },
    { name: "Docker", icon: <FaDocker color="#2496ED" /> },
  ];

  return (
    <div className="tech-section">
      
      <div className="tech-grid">
        {techs.map((item, index) => (
          <div key={index} className="tech-card">
            <div className="tech-icon">{item.icon}</div>
            <span className="tech-name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;