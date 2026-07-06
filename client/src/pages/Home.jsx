import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import "./Home.css";

function Home() {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get("/projects")
      .then((res) => setProjects(res.data.data.slice(0, 2)))
      .catch((err) => console.error("Failed to load projects:", err.message));

    api.get("/services")
      .then((res) => setServices(res.data.data.slice(0, 2)))
      .catch((err) => console.error("Failed to load services:", err.message));
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Building Reliable IT Solutions</h1>
          <p>IT Multi Technical & Training Institute Pvt. Ltd. — Web development, IT training, and technical services you can trust.</p>
          <Link to="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>

      <section className="preview-section">
        <h2>Featured Projects</h2>
        <div className="preview-grid">
          {projects.length === 0 && <p>Loading projects...</p>}
          {projects.map((p, i) => (
            <Reveal key={p._id} delay={i * 100}>
              <div className="preview-card">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Link to="/projects" className="btn-secondary">View All Projects</Link>
      </section>

      <section className="preview-section">
        <h2>Our Services</h2>
        <div className="preview-grid">
          {services.length === 0 && <p>Loading services...</p>}
          {services.map((s, i) => (
            <Reveal key={s._id} delay={i * 100}>
              <div className="preview-card">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Link to="/services" className="btn-secondary">View All Services</Link>
      </section>

      <section className="cta-banner">
        <h2>Have a project in mind?</h2>
        <p>Send us an enquiry and we'll get back to you.</p>
        <Link to="/contact" className="btn-primary">Contact Us</Link>
      </section>
    </div>
  );
}

export default Home;