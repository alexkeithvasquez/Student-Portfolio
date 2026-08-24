// src/pages/About.jsx
import React from 'react';

function About() {
  return (
    <div className="about-container">
      <h2 className="page-title">About Me</h2>
      <div className="about-card">
        <p className="about-bio">
          I'm a 3rd year student begginer developer at Pamantasan ng Cabuyao.
        </p>
        
        <div className="skills-section">
          <h3>Skills</h3>
          <div className="skills-list">
            {['React', 'Java', 'MySql', 'HTML', 'CSS', 'C#'].map(skill => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
        
        <div className="info-grid">
          <div>
            <h3>Education</h3>
            <ul className="info-list">
              <li><strong>Computer Science</strong> — PNC (2024)</li>
              <li><strong>Information and Communications Technology</strong> — MSHS (2020)</li>
            </ul>
          </div>
          <div>
            <h3>Experience</h3>
            <ul className="info-list">
              <li><strong>Developer</strong> — PNC (present)</li>
              <li><strong>Programmer</strong> — PNC (present)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;