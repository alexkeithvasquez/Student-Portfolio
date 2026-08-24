// src/pages/Projects.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

function Projects() {
  return (
    <div className="min-h-screen bg-white px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-wide text-gray-400">Projects</p>
        <h2 className="mt-2 text-3xl font-semibold text-gray-900 sm:text-4xl">
          What I've Built
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="flex flex-col rounded-lg border border-gray-200 p-5 transition-colors hover:border-gray-400"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map(tag => (
                  <span
                    key={tag}
                    className="rounded-full border border-gray-200 px-2.5 py-0.5 text-xs text-gray-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;