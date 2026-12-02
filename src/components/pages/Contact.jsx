import { FiMail, FiMapPin, FiMessageCircle } from "react-icons/fi";

function Contact() {
  return (
    <section className="section-container page-section contact-section">
      <div className="section-heading">
        <h1>Get In <span>Touch</span></h1>
        <p>Have a project, opportunity, or question? Let’s connect.</p>
      </div>

      <div className="contact-grid">
        <article className="contact-card">
          <FiMessageCircle aria-hidden="true" />
          <h2>Let’s work together</h2>
          <p>
            I’m open to entry-level opportunities, frontend projects, and
            learning-focused collaborations.
          </p>
        </article>
        <div className="contact-details">
          <div><FiMail /><span>Email<br /><strong>Replace with your email</strong></span></div>
          <div><FiMapPin /><span>Location<br /><strong>Mumbai, India</strong></span></div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
