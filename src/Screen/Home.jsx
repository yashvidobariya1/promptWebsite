import React, { useState } from "react";
import dayFlower from "../image/day-flower.jpg";
import nightFlower from "../image/night-flower.jpg";
import bouquet1 from "../image/bouquet1.jpg";
import bouquet2 from "../image/bouquet2.jpg";
import bouquet3 from "../image/bouquet3.jpg";
import story from "../image/story.jpg";
import f1 from "../image/1.jpg";
import f3 from "../image/3.jpg";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";

const Home = () => {
  const Navigate = useNavigate();
  const handlenavigate = () => {
    Navigate("/our-shop");
  };

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${dayFlower})` }}
      >
        <div className="overlay">
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
            className="hero-content"
          >
            <h1 className="title">The Gifting Aura</h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="subtitle"
            >
              <ReactTyped
                strings={[
                  "More than gifts, It's an Aura, Every creation we craft tells a story.",
                ]}
                typeSpeed={40}
                backSpeed={30}
                showCursor={true}
                cursorChar="|"
                loop={true}
              />
            </motion.div>
            <button className="shop-btn" onClick={handlenavigate}>
              Shop Now
            </button>
          </motion.div>
        </div>
      </section>

      <section className="daytime">
        <h2 className="section-heading">Daytime</h2>
        <p className="section-subtext">
          Nothing adds more charm to your daytime mood than flowers.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 100 }} // hidden before entering viewport
          whileInView={{ opacity: 1, y: 0 }} // show only when in viewport
          transition={{ duration: 0.8 }}
          //   viewport={{ once: false, amount: 0.3 }}
          className="gallery"
        >
          <img src={bouquet1} alt="Day bouquet 1" />
          <img src={bouquet2} alt="Day bouquet 2" />
          <img src={bouquet3} alt="Day bouquet 3" />
        </motion.div>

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

        <motion.div
          initial={{ opacity: 0, y: -100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
          className="gallery"
        >
          <img src={nightFlower} alt="The Gifing Aura" />
          <img src={f1} alt="Night bouquet 2" />
          <img src={f3} alt="Night bouquet 3" />
        </motion.div>

        <p className="section-description night-text">
          The softly lit mood lighting above the table creates a cozy and warm
          atmosphere. When the nighttime sensibility is needed, this light
          completes the mood.
        </p>
      </section>

      <section className="story" id="story">
        <motion.div
          //   initial={{ opacity: 0, x: -100 }}
          //   whileInView={{ opacity: 1, x: 0 }}
          //   transition={{ duration: 0.8 }}
          //   viewport={{ once: false, amount: 0.3 }}
          className="story-img"
        >
          <img src={story} alt="Floral designer arranging bouquets" />
        </motion.div>
        <motion.div
          //   initial={{ opacity: 0, x: 100 }}
          //   whileInView={{ opacity: 1, x: 0 }}
          //   transition={{ duration: 0.8 }}
          //   viewport={{ once: false, amount: 0.3 }}
          className="story-content"
        >
          <h3>Our Story</h3>
          <h2>Petals Crafted Between Sunset & Dawn</h2>
          <p>
            We’re a nocturnal floral studio devoted to moments that linger long
            after the stars fade. Each bouquet is composed from moon-kissed
            blooms sourced from boutique growers across Europe.
          </p>
          <p>
            Whether you savour brunch sunlight or midnight whispers, we design
            arrangements that match your mood, your space, and your rituals.
          </p>
          <a className="read-more" onClick={handlenavigate}>
            Explore the The Gifing Aura →
          </a>
        </motion.div>
      </section>
    </>
  );
};

export default Home;
