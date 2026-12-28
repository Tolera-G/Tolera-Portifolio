import ProjectCard from './ProjectCard'
import todo from '../assets/images/smart-to-do.png'

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ProjectCard
        title="Smart To-Do List"
        description="A simple web app for keeping track of daily tasks in one place."
        image={todo}
        alt="Screenshot of the Smart To-Do List app showing a list of tasks"
      />
    </section>
  )
}

export default Projects