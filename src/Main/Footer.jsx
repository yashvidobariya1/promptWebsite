import React from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../image/brown-logo.png";
const Footer = () => {
  const handleSubscribe = (event) => {
    event.preventDefault();
  };

  const Navigate = useNavigate();
  const handlenavigate = () => {
    Navigate("/contactus");
  };
  return (
    <footer className="footer">
      <div className="footer-gradient" />
      <div className="footer-container">
        <div className="footer-cta">
          <div className="footer-flex">
            <img src={img1} alt="cream-logo" />
            <p className="footer-badge">The Gifting Aura</p>
          </div>
          <h2>Stay in Bloom After Dark</h2>
          <p>
            Join our twilight circle for curated bouquets, scented playlists,
            and secret sales that arrive when the stars do.
          </p>
          <form className="footer-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email"
            />
            <button type="submit">Join the Circle</button>
          </form>
        </div>

        <div className="footer-grid">
          <div className="footer-column">
            <h3>Visit</h3>
            <p>
              27 Moonlit Avenue
              <br />
              Barcelona, ES
            </p>
            <p className="footer-hours">
              Tue - Thu: 12pm - 10pm
              <br />
              Fri - Sun: 4pm - Midnight
            </p>
          </div>
          <div className="footer-column">
            <h3>Connect</h3>
            <ul>
              <li>✉️ thegiftingaura2701@gmail.com</li>
              <li>📞 +81 606 39139</li>
              <li>💬 WhatsApp available 24/7</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Follow the Vibe</h3>
            <div className="footer-social">
              <a href="#instagram">Instagram</a>
              <a href="#pinterest">Pinterest</a>
              <a href="#spotify">Spotify</a>
            </div>
            <button className="footer-shop-btn" onClick={handlenavigate}>
              Connect Now
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2025 The Gifing Aura. All moonbeams reserved.</span>
          <div className="footer-links">
            <a href="#care">Care Guide</a>
            <span>•</span>
            <a href="#story">Our Story</a>
            <span>•</span>
            <a href="#privacy">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
