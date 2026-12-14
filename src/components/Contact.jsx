import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import './Contact.css';

// Component 6: Contact
function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="section">
      <p className="small-heading">LET'S CONNECT</p>
      <h2>
        Contact <span>Me</span>
      </h2>

      <div className="contact-card">
        <div className="contact-glow" />

        <h3 className="contact-title">Have a project or opportunity?</h3>
        <p className="contact-text">
          Feel free to contact me. I would love to connect and learn new things.
        </p>

        <p className="contact-email">
          <Mail size={16} />
          pallabiprasad80@gmail.com
        </p>

        <div className="contact-button-wrap">
          <a
            href="mailto:pallabiprasad80@gmail.com"
            className="btn btn-primary"
            onClick={() => setSent(true)}
          >
            Send Email
            <Send size={16} />
          </a>
        </div>

        {sent && (
          <p className="contact-hint">
            Your email app should open now. If it does not, write to
            pallabiprasad80@gmail.com directly.
          </p>
        )}
      </div>
    </section>
  );
}

export default Contact;
