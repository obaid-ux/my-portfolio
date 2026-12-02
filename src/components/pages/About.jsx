function About() {
  return (
    <section className="section-container page-section">
      <div className="section-heading">
        <h1>About <span>Me</span></h1>
        <p>Frontend-focused developer building toward full-stack development.</p>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <h2>Building from UI to database.</h2>
          <p>
            I enjoy turning ideas into responsive web interfaces with clean,
            maintainable code. My current learning path covers frontend
            development, Java, SQL, and backend fundamentals.
          </p>
          <p>
            I focus on practical projects so I can continuously improve my
            problem-solving, UI, and application-development skills.
          </p>
        </article>

        <div className="focus-list">
          <h2>Current Focus</h2>
          {[
            "Frontend: HTML, CSS, JavaScript, React",
            "Programming: Java, C, C++ and OOP fundamentals",
            "Database: Oracle SQL and MySQL fundamentals",
            "Responsive UI and reusable React components",
            "Git, project structure, testing, and deployment basics",
          ].map((item) => <div className="focus-item" key={item}>{item}</div>)}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><strong>2+</strong><span>Years Teaching & School Management</span></div>
        <div className="stat-card"><strong>6+</strong><span>Portfolio Projects</span></div>
        <div className="stat-card"><strong>10+</strong><span>Core Technologies & Tools</span></div>
      </div>
    </section>
  );
}

export default About;
