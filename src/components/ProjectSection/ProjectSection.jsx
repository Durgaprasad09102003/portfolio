import {
  FaLaptopCode,
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { projectsData } from "../../data/projects";
import "./ProjectSection.css";
function ProjectCard({ project, Title }) {
  const { image, title, description, tags, demoLink, githubLink } = project;
  return (
    <article className="project-card">
      <img src={image} alt="" loading="lazy" decoding="async" />
      <Title>{title}</Title>
      <p>{description}</p>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div>
        {demoLink && (
          <a href={demoLink} target="_blank" rel="noreferrer">
            <FaExternalLinkAlt aria-hidden="true" /> Live Demo
          </a>
        )}
        {githubLink && (
          <a
            className="repo-link"
            href={githubLink}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub aria-hidden="true" /> GitHub Repo
          </a>
        )}
        {!demoLink && !githubLink && <span>In development</span>}
      </div>
    </article>
  );
}
export default function ProjectSection({ featured = false }) {
  const projects = featured
    ? projectsData.filter((project) => project.featured)
    : projectsData;
  const Heading = featured ? "h2" : "h1";
  return (
    <section className="projects-section">
      <Heading className="dark-title">
        <FaLaptopCode aria-hidden="true" /> My Projects
      </Heading>
      <div className="projects-container">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            Title={featured ? "h3" : "h2"}
          />
        ))}
      </div>
      {featured && (
        <Link to="/projects">
          View all projects <FaArrowRight aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}
