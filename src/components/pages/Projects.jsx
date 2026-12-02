import ProjectCard from "../ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <section className="section-container page-section">
      <div className="section-heading">
        <h1>Featured <span>Projects</span></h1>
        <p>Practice projects that demonstrate my frontend and programming skills.</p>
      </div>
      <div className="card-grid projects-grid">
        {projects.map((project) => <ProjectCard key={project.id} {...project} />)}
      </div>
    </section>
  );
}

export default Projects;
