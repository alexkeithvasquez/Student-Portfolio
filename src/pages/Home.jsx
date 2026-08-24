// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <h1 className="hero-title">
        Hi, I'm <span className="highlight">Alex Keith Vasquez</span>
      </h1>
      <p className="hero-subtitle">Begginer Frontend Developer</p>
      <p className="hero-description">
        Building with React. Inspired by the games I play.
      </p>
      <Link to="/projects" className="cta-button">
        My Work →
      </Link>
    </div>
  );
}

export default Home;