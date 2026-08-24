// src/pages/ProjectDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';  // ← This should work if projects.js exists

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div>
        <h2>Project Not Found</h2>
        <p>Sorry, we couldn't find the project you're looking for.</p>
        <Link to="/projects">← Back to Projects</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/projects">← Back to Projects</Link>
      <div>{project.image}</div>
      <h2>{project.title}</h2>
      <div>
        {project.tags.map(tag => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <p>{project.fullDescription}</p>
      <div>
        <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
      </div>
    </div>
  );
}

export default ProjectDetail;