import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Booking from "./Booking.jsx";
import SkylineWebGL from "./SkylineWebGL.jsx";

// Ultra-HD real Bastian architectural photography (1575px–2520px)
import imgSculptedRoom from "../assets/asset 6.webp";
import imgGrandStair from "../assets/bastian-empire-2.webp";
import imgLanterns from "../assets/asset 28.webp";
import imgSanctuary from "../assets/asset 27.webp";
import imgAlcoves from "../assets/asset 29.webp";
import imgTwilight from "../assets/asset 5.webp";
import imgLounge from "../assets/bastian_top_card.webp";
import food1 from "../assets/post-18.jpg";
import food6 from "../assets/post-19.jpg";
import img12 from "../assets/post-20.jpg";
import video4 from "../assets/video_5.mp4";

const SKYLINE_EXPERIENCES = [
  {
    id: "private-tables",
    label: "Private Sky Tables",
    caption:
      "Here, guests gather for intimate dinners — candlelit cave seating, sculpted stone walls, and whispered conversations.",
    image: imgSculptedRoom,
    alt: "Bastian sculpted candlelit dining room",
  },
  {
    id: "grand-staircase",
    label: "Grand Mezzanine",
    caption:
      "Sweep up the illuminated sculptural staircase overlooking warm amber lounges crafted for unforgettable nights.",
    image: imgGrandStair,
    alt: "Bastian illuminated grand mezzanine staircase",
  },
  {
    id: "golden-lanterns",
    label: "Golden Lanterns",
    caption:
      "Beneath cascading linen and glass lanterns, intimate wooden tables glow with effortless late-night warmth.",
    image: imgLanterns,
    alt: "Bastian glowing linen lantern dining tables",
  },
  {
    id: "sculpted-sanctuary",
    label: "Sculpted Sanctuary",
    caption:
      "Warm stone curves, desert palms, and our signature glowing sanctuary statue frame nights made for celebration.",
    image: imgSanctuary,
    alt: "Bastian sculpted sanctuary corner",
  },
  {
    id: "artisan-alcoves",
    label: "Artisan Alcoves",
    caption:
      "Carved cave booths lined with backlit pottery and soft table lamps — tucked away for slow pours and private toasts.",
    image: imgAlcoves,
    alt: "Bastian illuminated carved booth and pottery alcoves",
  },
  {
    id: "twilight-dining",
    label: "Twilight Dining",
    caption:
      "As cobalt skies meet amber candlelight on the 48th floor, every course unfolds against the glow of the city below.",
    image: imgTwilight,
    alt: "Bastian dining room at twilight",
  },
  {
    id: "skyline-lounge",
    label: "Skyline Lounge",
    caption:
      "Plush sculptural seating framed by soaring glass walls — built for golden hour, fine plates, and panoramic views.",
    image: imgLounge,
    alt: "Bastian sunlit lounge interior",
  },
];

const Gallery = ({ branch }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const sectionRef = useRef(null);

  const activeExperience = SKYLINE_EXPERIENCES[activeIndex];
  const experienceImages = useMemo(
    () => SKYLINE_EXPERIENCES.map((item) => item.image),
    []
  );

  if (branch === "main") {
    return (
      <section
        ref={sectionRef}
        className="ember-showcase"
        aria-label="Bastian dining experiences"
      >
        {/* Three.js WebGL liquid-ripple shader backdrop driven by Lenis + GSAP */}
        <SkylineWebGL
          images={experienceImages}
          activeIndex={activeIndex}
          containerRef={sectionRef}
        />

        {/* Warm cinematic dark scrim keeping rail and editorial typography crisp */}
        <div className="ember-scrim" aria-hidden="true" />

        <div className="ember-inner">
          {/* Left vertical experience list with hairline rail */}
          <nav className="ember-rail" aria-label="Experience highlights">
            <span className="ember-rail-line" aria-hidden="true" />
            <ul className="ember-rail-list">
              {SKYLINE_EXPERIENCES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`ember-rail-item ${isActive ? "active" : ""}`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                    >
                      <span className="ember-rail-dot" aria-hidden="true" />
                      <span className="ember-rail-label">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right editorial display title, caption & circular CTA */}
          <div className="ember-editorial">
            <h2 className="ember-title">
              <span className="ember-title-line">The Skyline</span>
              <span className="ember-title-line">
                R<span className="ember-oo">oo</span>m
              </span>
            </h2>

            <div className="ember-footer-block">
              <div className="ember-caption-slot">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeExperience.id}
                    className="ember-caption"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeExperience.caption}
                  </motion.p>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="ember-cta"
                onClick={() => setIsBookingOpen(true)}
              >
                <span className="ember-cta-text">Book a Table</span>
                <span className="ember-cta-circle" aria-hidden="true">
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
        </div>

        <Booking
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
        />
      </section>
    );
  }

  if (branch === "garden") {
    return (
      <section className="garden-edge-section" aria-label="Garden City brunch showcase">
        {/* Giant edge-bleeding marquee with Card 1 floating cleanly above it */}
        <div className="garden-edge-hero">
          <div className="garden-edge-marquee" aria-hidden="true">
            <div className="garden-edge-marquee-track">
              <span>SUNDAY BRUNCH / GARDEN CITY / DON&apos;T WAIT /&nbsp;</span>
              <span>SUNDAY BRUNCH / GARDEN CITY / DON&apos;T WAIT /&nbsp;</span>
            </div>
          </div>

          <figure className="garden-edge-card garden-edge-card-1">
            <img src={food1} alt="Mexican Paneer Bowl lunch at Bastian" />
          </figure>
        </div>

        {/* Clean zero-overlap editorial grid: crisp copy left, staggered diptych right */}
        <div className="garden-edge-grid">
          <div className="garden-edge-copy">
            <p className="garden-edge-statement">
              <span className="garden-edge-accent">Sunday Brunch</span>{" "}
              confirmed as the cure for Saturday nights. Whether it&apos;s a
              proposal, a celebration, or a private event — we craft
              unforgettable settings.
            </p>

            <a className="garden-edge-cta" href="#menu">
              <span>Explore Menu</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14m-7-7l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className="garden-edge-media-pair">
            <figure className="garden-edge-card garden-edge-card-2">
              <img src={img12} alt="The Brunch Club by Bastian Garden City" />
            </figure>

            <figure className="garden-edge-card garden-edge-card-3">
              <img
                src={food6}
                alt="Signature lunch spread and dessert at Bastian"
              />
            </figure>
          </div>
        </div>
      </section>
    );
  }

  if (branch === "empire") {
    return (
      <section className="video-section">
        <video
          src={video4}
          autoPlay
          loop
          muted
          playsInline
          className="bg-video"
        ></video>

        <div className="overlay"></div>

        <motion.div
          className="content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="content_text">
            <h1>Sip Club Best Bar — Nightlife</h1>
            <p>
              Known for its impeccable bar program, our mixologists surpass
              expectations, setting a new standard in cocktail craft, as the
              city knows it.
            </p>
          </div>
        </motion.div>
      </section>
    );
  }
};

export default Gallery;
