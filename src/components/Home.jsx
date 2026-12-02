import Hero from "./Hero";
import ServiceCard from "./ServiceCard";
import ProjectCard from "./ProjectCard";
import HowItWorks from "./HowItWorks";
import Testimonials from "./Testimonials";
import services from "./data/services";
import projects from "./data/projects";
import howItWorks from "./data/howItWorks";

function SectionHeading({ title, highlight, description }) {
  return (
    <div className="section-heading">
      <h2>
        {title} <span>{highlight}</span>
      </h2>
      <p>{description}</p>
    </div>
  );
}

function Home() {
  return (
    <>
      <Hero />

      <section className="section-container">
        <SectionHeading
          title="Skills &"
          highlight="Expertise"
          description="Technologies and fundamentals I use to build web applications."
        />
        <div className="skill-highlights">
          <span>Responsive UI</span>
          <span>Clean Code</span>
          <span>Continuous Learning</span>
        </div>
        <div className="card-grid services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </section>

      <section className="section-container">
        <SectionHeading
          title="Featured"
          highlight="Projects"
          description="A selection of my recent practice projects and interfaces."
        />
        <div className="card-grid projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>

      <section className="section-container">
        <SectionHeading
          title="How I"
          highlight="Work"
          description="A simple process from idea to launch, focused on clarity and delivery."
        />
        <div className="card-grid process-grid">
          {howItWorks.map((item, index) => (
            <HowItWorks key={item.id} step={index + 1} {...item} />
          ))}
        </div>
      </section>

      <Testimonials />
    </>
  );
}

export default Home;
