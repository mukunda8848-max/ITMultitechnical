import { useEffect, useState } from "react";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import "./Services.css";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/services")
      .then((res) => setServices(res.data.data))
      .catch(() => setError("Could not load services. Please try again later."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="services-page">
       <PageHeader title="Our Services" subtitle="What we offer." />
      <p className="subtitle"></p>

      {loading && <p>Loading services...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && services.length === 0 && <p>No services to show yet.</p>}

      <div className="services-grid">
        {services.map((s) => (
          <div className="service-card" key={s._id}>
            <div className="service-icon">
              {s.iconUrl ? <img src={s.iconUrl} alt="" /> : <span>IT</span>}
            </div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;