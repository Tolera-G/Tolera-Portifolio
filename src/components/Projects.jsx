"use client";
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'
import { useState } from 'react'

function Projects() {
    const [filter, setFilter] = useState('All')
const filters = ['All', 'JavaScript', 'Research']
const visible = filter === 'All'
  ? projects
  : projects.filter((project) => project.tags.includes(filter))
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="filters">
  {filters.map((item) => (
    <button
      key={item}
      type="button"
      aria-pressed={filter === item}
      onClick={() => setFilter(item)}
    >
      {item}
    </button>
  ))}
</div>
     <div className="project-grid">
  {visible.map((project) => (
    <ProjectCard key={project.title} {...project} />
  ))}
</div>
    </section>
  )
}

export default Projects