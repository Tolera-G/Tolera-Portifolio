import ContactCard from './ContactCard'
import { contacts } from '../data/contacts'

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <p>Want to work together, or just say hi? Reach out.</p>
      <ul className="contact-links">
        {contacts.map((contact) => (
          <ContactCard key={contact.name} {...contact} />
        ))}
      </ul>
    </section>
  )
}

export default Contact