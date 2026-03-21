import projects from "../data/Projects";
import ProjectCard from "../components/ProjectCard";
import "../styles/projects.css";

function Projects() {
  return (
    <section id="projects">
      {/* Floating Glassmorphism Elements 1*/}
      <div className="projects-glass-1"></div>
      <div className="projects-glass-2"></div>
      
      <h2>Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            tech={project.tech}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;