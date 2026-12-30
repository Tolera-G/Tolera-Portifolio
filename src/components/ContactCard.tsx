type ContactCardProps = {
  name: string
  link: string
  viewBox: string
  icon: string
}

function ContactCard({ name, link, viewBox, icon }: ContactCardProps) {
  return (
    <li>
      <a className="contact-card" href={link}>
        <span className="contact-icon">
          <svg viewBox={viewBox} aria-hidden="true" focusable="false">
            <path d={icon} />
          </svg>
        </span>
        <span className="contact-text"><strong>{name}</strong></span>
      </a>
    </li>
  )
}

export default ContactCard