import React from "react";

const ContactUs = () => {
  const handleContactSubmit = (event) => {
    event.preventDefault();
  };
  return (
    <section className="contact-section">
      <div className="contact-card">
        <div className="contact-intro">
          <p className="contact-badge">We’d Love to Hear From You</p>
          <h2>Schedule a Floral Consultation</h2>
          <p>
            Tell us about your celebration, space, or story—we’ll craft a floral
            experience tailored to you.
          </p>
        </div>
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="your@email.com" />
          </label>
          <label>
            Occasion
            <select name="occasion" defaultValue="">
              <option value="" disabled>
                Select an occasion
              </option>
              <option value="event">Evening Event</option>
              <option value="gift">Romantic Gesture</option>
              <option value="home">Home Styling</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="4"
              placeholder="Tell us about your floral vision"
            />
          </label>
          <button type="submit">Send Message</button>
        </form>
      </div>

      <div className="contact-details">
        <div className="contact-detail-block">
          <h3>Studio Hours</h3>
          <p>
            Tuesday – Thursday: 12pm – 10pm
            <br />
            Friday – Sunday: 4pm – Midnight
          </p>
        </div>
        <div className="contact-detail-block">
          <h3>Visit Us</h3>
          <p>
            27 Moonlit Avenue
            <br />
            Barcelona, ES 08002
          </p>
        </div>
        <div className="contact-detail-block">
          <h3>Say Hello</h3>
          <p>hello@midnightflower.studio</p>
          <p>+34 932 123 456</p>
          <p>WhatsApp: +34 612 345 678</p>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
