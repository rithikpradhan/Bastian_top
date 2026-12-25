import React from "react";
import { Link } from "react-router-dom";
import video1 from "../assets/garden_video.mp4";
import aboutVideo1 from "../assets/video_6.mp4";
import aboutVideo2 from "../assets/video_7.mp4";
import aboutVideo3 from "../assets/video_8.mp4";
import { motion } from "framer-motion";

const ABOUT_PILLARS = [
  {
    number: "1",
    title: "48th Floor Above",
    text: "Opened in 2023 in the heart of Dadar, perched atop Kohinoor Square where Mumbai's skyline stretches endlessly beyond the glass.",
    offset: false,
  },
  {
    number: "2",
    title: "Skyline & Pool",
    text: "A first-of-its-kind rooftop sanctuary pairing sweeping 360° city views with a serene poolside escape high above the streets.",
    offset: false,
  },
  {
    number: "3",
    title: "Crafted Indulgence",
    text: "Bold culinary artistry meets signature mixology — every plate, every pour designed to linger long after the last toast.",
    offset: true,
  },
  {
    number: "4",
    title: "Night Comes Alive",
    text: "As golden hour fades into midnight, lighting deepens, music rises, and unmatched ambience transforms dining into a ritual.",
    offset: true,
  },
];

const About = ({ branch }) => {
  if (branch === "main") {
    return (
      <section id="about" className="about-redesign">
        <div className="about-grow-stage">
          {/* Expanding glowing gold container frame synced with GSAP */}
          <div className="about-grow-frame" aria-hidden="true" />

          {/* 3-panel culinary video backdrop bleeding through frosted glass cards */}
          <div className="about-bg-video-grid" aria-hidden="true">
            <video
              className="about-bg-video"
              src={aboutVideo1}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
            <video
              className="about-bg-video"
              src={aboutVideo2}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
            <video
              className="about-bg-video"
              src={aboutVideo3}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
          </div>
          <div className="about-bg-overlay" aria-hidden="true" />

          <div className="about-showcase">
            <motion.div
              className="about-showcase-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <div className="about-eyebrow">
                <span className="about-eyebrow-line" aria-hidden="true" />
                <span className="about-badge">About Us</span>
                <span className="about-eyebrow-line right" aria-hidden="true" />
              </div>
              <h2 className="about-title">Bastian at the Top</h2>
            </motion.div>

            {/* Staggered 4-card translucent glass grid */}
            <div className="about-pillars-grid">
              {ABOUT_PILLARS.map((pillar, i) => (
                <motion.article
                  key={pillar.number}
                  className={`about-pillar-card ${
                    pillar.offset ? "is-staggered" : ""
                  }`}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                >
                  <div className="pillar-top">
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <span className="pillar-number" aria-hidden="true">
                      {pillar.number}
                    </span>
                  </div>

                  <p className="pillar-text">{pillar.text}</p>
                </motion.article>
              ))}
            </div>

            <motion.div
              className="about-showcase-footer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              viewport={{ once: true, amount: 0.6 }}
            >
              <Link to="/ourstory" className="about-cta">
                <span>Discover Our Story</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14m-7-7l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  if (branch === "garden") {
    return (
      <section className="about-garden-redesign" id="about">
        {/* Scroll-into-letter knockout video portal inspired by SHO reference */}
        <div className="garden-scroll-track">
          <div className="garden-sticky-stage">
            {/* Full-bleed video playing crisply behind the knockout letter mask */}
            <video
              className="garden-portal-video"
              src={video1}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />

            {/* Pure black mask with white ultra-bold condensed letters (multiply => video shines inside!) */}
            <div className="garden-portal-mask" aria-hidden="true">
              <div className="garden-portal-word-wrap">
                <span className="garden-portal-word">GARDEN</span>
              </div>
            </div>

            {/* Subtle scroll hint below the knockout letters */}
            <div className="garden-portal-ui" aria-hidden="true">
              <span className="garden-portal-hint">Scroll to enter ↓</span>
            </div>
          </div>
        </div>

        {/* Elastic Type Scroll Stage: words stretch, bend & morph around each other */}
        <div className="garden-elastic-track">
          <div className="garden-elastic-stage">
            <div className="garden-elastic-glow" aria-hidden="true" />

            <div className="garden-elastic-canvas">
              {/* Primary sculptural word trio that parts, stretches & recoils */}
              <div
                className="el-row el-row-title"
                aria-label="Bastian Garden City"
              >
                <span className="el-word el-word-bastian">Bastian</span>
                <span className="el-word el-word-garden">Garden</span>
                <span className="el-word el-word-city">City</span>
              </div>

              {/* Culinary & cooking video reels weaving between the parted title words */}
              <div className="el-video-layer" aria-hidden="true">
                <div className="el-video-card el-video-card-1">
                  <video
                    src={aboutVideo1}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />
                </div>

                <div className="el-video-card el-video-card-2">
                  <video
                    src={aboutVideo2}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />
                </div>

                <div className="el-video-card el-video-card-3">
                  <video
                    src={aboutVideo3}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />
                </div>
              </div>

              {/* Calm equilibrium block once the elastic words recoil home */}
              <div className="el-finale">
                <p className="el-finale-copy">
                  You've just entered Bastian Garden City — where plush
                  interiors, ambient lighting, and chic holiday-inspired décor
                  turn dinner into a journey into luxury. Our al fresco sets the
                  mood for Bangalore's most unforgettable romantic evenings,
                  celebrations, and everything in between.
                </p>

                <button type="button" className="el-finale-cta">
                  <span className="el-finale-cta-text">Explore More</span>
                  <span className="el-finale-cta-circle" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            <div className="el-progress-bar" aria-hidden="true">
              <span className="el-progress-fill" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (branch === "empire") {
    return (
      <section className="about-empire-redesign">
        <motion.div
          className="empire-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="empire-badge">Pune</div>
          <h1 className="empire-title">Bastian Empire</h1>

          <div className="empire-text-grid">
            <p>
              Our latest launch in Pune, Bastian Empire depicts the inimitable
              blend of everything that the Bastian brand is known for: bold,
              striking interiors, glorious F&B offerings, and a distinctive vibe
              that feels exciting yet comfortable at the same time.
            </p>
            <p>
              Located in a high-rise, our 220-seater venue is one of Pune's best
              restaurants, taking inspiration from contemporary caves, boasting
              a Cappadocia-inspired entrance, rustic cobblestone flooring, and a
              wabi-sabi aesthetic that seamlessly blends polished and raw
              elements for a truly global aesthetic and experience.
            </p>
            <p>
              The interiors create a chic yet relaxed vibe—perfect for
              Instagram-worthy moments. Unparalleled nightlife elevates the
              energy of the space which seamlessly blend party, perfectly
              crafted cocktails and dining vibes for a great, world-class
              experience.
            </p>
          </div>

          <button className="empire-cta">
            Learn More
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14m-7-7l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </motion.div>
      </section>
    );
  }
};

export default About;
