import React, { useRef, useState, useEffect } from "react";
import dishLobster from "../assets/food-2.webp";
import dishCrudo from "../assets/food-5.webp";
import dishBrie from "../assets/food-3.webp";
import dishSecret from "../assets/food-9.webp";
import imgH from "../assets/post-16.jpg";
import imgI from "../assets/post-15.jpg";
import imgJ from "../assets/post-17.jpg";
import imgK from "../assets/post-13.jpg";
import imgL from "../assets/post-14.jpg";

import video1 from "../assets/video_6.mp4";
import video2 from "../assets/video_7.mp4";
import video3 from "../assets/video_8.mp4";
import { motion, AnimatePresence } from "framer-motion";

const TONIGHTS_SPECIALS = [
  {
    id: "lobster-thermidor",
    name: "Butter-Poached Lobster",
    note: "Herb butter, aged parmesan & charred lime",
    image: dishLobster,
    alt: "Butter-Poached Lobster finished with fresh lime",
  },
  {
    id: "hamachi-crudo",
    name: "Citrus Hamachi Crudo",
    note: "Yuzu ponzu, crispy shallots & green chili oil",
    image: dishCrudo,
    alt: "Citrus Hamachi Crudo with gourmet small plates",
  },
  {
    id: "baked-brie",
    name: "Honey-Glazed Baked Brie",
    note: "Warm brioche, roasted figs & wildflower honey",
    image: dishBrie,
    alt: "Honey-Glazed Baked Brie with figs and nuts",
  },
];

const MenuSection = ({ branch }) => {
  const sectionRef = useRef(null);
  const images = [imgH, imgI, imgJ, imgK, imgL];

  const [index, setIndex] = useState(0);
  const [secretRevealed, setSecretRevealed] = useState(false);

  // Auto-slide with pause
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2500); // 2 sec pause + 0.5s transition

    return () => clearTimeout(timer);
  }, [index, images.length]);

  if (branch === "main") {
    return (
      <section id="menu" className="specials-section" ref={sectionRef}>
        <div className="specials-seam-blend" aria-hidden="true">
          <span className="specials-top-rule" />
          <span className="specials-rule-glint" />
        </div>
        <div className="specials-inner">
          {/* Editorial top header (scroll-choreographed by GSAP) */}
          <div className="specials-header">
            <h2 className="specials-title">
              <span className="specials-title-line">Tonight&apos;s</span>
              <span className="specials-title-line specials-title-indent">
                Special
              </span>
            </h2>

            <p className="specials-intro">
              Small plates designed to awaken the senses. Each dish combines
              warmth, contrast, and texture, setting the tone for the meal
              ahead.
            </p>
          </div>

          {/* 4-column architectural dish showcase (stacked deck deals outward on scroll) */}
          <div className="specials-grid">
            {TONIGHTS_SPECIALS.map((dish) => (
              <article key={dish.id} className="special-card">
                <img
                  src={dish.image}
                  alt={dish.alt}
                  className="special-card-img"
                />
                <div className="special-card-vignette" aria-hidden="true" />
                <span className="special-card-flash" aria-hidden="true" />
                <div className="special-card-info">
                  <span className="special-card-note">{dish.note}</span>
                  <h3 className="special-card-name">{dish.name}</h3>
                </div>
              </article>
            ))}

            {/* 4th Signature Card: Fluted amber curtain over Chef's Secret Plate */}
            <article
              className={`special-card special-card-secret ${
                secretRevealed ? "is-revealed" : ""
              }`}
              role="button"
              tabIndex={0}
              aria-pressed={secretRevealed}
              aria-label="Reveal Chef's Secret Plate"
              onClick={() => setSecretRevealed((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSecretRevealed((prev) => !prev);
                }
              }}
            >
              <img
                src={dishSecret}
                alt="Bastian signature layered chocolate dessert"
                className="special-card-img special-secret-img"
              />

              {/* Split pleated amber velvet curtain */}
              <div className="special-curtain" aria-hidden="true">
                <span className="curtain-half curtain-left" />
                <span className="curtain-half curtain-right" />
                <span className="curtain-glow" />
              </div>

              <span className="special-card-flash" aria-hidden="true" />

              <div className="special-secret-badge">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="7" />
                  <path d="M12 9v3l2 1.5" />
                  <path d="M9.5 2h5M9.5 22h5" />
                </svg>
                <span>
                  {secretRevealed ? "Now serving" : "Unlocked after 12:00pm"}
                </span>
              </div>

              <div className="special-card-vignette" aria-hidden="true" />
              <div className="special-card-info">
                <span className="special-card-note">
                  {secretRevealed
                    ? "Signature Bastian layered chocolate dessert"
                    : "Hover or tap to part the curtain"}
                </span>
                <h3 className="special-card-name">Chef&apos;s Secret Plate</h3>
              </div>
            </article>
          </div>
        </div>
      </section>
    );
  }

  if (branch === "garden") {
    return (
      <section id="menu" className="garden_menu">
        <video
          src={video1}
          autoPlay
          playsInline
          loop
          muted
          className="bg-video"
        ></video>
        <video
          src={video2}
          autoPlay
          playsInline
          loop
          muted
          className="bg-video"
        ></video>
        <video
          src={video3}
          autoPlay
          playsInline
          loop
          muted
          className="bg-video"
        ></video>

        <div className="overlay"></div>

        <div className="content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
          >
            Follow us & Stay Connected
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            Get the latest updates , special offers , and mouthwatering food
            photos
          </motion.p>
        </div>
      </section>
    );
  }

  // --------------------
  // EMPIRE SECTION (FIXED)
  // --------------------

  if (branch === "empire") {
    return (
      <section id="empire-menu" className="empire-menu">
        <div className="empire_menu_content">
          {/* Animated Text Section */}
          <motion.div
            className="menu_content_text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h1>Our Food</h1>

            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem,
              provident recusandae praesentium magnam quidem, ab ipsa nulla
              officia iure placeat libero dolore, maxime maiores? Ipsam earum
              est repellendus obcaecati minus? Lorem ipsum, dolor sit amet
              consectetur adipisicing elit. Sequi officia ullam accusantium,
              nihil voluptates rerum impedit hic non quasi vel totam ducimus,
              maiores velit maxime dolorum dicta unde. Placeat, nostrum? Lorem
              ipsum dolor sit amet consectetur adipisicing elit. Aperiam officia
              odit vitae voluptatibus iste commodi possimus necessitatibus
              doloribus labore quod recusandae quam mollitia, soluta tempore,
              earum blanditiis, accusamus perferendis. Animi!
            </p>

            <button
              className="read_more_btn"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              viewport={{ once: true }}
            >
              Explore Menu
            </button>
          </motion.div>

          {/* Slider */}
          <motion.div
            className="menu_content_photo"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="slider_container">
              <AnimatePresence mode="wait">
                <motion.img
                  key={index}
                  src={images[index]}
                  className="slider_img"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }
};

export default MenuSection;
