import "./styles/howWork.css";

function HowItWorks({ step, title, description }) {
  return (
    <article className="card process-card">
      <span className="process-number">{String(step).padStart(2, "0")}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default HowItWorks;
