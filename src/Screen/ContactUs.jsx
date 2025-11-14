import React, { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    occasion: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = (vals) => {
    const e = {};
    if (!vals.name.trim()) e.name = "Please enter your name";
    if (!vals.email) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email))
      e.email = "Enter a valid email";
    if (!vals.message.trim()) e.message = "Please enter a message";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setStatus("sending");
      // Simulate send
      setTimeout(() => {
        setStatus("success");
        setValues({ name: "", email: "", occasion: "", message: "" });
      }, 900);
    }
  };

  return (
    <main className="contact-page">
      <header className="contact-hero">
        <div className="hero-inner">
          <p className="hero-badge">Let’s Create Something Beautiful</p>
          <h1 className="hero-title">Get in touch with us</h1>
          <p className="hero-sub">
            Tell us about your event, project, or question — we’ll reply within
            48 hours.
          </p>
        </div>
      </header>

      <section className="contact-container">
        <div className="contact-left">
          <div className="contact-intro">
            <p className="contact-badge">We’d Love to Hear From You</p>
            <h2>Schedule a Floral Consultation</h2>
            <p className="muted">
              Share a few details and we’ll plan something memorable — from
              intimate bouquets to full event installations.
            </p>
          </div>

          <div className="contact-cards">
            <div className="card">
              <svg className="icon" viewBox="0 0 24 24" aria-hidden>
                <path
                  fill="currentColor"
                  d="M21 8V7l-3 2-2-1-5 5a9 9 0 0 1-4-4l5-5-1-2 2-3h1a2 2 0 0 1 2 2v2"
                />
              </svg>
              <div>
                <h4>Say Hello</h4>
                <p>thegiftingaura2701@gmail.com</p>
                <p>+91 81606 39139</p>
              </div>
            </div>
          </div>

          <div className="map-placeholder" aria-hidden>
            <div className="map-inner">Map coming soon</div>
          </div>
        </div>

        <aside className="contact-right">
          <div className="form-card">
            <h3>Send a message</h3>
            {status === "success" ? (
              <div className="success">
                <strong>Thanks — message sent!</strong>
                <p>We’ll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <label className="field">
                  <span className="label-text">Name</span>
                  <input
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <small className="error">{errors.name}</small>
                  )}
                </label>

                <label className="field">
                  <span className="label-text">Email</span>
                  <input
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@domain.com"
                  />
                  {errors.email && (
                    <small className="error">{errors.email}</small>
                  )}
                </label>

                <label className="field">
                  <span className="label-text">Occasion</span>
                  <select
                    name="occasion"
                    value={values.occasion}
                    onChange={handleChange}
                  >
                    <option value="">Select an occasion</option>
                    <option value="event">Evening Event</option>
                    <option value="gift">Romantic Gesture</option>
                    <option value="home">Home Styling</option>
                    <option value="other">Other</option>
                  </select>
                </label>

                <label className="field">
                  <span className="label-text">Message</span>
                  <textarea
                    name="message"
                    rows="5"
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell us about your floral vision"
                  />
                  {errors.message && (
                    <small className="error">{errors.message}</small>
                  )}
                </label>

                <div className="actions">
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
};

export default ContactUs;
