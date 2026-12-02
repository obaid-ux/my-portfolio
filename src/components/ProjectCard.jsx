import "./styles/projectCard.css";

function ProjectCard({ image, title, description, technologies = [] }) {
  return (
    <article className="card project-card">
      <div className="project-image">
        <img src={image} alt={`${title} project preview`} />
      </div>
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="skill-tags">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
