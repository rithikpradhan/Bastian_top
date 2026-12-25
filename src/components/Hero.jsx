import React, { useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import Header from "./Header.jsx";
import Booking from "./Booking.jsx";

import banner from "../assets/banner.webp";
import gardenImg from "../assets/bastian_garden_last.webp";
import empire from "../assets/bastian-empire-2.webp";

// Unique luxury entrance choreography per hero element (no generic vertical slide/pop)
const contentVariants = {
  hidden: { opacity: 1 },
  show: { opacity: 1 },
  exit: {
    opacity: 0,
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
  },
};

// 1. Main title: left-to-right calligraphy ink-stroke wipe + focus settle
const titleVariants = {
  hidden: {
    opacity: 0.15,
    clipPath: "inset(-25% 100% -30% -10%)",
    filter: "blur(6px)",
    letterSpacing: "0.06em",
  },
  show: {
    opacity: 1,
    clipPath: "inset(-25% -12% -30% -10%)",
    filter: "blur(0px)",
    letterSpacing: "0em",
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.12 },
  },
  exit: {
    opacity: 0,
    clipPath: "inset(-25% -10% -30% 100%)",
    filter: "blur(5px)",
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  },
};

// 2. Decorative gold hairline ornament drawing outward from center
const dividerLineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 0.85,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.36 },
  },
  exit: {
    scaleX: 0,
    opacity: 0,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
};

const dividerDiamondVariants = {
  hidden: { scale: 0, rotate: 0, opacity: 0 },
  show: {
    scale: 1,
    rotate: 45,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.32 },
  },
  exit: {
    scale: 0,
    rotate: 90,
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

// 3. Subtitle: symmetric center-out aperture curtain + tracking bloom
const subtitleVariants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(-25% 50% -30% 50%)",
    filter: "blur(5px)",
    letterSpacing: "0.14em",
  },
  show: {
    opacity: 1,
    clipPath: "inset(-25% -12% -30% -12%)",
    filter: "blur(0px)",
    letterSpacing: "0.01em",
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.42 },
  },
  exit: {
    opacity: 0,
    clipPath: "inset(-25% 50% -30% 50%)",
    filter: "blur(4px)",
    transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
  },
};

// 4. Description: word-by-word optical rack-focus (blur + micro horizontal drift)
const descContainerVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: 0.62 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22 },
  },
};

const descWordVariants = {
  hidden: { opacity: 0, filter: "blur(8px)", x: -6 },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    filter: "blur(4px)",
    transition: { duration: 0.18 },
  },
};

// 5. Eyebrow label: cinema-credit letter-spacing condensation
const eyebrowVariants = {
  hidden: { opacity: 0, letterSpacing: "0.48em", filter: "blur(3px)" },
  show: {
    opacity: 0.92,
    letterSpacing: "0.2em",
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.95 },
  },
  exit: {
    opacity: 0,
    letterSpacing: "0.34em",
    transition: { duration: 0.2 },
  },
};

// 6. Branch buttons: center-out aperture plaque unveil + diagonal gold sheen glint
const buttonGroupVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 1.08 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.24 },
  },
};

const buttonVariants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0% 50% 0% 50% round 6px)",
    filter: "blur(4px)",
  },
  show: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0% round 6px)",
    filter: "blur(0px)",
    transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    clipPath: "inset(0% 50% 0% 50% round 6px)",
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
};

const buttonSheenVariants = {
  hidden: { x: "-140%", opacity: 0 },
  show: {
    x: "260%",
    opacity: [0, 0.9, 0],
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.18 },
  },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

const BRANCH_OPTIONS = [
  { key: "garden", label: "Bastian Garden City" },
  { key: "empire", label: "Bastian Empire" },
  { key: "main", label: "Bastian at the Top" },
];

const Hero = ({ branch, setBranch }) => {
  const heroRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  // Scroll trigger on hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  // Background parallax + fade
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 0]);

  const branchData = {
    main: {
      title: "Bastian",
      subtitle: "At the Top",
      desc: "Experience fine dining at Bastian Restaurant — where flavor, elegance, and service create unforgettable moments.",
      bgImage: banner,
    },
    garden: {
      title: "Bastian",
      subtitle: "Garden City",
      desc: "Experience the lush greenery and fine dining at our Garden City branch — where nature meets flavor.",
      bgImage: gardenImg,
    },
    empire: {
      title: "Bastian",
      subtitle: "Empire",
      desc: "Step into the heart of luxury dining at Bastian Empire — elegant ambience, unforgettable taste.",
      bgImage: empire,
    },
  };

  const current = branchData[branch];
  const descWords = current.desc.split(" ");

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        ref={heroRef}
        className="hero"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={current.bgImage}
            src={current.bgImage}
            width="1920"
            height="1080"
            alt="Bastian Restaurant"
            className="hero-bg"
            loading="eager"
            fetchpriority="high"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </AnimatePresence>

        <div className="hero-overlay">
          <Header onBookClick={() => setIsOpen(true)} />
          <Booking isOpen={isOpen} onClose={() => setIsOpen(false)} />

          {/* TEXT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={branch}
              className="hero-content"
              variants={contentVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <motion.h1 variants={titleVariants}>{current.title}</motion.h1>

              <div className="hero-divider" aria-hidden="true">
                <motion.span
                  className="hero-divider-line left"
                  variants={dividerLineVariants}
                />
                <motion.span
                  className="hero-divider-diamond"
                  variants={dividerDiamondVariants}
                />
                <motion.span
                  className="hero-divider-line right"
                  variants={dividerLineVariants}
                />
              </div>

              <motion.h2 variants={subtitleVariants}>
                {current.subtitle}
              </motion.h2>

              <motion.p
                className="hero-desc"
                variants={descContainerVariants}
                aria-label={current.desc}
              >
                {descWords.map((word, index) => (
                  <motion.span
                    key={`${branch}-word-${index}`}
                    className="hero-word"
                    variants={descWordVariants}
                    aria-hidden="true"
                  >
                    {word}
                    {index < descWords.length - 1 ? "\u00A0" : ""}
                  </motion.span>
                ))}
              </motion.p>

              <div className="hero-buttons">
                <motion.p
                  className="hero-buttons-label"
                  variants={eyebrowVariants}
                >
                  Visit Our Restaurant&apos;s
                </motion.p>

                <motion.div
                  className="hero-btn"
                  variants={buttonGroupVariants}
                >
                  {BRANCH_OPTIONS.map((option) => (
                    <motion.button
                      key={option.key}
                      className={`branch-btn ${
                        branch === option.key ? "active" : ""
                      }`}
                      onClick={() => setBranch(option.key)}
                      variants={buttonVariants}
                      whileTap={{ scale: 0.96 }}
                    >
                      <motion.span
                        className="branch-btn-sheen"
                        aria-hidden="true"
                        variants={buttonSheenVariants}
                      />
                      <span className="branch-btn-label">{option.label}</span>
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>
    </MotionConfig>
  );
};

export default Hero;
