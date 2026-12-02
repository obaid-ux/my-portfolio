import "./styles/serviceCard.css";

function ServiceCard({ title, description, skills = [] }) {
  return (
    <article className="card service-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="skill-tags">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  );
}

export default ServiceCard;
