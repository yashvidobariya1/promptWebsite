import React, { useState } from "react";
import "./App.css";
import dayFlower from "../src/image/day-flower.jpg";
import nightFlower from "../src/image/night-flower.jpg";
import bouquet1 from "../src/image/bouquet1.jpg";
import bouquet2 from "../src/image/bouquet2.jpg";
import bouquet3 from "../src/image/bouquet3.jpg";
import story from "../src/image/story.jpg";
import f1 from "../src/image/1.jpg";
import f2 from "../src/image/2.jpg";
import f3 from "../src/image/3.jpg";
import f4 from "../src/image/4.jpg";
import f5 from "../src/image/5.jpg";
import f6 from "../src/image/6.jpg";
import f7 from "../src/image/7.jpg";
import f8 from "../src/image/8.jpg";
import f9 from "../src/image/9.jpg";
import f10 from "../src/image/10.jpg";
import f11 from "../src/image/11.jpg";
import f12 from "../src/image/12.jpg";
import f13 from "../src/image/13.jpg";
import f14 from "../src/image/14.jpg";

function App() {
  const [activePage, setActivePage] = useState("home");
  const flowers = [
    { name: "Esencia Romántica", price: "$124.95", img: f1 },
    { name: "Brisa Primaveral", price: "$105.95", img: f4 },
    { name: "Jardín Encantado", price: "$105.95", img: f2 },
    { name: "Esencia Romántica", price: "$124.95", img: f7 },
    { name: "Esencia Romántica", price: "$124.95", img: f8 },
    { name: "Elegancia Floral1", price: "$124.95", img: f9 },
    { name: "Elegancia Floral", price: "$124.95", img: f5 },
    { name: "Aroma del Paraíso2", price: "$105.95", img: f10 },
    { name: "Aroma del Paraíso", price: "$105.95", img: f6 },
    { name: "Esencia Romántica3", price: "$124.95", img: f11 },
    { name: "Esencia Romántica4", price: "$124.95", img: f12 },
    { name: "Elegancia Floral1", price: "$124.95", img: f13 },
    { name: "Dulce Encanto", price: "$140.95", img: f3 },
    { name: "Aroma del Paraíso2", price: "$105.95", img: f14 },
  ];
  const handleSubscribe = (event) => {
    event.preventDefault();
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="App">
      <header className="main-header">
        <div className="brand">
          <span className="brand-mark">✧</span> The Gifing Aura
        </div>
        <nav className="nav-links" aria-label="Primary">
          <button
            type="button"
            className={activePage === "home" ? "active" : ""}
            onClick={() => setActivePage("home")}
          >
            Home
          </button>
          <button
            type="button"
            className={activePage === "shop" ? "active" : ""}
            onClick={() => setActivePage("shop")}
          >
            Our Shop
          </button>
          <button
            type="button"
            className={activePage === "contact" ? "active" : ""}
            onClick={() => setActivePage("contact")}
          >
            Contact Us
          </button>
        </nav>
      </header>

      {activePage === "home" && (
        <>
          <section className="hero" style={{ backgroundImage: `url(${dayFlower})` }}>
            <div className="overlay">
              <div className="hero-content">
                <h1 className="title">The Gifting Aura</h1>
                <p className="subtitle">
                More than gifts, It's an Aura, Every creation we carft tells a story.
                  {/* <span className="discount">-87%</span> */}
                </p>
                <button className="shop-btn" onClick={() => setActivePage("shop")}>
                  Shop Now
                </button>
              </div>
            </div>
          </section>

          <section className="daytime">
            <h2 className="section-heading">Daytime</h2>
            <p className="section-subtext">
              Nothing adds more charm to your daytime mood than flowers.
            </p>

            <div className="gallery">
              <img src={bouquet1} alt="Day bouquet 1" />
              <img src={bouquet2} alt="Day bouquet 2" />
              <img src={bouquet3} alt="Day bouquet 3" />
            </div>

            <p className="section-description">
              Flowers in a glass vase bring warmth and natural elegance to any
              space. Their soft colors and delicate petals create a sense of calm
              and beauty during the day.
            </p>
          </section>

          <section className="nighttime">
            <h2 className="section-heading">Night</h2>
            <p className="section-subtext">
              Nothing adds to the mood of the night like lighting.
            </p>

            <div className="gallery">
              <img src={nightFlower} alt="The Gifing Aura" />
              <img src={f1} alt="Night bouquet 2" />
              <img src={f3} alt="Night bouquet 3" />
            </div>

            <p className="section-description night-text">
              The softly lit mood lighting above the table creates a cozy and warm atmosphere.
              When the nighttime sensibility is needed, this light completes the mood.
            </p>
          </section>

          <section className="story" id="story">
            <div className="story-img">
              <img src={story} alt="Floral designer arranging bouquets" />
            </div>
            <div className="story-content">
              <h3>Our Story</h3>
              <h2>Petals Crafted Between Sunset & Dawn</h2>
              <p>
                We’re a nocturnal floral studio devoted to moments that linger long after the stars fade.
                Each bouquet is composed from moon-kissed blooms sourced from boutique growers across Europe.
              </p>
              <p>
                Whether you savour brunch sunlight or midnight whispers, we design arrangements that match your
                mood, your space, and your rituals.
              </p>
              <a className="read-more" onClick={() => setActivePage("shop")} href="#shop">
                Explore the The Gifing Aura →
              </a>
            </div>
          </section>
        </>
      )}

      {activePage === "shop" && (
        <>
          <section className="shop-hero">
            <div className="shop-hero-card">
              {/* <p className="shop-tag">Boutique Collection</p> */}
              <h2>Where Elegance Meets Thoughtful Gifting</h2>
              <p>
              At The Gifting Aura, we believe gifting is an art. Every hamper is carefully designed, handpicked, and beautifully packaged to create a memorable experience for your loved ones. We blend luxury, creativity, and a personal touch to craft gifts that go beyond ordinary. Whether it’s a festive celebration, corporate gesture, or personal surprise, our hampers speak the language of love, thoughtfulness, and joy
              </p>
              <div className="shop-meta">
                <span>Gifting With Grace</span>
                <span>Wrapped in Elegance</span>
                <span>Moments of Luxury</span>
              </div>
            </div>
          </section>

          <section className="product-main">
            <div className="product-content">
              <div className="product-icon"></div>
              <h1>THE GIFTING AURA</h1>
              <p className="tagline-content">
                EXPRESA TUS SENTIMIENTOS CON UN LINDO DETALLE
              </p>
              <p className="discount">
                20% DE DESCUENTO TODOS LOS MARTES
              </p>
            </div>
          </section>

          <section className="products" id="shop">
            <div className="grid">
              {flowers.map((f, i) => (
                <div key={i} className="product-card">
                  <div className="circle">
                    <img src={f.img} alt={f.name} />
                  </div>
                  <h3>{f.name}</h3>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {activePage === "contact" && (
        <section className="contact-section">
          <div className="contact-card">
            <div className="contact-intro">
              <p className="contact-badge">We’d Love to Hear From You</p>
              <h2>Schedule a Floral Consultation</h2>
              <p>
                Tell us about your celebration, space, or story—we’ll craft a floral experience tailored to you.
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
                <textarea name="message" rows="4" placeholder="Tell us about your floral vision" />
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
      )}

      <footer className="footer">
        <div className="footer-gradient" />
        <div className="footer-container">
          <div className="footer-cta">
            <p className="footer-badge">The Gifting Aura</p>
            <h2>Stay in Bloom After Dark</h2>
            <p>
              Join our twilight circle for curated bouquets, scented playlists,
              and secret sales that arrive when the stars do.
            </p>
            <form className="footer-form" onSubmit={handleSubscribe}>
              <input type="email" placeholder="Enter your email" aria-label="Email" />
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
              <button className="footer-shop-btn">Connect Now</button>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} The Gifing Aura. All moonbeams reserved.</span>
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
    </div>
  );
}

export default App;