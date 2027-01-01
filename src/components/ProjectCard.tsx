import type { StaticImageData } from 'next/image'

type ProjectCardProps = {
  title: string
  description: string
  status?: string
  image?: StaticImageData
  alt?: string
  tags?: string[]
  demo?: string
  code?: string
}

function ProjectCard({ title, status, description, image, alt, tags = [], demo, code }: ProjectCardProps) {
  return (
    <article className="project-card">
      {image && (
        <img className="project-shot" src={image.src} alt={alt} width="640" height="400" loading="lazy" />
      )}
      <h3>{title} {status && <span className="status">({status})</span>}</h3>
      <p>{description}</p>
      <ul className="tags" aria-label="Skills used">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
            {(demo || code) && (
        <div className="project-links">
          {demo && <a href={demo} target="_blank" rel="noopener">Live demo</a>}
          {code && <a href={code} target="_blank" rel="noopener">Source code</a>}
        </div>
      )}
    </article>
  )
}

export default ProjectCard