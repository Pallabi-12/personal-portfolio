import './Skills.css';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'C Programming',
  'MySQL',
  'R Programming',
];

// Component 5: Skills
function Skills() {
  return (
    <section id="skills" className="section">
      <p className="small-heading">WHAT I AM LEARNING</p>
      <h2>
        My <span>Skills</span>
      </h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
