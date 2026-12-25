import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import guestToast from "../assets/real-guest-1.jpg";
import guestDinnerSpread from "../assets/real-guest-3.jpg";
import guestSmiling from "../assets/real-guest-2.jpg";
import guestRooftopNight from "../assets/real-guest-4.jpg";

const EXPERIENCES = [
  {
    id: "ananya",
    rating: "5",
    quote:
      "“Stepping into Bastian at the Top felt like crossing into another world. The lighting, the music, even the skyline shimmering past the glass — everything was perfectly tuned to the night. It wasn’t just dinner, it was an experience that lingered long after we left.”",
    author: "— Ananya R., Design Director, Mumbai",
    image: guestToast,
    alt: "Guests toasting wine glasses over candlelit city lights",
  },
  {
    id: "rohan",
    rating: "5",
    quote:
      "“Forty-eight floors above Dadar at golden hour is unmatched. Watching the city glow while burrata, handmade pasta, and chilled white wine arrive at the table is a memory we keep coming back to celebrate.”",
    author: "— Rohan K., Architect, South Mumbai",
    image: guestDinnerSpread,
    alt: "Couple toasting wine over a gourmet dinner spread",
  },
  {
    id: "meera",
    rating: "5",
    quote:
      "“Every detail feels deliberate — from the warmth of the cave-lit bar to the precision in every pour. Bastian manages to feel electric and intimate at the exact same moment.”",
    author: "— Meera S., Culinary Writer, Bandra",
    image: guestSmiling,
    alt: "Smiling guest raising a glass of wine during dinner",
  },
  {
    id: "kabir-tara",
    rating: "5",
    quote:
      "“We booked a corner table for our anniversary and ended up closing out the night. The candlelit balcony view, the service, and the atmosphere made it feel effortlessly unforgettable.”",
    author: "— Kabir & Tara M., Founders, Worli",
    image: guestRooftopNight,
    alt: "Candlelit evening dining overlooking night lights",
  },
];

const StarIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2.4l2.92 5.92 6.53.95-4.73 4.6 1.12 6.5L12 17.3l-5.84 3.07 1.12-6.5-4.73-4.6 6.53-.95L12 2.4z" />
  </svg>
);

const RealExperience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = EXPERIENCES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? EXPERIENCES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % EXPERIENCES.length);
  };

  return (
    <section
      id="experiences"
      className="real-experience"
      aria-label="Guest experiences and reviews"
    >
      {/* Warm lamp light anchored at top-left corner, angled straight onto the reviews */}
      <div className="experience-lamp" aria-hidden="true">
        <span className="lamp-wall-halo" />
        <span className="lamp-beam" />
      </div>

      <div className="experience-inner">
        {/* Left: rating, stars, quote & minimal navigation arrows */}
        <div className="experience-left">
          <div className="experience-quote-wrap">
            <div className="experience-rating">
              <span className="experience-rating-value">{current.rating}</span>
              <span className="experience-rating-max">/5</span>
            </div>

            <div className="experience-stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="experience-quote">
                  {current.quote}
                </blockquote>
                <p className="experience-author">{current.author}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="experience-controls">
            <button
              type="button"
              className="experience-nav-btn"
              onClick={handlePrev}
              aria-label="Previous guest story"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m11 6-6 6 6 6" />
              </svg>
            </button>

            <button
              type="button"
              className="experience-nav-btn"
              onClick={handleNext}
              aria-label="Next guest story"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </button>

            <span className="experience-counter">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(EXPERIENCES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Right: overlapping display title + tall candlelit portrait with iris aperture */}
        <div className="experience-right">
          <h2 className="experience-title">
            <span className="experience-title-line">Real</span>
            <span className="experience-title-line">Experience</span>
          </h2>

          <div className="experience-portrait-wrap">
            <div className="experience-portrait-frame">
              <AnimatePresence mode="sync">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  className="experience-portrait-img"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
              <div className="experience-portrait-vignette" aria-hidden="true" />

              {/* 4 vertical 3D gold-edged mechanical louver shutters that flip open on scroll */}
              <div className="experience-louvers" aria-hidden="true">
                <span className="exp-louver" />
                <span className="exp-louver" />
                <span className="exp-louver" />
                <span className="exp-louver" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealExperience;

