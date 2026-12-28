import ProjectCard from './ProjectCard'
import todo from '../assets/images/smart-to-do.png'
import team from '../assets/images/team.png'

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
      <ProjectCard
  title="Team Portfolio"
  description="A website that presents our team’s identity, work and projects. I built the complete user interface."
  image={team}
  alt="Screenshot of the Team Portfolio website homepage"
/>
    </section>
  )
}

export default Projects