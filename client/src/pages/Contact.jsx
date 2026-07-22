import { useState } from "react";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setServerError("");

    try {
      await api.post("/enquiries", form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus("error");
      setServerError(err.response?.data?.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="contact-page">
      <PageHeader title="Get in Touch" subtitle="Send us an enquiry and we'll get back to you." />
      <div className="contact-layout">
        <div className="contact-info">
          <h3>IT Multi Technical & Training Institute Pvt. Ltd.</h3>
          <p>Email: info@yourcompany.com</p>
          <p>Phone: +977-XXXXXXXXXX</p>
          <p>Address: Kathmandu, Nepal</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {status === "success" && (
            <p className="success-msg">Thank you! Your enquiry has been sent.</p>
          )}
          {status === "error" && (
            <p className="error-msg">{serverError}</p>
          )}

          <label>Name *</label>
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <span className="field-error">{errors.name}</span>}

          <label>Email *</label>
          <input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="field-error">{errors.email}</span>}

          <label>Phone (optional)</label>
          <input name="phone" value={form.phone} onChange={handleChange} />

          <label>Message *</label>
          <textarea name="message" rows="5" value={form.message} onChange={handleChange} />
          {errors.message && <span className="field-error">{errors.message}</span>}

          <button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending..." : "Submit Enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;