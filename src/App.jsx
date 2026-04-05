import { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { SkillsSection, ProjectsSection } from './components/ContentSection';
import TechStack from './components/TechStack';
import Footer from './components/Footer';
import './App.css'; 
import defaultAvatar from './assets/avatar.jpg'; 
import { FaTimes, FaEnvelope, FaPaperPlane, FaCheckCircle, FaMoon, FaSun, FaGlobe } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { resources } from './translations';
import ParticleBackground from './components/ParticleBackground';
import ScrollZoom from './components/ScrollZoom';

function App() {
  const [profileImage, setProfileImage] = useState(defaultAvatar);
  const [activeSection, setActiveSection] = useState('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'vi');

  const form = useRef();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  const t = resources[lang];

  const user = {
    name: "NGUYỄN THÁI HIẾU",
    title: t.user.title,
    contact: {
      email: "hieuqntc76@gmail.com",
      phone: "0382669161",
      location: "TP. Hồ Chí Minh"
    },
    skills: ["Front-End Development", "Back-End Development", "Database Management", "UI/UX Design", "Teamwork"],
    projects: t.user.projects 
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'education'];
      const scrollPosition = window.scrollY + 150;
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_jekazap', 'template_ubhlqtz', form.current, 'XlEp9FZbY-BghqXHq')
      .then((result) => {
          setShowSuccess(true);    
          e.target.reset();        
          setIsContactOpen(false); 
          setTimeout(() => { setShowSuccess(false); }, 3000);
      }, (error) => {
          alert("Gửi thất bại: " + error.text);
      });
  };

  return (
    <div className="app-container">
      <ParticleBackground />
      <Sidebar 
        activeSection={activeSection} 
        scrollToSection={scrollToSection}
        toggleSettings={() => setIsSettingsOpen(true)}
        toggleChat={() => setIsContactOpen(!isContactOpen)}
        labels={t.sidebar}
      />

      {isSettingsOpen && (
        <div className="modal-overlay">
          <div className="modal-content settings-modal">
            <button className="close-btn" onClick={() => setIsSettingsOpen(false)}><FaTimes /></button>
            
            <h2 style={{color: 'var(--accent-color)', marginBottom: '20px'}}>{t.settings.title}</h2>
            
            <div className="setting-row">
              <div className="setting-label"><FaMoon /> {t.settings.theme}</div>
              <div className="toggle-group">
                 <button 
                    className={`toggle-btn ${theme === 'dark' ? 'active' : ''}`}
                    onClick={() => setTheme('dark')}
                 >
                   Dark
                 </button>
                 <button 
                    className={`toggle-btn ${theme === 'light' ? 'active' : ''}`}
                    onClick={() => setTheme('light')}
                 >
                   Light
                 </button>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-label"><FaGlobe /> {t.settings.language}</div>
              <div className="toggle-group">
                 <button 
                    className={`toggle-btn ${lang === 'vi' ? 'active' : ''}`}
                    onClick={() => setLang('vi')}
                 >
                   Tiếng Việt
                 </button>
                 <button 
                    className={`toggle-btn ${lang === 'en' ? 'active' : ''}`}
                    onClick={() => setLang('en')}
                 >
                   English
                 </button>
              </div>
            </div>

            <button 
              style={{marginTop: '30px', padding: '10px 20px', width: '100%', background: 'var(--accent-color)', border: 'none', color: 'white', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'}} 
              onClick={() => setIsSettingsOpen(false)}
            >
              {t.settings.close}
            </button>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal-content success-modal">
            <FaCheckCircle className="success-icon" />
            <h2 style={{color: '#22c55e', margin: '10px 0'}}>Success!</h2>
            <p>Email sent successfully / Gửi thành công.</p>
            <button className="close-success-btn" onClick={() => setShowSuccess(false)}>OK</button>
          </div>
        </div>
      )}

      <div className="chat-widget">
        {isContactOpen && (
           <div className="contact-window glass-card">
             <div className="contact-header bg-gradient-primary p-3 d-flex justify-content-between align-items-center text-white fw-bold">
               <span>{t.sidebar.chat}</span>
               <FaTimes style={{cursor:'pointer'}} onClick={() => setIsContactOpen(false)} />
             </div>
             
             <form ref={form} onSubmit={sendEmail} className="p-3">
                <div className="form-floating mb-3">
                  <input type="text" className="form-control bg-transparent text-white" id="nameInput" name="user_name" placeholder="Tên" required style={{borderColor: '#475569'}} />
                  <label htmlFor="nameInput" className="text-secondary">Họ tên / Name</label>
                </div>

                <div className="form-floating mb-3">
                  <input type="email" className="form-control bg-transparent text-white" id="emailInput" name="user_email" placeholder="name@example.com" required style={{borderColor: '#475569'}} />
                  <label htmlFor="emailInput" className="text-secondary">Email address</label>
                </div>

                <div className="form-floating mb-3">
                  <textarea className="form-control bg-transparent text-white" placeholder="Tin nhắn" id="msgInput" name="message" style={{height: '100px', borderColor: '#475569'}} required></textarea>
                  <label htmlFor="msgInput" className="text-secondary">Tin nhắn / Message</label>
                </div>
                
                <button type="submit" className="btn btn-info w-100 fw-bold text-white shadow-sm">
                  {t.sidebar.chat} <FaPaperPlane className="ms-2"/>
                </button>
             </form>
           </div>
        )}
        {!isContactOpen && (
            <div className="chat-toggle-btn shadow-lg" onClick={() => setIsContactOpen(true)}><FaEnvelope /></div>
        )}
      </div>

      <main className="main-content fade-in">
        <section id="home">
          <Header userData={user} profileImage={profileImage} setProfileImage={setProfileImage} />
          <div className="tech-section" style={{marginTop: '50px', background: 'var(--bg-secondary)', padding: '40px', borderRadius: '20px'}}>
             <h3 className="section-title" style={{color: 'var(--accent-color)', textAlign: 'center', marginBottom: '30px', textTransform: 'uppercase'}}>{t.sections.techStack}</h3>
             <TechStack />
          </div>
        </section>

        <div className="content-grid">
             <section id="skills">
                <div className="card-section">
                  <h3 className="section-heading">{t.sections.skills}</h3>
                  <SkillsSection skills={user.skills} />
                </div>
             </section>

             <section id="education">
                <div className="card-section">
                  <h3 className="section-heading">{t.sections.education}</h3>
                  <div style={{color: 'var(--text-secondary)'}}>
                    <h4 style={{color: 'var(--text-primary)', fontSize: '1.1rem', margin: '0 0 5px 0'}}>{t.sections.eduSchool}</h4>
                    <p style={{margin: 0}}>{t.sections.eduMajor}</p>
                    <p style={{marginTop: '5px', color: 'var(--accent-color)'}}>{t.sections.eduLevel}</p>
                    <p style={{fontSize: '0.9rem', marginTop: '10px'}}>{t.sections.eduDesc}</p>
                  </div>
                </div>
             </section>

             <section id="projects">
                <div className="card-section">
                   <h3 className="section-heading">{t.sections.projects}</h3>
                   <ProjectsSection projects={user.projects} />
                </div>
             </section>
        </div>
        
        <Footer />
      </main>
    </div>
  )
}

export default App;