import React from 'react';
import './ContentSection.css';

export const SkillsSection = ({ skills }) => {
  // Giả lập % cho đẹp (bạn có thể tùy chỉnh)
  const getRandomPercent = () => Math.floor(Math.random() * (95 - 70 + 1)) + 70;

  return (
    <div className="card-section p-4">
      
      <div className="row g-3">
        {skills.map((skill, index) => (
          <div key={index} className="col-md-6">
            <div className="d-flex justify-content-between mb-1">
              <span className="fw-bold text-white">{skill}</span>
              <span className="text-info">{getRandomPercent()}%</span>
            </div>
            <div className="progress" style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.1)' }}>
              <div 
                className={`progress-bar bg-gradient-${index % 4}`} 
                role="progressbar" 
                style={{ width: `${getRandomPercent()}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProjectsSection = ({ projects }) => {
    return (
      <div className="card-section p-0 bg-transparent shadow-none">
        
        <div className="row g-4">
            {projects.map((proj, index) => (
                <div key={index} className="col-12">
                    <div className="card h-100 glass-card border-0 text-white">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <div className="icon-box me-3">🚀</div>
                                <div>
                                    <h5 className="card-title mb-0 fw-bold text-info">{proj.name}</h5>
                                    <small className="text-muted">{proj.tech}</small>
                                </div>
                            </div>
                            <p className="card-text text-white-50">{proj.desc}</p>
                            <button className="btn btn-sm btn-outline-info mt-2">Xem chi tiết</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    );
};