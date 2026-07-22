import { useEffect, useState } from "react";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/projects")
      .then((res) => setProjects(res.data.data))
      .catch(() => setError("Could not load projects. Please try again later."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="projects-page">
      <PageHeader title="Our Projects" subtitle="A look at the work we've delivered." />

      <div className="projects-content">
        {loading && <p>Loading projects...</p>}
        {error && <p className="error-text">{error}</p>}
        {!loading && !error && projects.length === 0 && <p>No projects to show yet.</p>}

        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p._id} delay={i * 80}>
              <div className="project-card">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.title} />
                ) : (
                  <div className="image-placeholder">No image</div>
                )}
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;