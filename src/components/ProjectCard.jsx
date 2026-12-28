function ProjectCard({ title, description, image, alt }) {
  return (
    <article className="project-card">
      <img className="project-shot" src={image} alt={alt} width="640" height="400" loading="lazy" />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default ProjectCard