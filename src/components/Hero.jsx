import { Send } from 'lucide-react';
import './Hero.css';

// Component 2: Home Section
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow hero-glow-top" />
      <div className="hero-glow hero-glow-bottom" />

      <div className="hero-grid">
        <div className="hero-content">
          <p className="hero-intro">HELLO, WELCOME TO MY PORTFOLIO</p>

          <h1 className="hero-name">
            I'm <span>Pallabi Prasad</span>
          </h1>

          <h2 className="hero-role">
            BCA Student <span className="hero-role-divider">|</span> Aspiring Web
            Developer
          </h2>

          <p className="hero-description">
            I am passionate about technology, programming and creating beautiful
            digital experiences. Welcome to my personal portfolio website.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Contact Me
              <Send size={16} />
            </a>
            <a href="#about" className="btn btn-outline">
              About Me
            </a>
          </div>
        </div>

        <div className="hero-monogram-wrap">
          <div className="hero-monogram">
            <div className="hero-monogram-inner" />
            <span className="hero-monogram-text">PP</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
