import { skills } from '../data/skills'
import { visions } from '../data/vision'

function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title">
      <h2 id="journey-title">My Journey</h2>

      <ol className="timeline">
        <li>
          <h3>Jimma Institute of Technology</h3>
          <p>I’m in my third year of software engineering, building skills that last instead of chasing trends.</p>
        </li>
        <li>
          <h3>ClearCampus</h3>
          <p>With my team, I developed a concept for a digital clearance system for Jimma University, and a student survey to test the problem. It is at the concept stage.</p>
        </li>
        <li>
          <h3>This portfolio</h3>
          <p>I’m building this site step by step to learn the whole process, from design to deployment.</p>
        </li>
      </ol>

      <h3 className="subhead">What I know today</h3>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill.name}>
            <strong>{skill.name}</strong>
            <span>{skill.detail}</span>
          </li>
        ))}
      </ul>

      <h3 className="subhead">What I’m learning next</h3>
      <ul className="tags" aria-label="Skills I am learning">
        <li>React</li>
        <li>Backend development</li>
        <li>Databases</li>
      </ul>

      <h3 className="subhead">My vision</h3>
      <ul className="vision-list">
        {visions.map((item, index) => (
          <li className="vision-card" key={item.title}>
            <span className="vision-number" aria-hidden="true">{index + 1}</span>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Journey