import { useState } from 'react';
import { Mail } from 'lucide-react';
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
            href="https://mail.google.com/mail/?view=cm&fs=1&to=pallabiprasad80@gmail.com&su=Portfolio%20Enquiry"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button"
            onClick={() => setSent(true)}
          >
            Send Email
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
