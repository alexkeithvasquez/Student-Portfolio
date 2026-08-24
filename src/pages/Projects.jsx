// src/pages/Projects.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';  // ← Same import path

function Projects() {
  return (
    <div>
      <h2>Projects</h2>
      <div>
        {projects.map(project => (
          <Link key={project.id} to={`/projects/${project.id}`}>
            <div>
              <div>{project.image}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div>
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Projects;