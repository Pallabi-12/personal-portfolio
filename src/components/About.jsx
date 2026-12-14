import './About.css';

// Component 3: About Me
function About() {
  return (
    <section id="about" className="section">
      <p className="small-heading">GET TO KNOW ME</p>
      <h2>
        About <span>Me</span>
      </h2>

      <div className="about-grid">
        <div className="about-card">
          <p>
            Hello! I am Pallabi Prasad, a Bachelor of Computer Applications (BCA)
            student. I have an interest in web development, programming and modern
            technologies.
          </p>
        </div>

        <div className="about-card">
          <p>
            I enjoy learning new skills, exploring creative ideas and improving my
            technical knowledge. My goal is to become a skilled developer and build
            useful applications.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
