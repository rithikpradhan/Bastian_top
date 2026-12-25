import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollChoreography = ({ branch }) => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return undefined;

    // Lenis smooth inertia scroll synced to GSAP ticker
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Live velocity warp hook for Garden City's elastic typography stage
    const elasticCanvas = document.querySelector(".garden-elastic-canvas");
    let warpSkew = null;
    let warpScaleY = null;
    if (elasticCanvas) {
      warpSkew = gsap.quickTo(elasticCanvas, "skewX", {
        duration: 0.45,
        ease: "elastic.out(1, 0.42)",
      });
      warpScaleY = gsap.quickTo(elasticCanvas, "scaleY", {
        duration: 0.45,
        ease: "elastic.out(1, 0.42)",
      });

      lenis.on("scroll", ({ velocity }) => {
        const v = gsap.utils.clamp(-14, 14, velocity * 0.34);
        warpSkew(v * 0.72);
        warpScaleY(1 + Math.min(0.14, Math.abs(v) * 0.0085));
      });
    }

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // ================================================================
      // 1. HERO -> ABOUT US: Sticky 3D Push-Back + Growing About Container
      //    Each element owns ONE dedicated ScrollTrigger (zero conflicts!)
      // ================================================================
      const heroSection = document.querySelector(".hero");
      const heroBg = document.querySelector(".hero-bg");
      const heroContent = document.querySelector(".hero-content");
      const aboutSection = document.querySelector(".about-redesign");

      if (heroSection && aboutSection) {
        // Guaranteed brightness(1), scale(1) at scrollY = 0
        gsap.fromTo(
          heroSection,
          {
            scale: 1,
            y: 0,
            rotateX: 0,
            borderRadius: "0px",
            filter: "brightness(1)",
          },
          {
            scale: 0.86,
            y: 24,
            rotateX: 3.5,
            transformPerspective: 1200,
            borderRadius: "32px",
            filter: "brightness(0.36)",
            ease: "none",
            scrollTrigger: {
              trigger: aboutSection,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          }
        );

        if (heroBg) {
          gsap.fromTo(
            heroBg,
            { scale: 1 },
            {
              scale: 1.07,
              ease: "none",
              scrollTrigger: {
                trigger: aboutSection,
                start: "top bottom",
                end: "top top",
                scrub: true,
              },
            }
          );
        }

        if (heroContent) {
          gsap.fromTo(
            heroContent,
            { y: 0, opacity: 1 },
            {
              y: -48,
              opacity: 0.15,
              ease: "none",
              scrollTrigger: {
                trigger: aboutSection,
                start: "top bottom",
                end: "top 35%",
                scrub: true,
              },
            }
          );
        }
      }

      if (aboutSection) {
        const growStage = aboutSection.querySelector(".about-grow-stage");
        const growFrame = aboutSection.querySelector(".about-grow-frame");
        const aboutVideoGrid = aboutSection.querySelector(
          ".about-bg-video-grid"
        );
        const aboutCards = aboutSection.querySelectorAll(".about-pillar-card");

        // Entry grow lives on INNER .about-grow-stage (never conflicts with outer push-back!)
        if (growStage) {
          gsap.fromTo(
            growStage,
            {
              scale: 0.68,
              borderRadius: "38px",
            },
            {
              scale: 1,
              borderRadius: "0px",
              ease: "none",
              scrollTrigger: {
                trigger: aboutSection,
                start: "top bottom",
                end: "top top",
                scrub: true,
              },
            }
          );
        }

        if (growFrame) {
          gsap.fromTo(
            growFrame,
            {
              borderRadius: "38px",
              opacity: 0.95,
            },
            {
              borderRadius: "0px",
              opacity: 0,
              ease: "none",
              scrollTrigger: {
                trigger: aboutSection,
                start: "top 85%",
                end: "top top",
                scrub: true,
              },
            }
          );
        }

        if (aboutVideoGrid) {
          gsap.fromTo(
            aboutVideoGrid,
            { scale: 1.1, yPercent: -4 },
            {
              scale: 1.02,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: aboutSection,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        aboutCards.forEach((card, i) => {
          const depth = i < 2 ? 26 : 56;
          gsap.fromTo(
            card,
            { y: depth },
            {
              y: -depth * 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: aboutSection,
                start: "top 70%",
                end: "bottom 20%",
                scrub: 1,
              },
            }
          );
        });
      }

      // ================================================================
      // 2. ABOUT -> THE SKYLINE ROOM: Smooth Depth Arrival + Choreographed Text
      // ================================================================
      const emberSection = document.querySelector(".ember-showcase");
      if (emberSection) {
        const railLine = emberSection.querySelector(".ember-rail-line");
        const railItems = emberSection.querySelectorAll(".ember-rail-item");
        const titleLines = emberSection.querySelectorAll(".ember-title-line");
        const footerBlock = emberSection.querySelector(".ember-footer-block");
        const ctaCircle = emberSection.querySelector(".ember-cta-circle");

        // WebGL shader canvas handles the liquid scroll-reveal itself inside SkylineWebGL.jsx;
        // keep this block focused cleanly on synchronized editorial text choreography!

        // Left hairline draws gracefully downward as you enter
        if (railLine) {
          gsap.fromTo(
            railLine,
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: emberSection,
                start: "top 86%",
                end: "top 26%",
                scrub: 0.6,
              },
            }
          );
        }

        // Staggered smooth reveal for each of the 7 interactive rail items
        if (railItems.length) {
          gsap.fromTo(
            railItems,
            { opacity: 0, x: -28 },
            {
              opacity: 1,
              x: 0,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: emberSection,
                start: "top 84%",
                end: "top 22%",
                scrub: 0.6,
              },
            }
          );
        }

        // Opposing focus-to-sharp glide on "The Skyline" / "Room"
        if (titleLines.length >= 2) {
          gsap.fromTo(
            titleLines[0],
            { opacity: 0, x: 48, filter: "blur(8px)" },
            {
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
              ease: "power2.out",
              scrollTrigger: {
                trigger: emberSection,
                start: "top 88%",
                end: "top 28%",
                scrub: 0.65,
              },
            }
          );

          gsap.fromTo(
            titleLines[1],
            { opacity: 0, x: -34, filter: "blur(8px)" },
            {
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
              ease: "power2.out",
              scrollTrigger: {
                trigger: emberSection,
                start: "top 82%",
                end: "top 24%",
                scrub: 0.65,
              },
            }
          );
        }

        // Caption & Book a Table CTA rise smoothly behind the title
        if (footerBlock) {
          gsap.fromTo(
            footerBlock,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: emberSection,
                start: "top 68%",
                end: "top 18%",
                scrub: 0.6,
              },
            }
          );
        }

        if (ctaCircle) {
          gsap.fromTo(
            ctaCircle,
            { scale: 0.55 },
            {
              scale: 1,
              ease: "back.out(1.6)",
              scrollTrigger: {
                trigger: emberSection,
                start: "top 62%",
                end: "top 20%",
                scrub: 0.6,
              },
            }
          );
        }
      }

      // ================================================================
      // 3. SKYLINE ROOM -> TONIGHT'S SPECIAL:
      //    Kinetic 3D Title Hinge + Fanned Card Deck Deal & Gold Foil Flash
      // ================================================================
      const specialsSection = document.querySelector(".specials-section");
      if (specialsSection) {
        const topRule = specialsSection.querySelector(".specials-top-rule");
        const ruleGlint = specialsSection.querySelector(".specials-rule-glint");
        const titleLines = specialsSection.querySelectorAll(
          ".specials-title-line"
        );
        const intro = specialsSection.querySelector(".specials-intro");
        const specialCards = Array.from(
          specialsSection.querySelectorAll(".special-card")
        );

        // Top gold beam + gliding glint
        if (topRule) {
          gsap.fromTo(
            topRule,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 0.85,
              ease: "power2.out",
              scrollTrigger: {
                trigger: specialsSection,
                start: "top 95%",
                end: "top 48%",
                scrub: 0.5,
              },
            }
          );
        }

        if (ruleGlint) {
          gsap.fromTo(
            ruleGlint,
            { xPercent: -120, opacity: 0 },
            {
              xPercent: 420,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: specialsSection,
                start: "top 90%",
                end: "top 24%",
                scrub: 0.55,
              },
            }
          );
        }

        // Bold kinetic 3D hinge unfold on "Tonight's" / "Special" (zero fade!)
        if (titleLines.length >= 2) {
          gsap.fromTo(
            titleLines,
            {
              transformPerspective: 900,
              rotateX: -82,
              y: 42,
              transformOrigin: "center bottom",
            },
            {
              rotateX: 0,
              y: 0,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: {
                trigger: specialsSection,
                start: "top 90%",
                end: "top 34%",
                scrub: 0.5,
              },
            }
          );
        }

        if (intro) {
          gsap.fromTo(
            intro,
            { x: 48, rotate: 2, opacity: 0.25 },
            {
              x: 0,
              rotate: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: specialsSection,
                start: "top 86%",
                end: "top 32%",
                scrub: 0.5,
              },
            }
          );
        }

        // Full 100%-opacity physical deck fan -> dealt 4-card row + gold foil glint!
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1121px)", () => {
          const deckOffsets = [
            { xPercent: 155, y: 42, rotate: -14, scale: 0.92, zIndex: 4 },
            { xPercent: 52, y: -18, rotate: -5, scale: 0.96, zIndex: 3 },
            { xPercent: -52, y: -18, rotate: 5, scale: 0.96, zIndex: 2 },
            { xPercent: -155, y: 42, rotate: 14, scale: 0.92, zIndex: 1 },
          ];

          const deckTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".specials-grid",
              start: "top 96%",
              end: "top 22%",
              scrub: 0.55,
            },
          });

          specialCards.forEach((card, i) => {
            const cfg = deckOffsets[i] || deckOffsets[0];
            const flash = card.querySelector(".special-card-flash");
            gsap.set(card, { zIndex: cfg.zIndex });

            deckTl.fromTo(
              card,
              {
                xPercent: cfg.xPercent,
                y: cfg.y,
                rotate: cfg.rotate,
                scale: cfg.scale,
                transformOrigin: "center bottom",
              },
              {
                xPercent: 0,
                y: 0,
                rotate: 0,
                scale: 1,
                ease: "power3.out",
                duration: 0.78,
              },
              i * 0.055
            );

            if (flash) {
              deckTl.fromTo(
                flash,
                { xPercent: -130, opacity: 0 },
                {
                  xPercent: 160,
                  opacity: 0.85,
                  ease: "power2.inOut",
                  duration: 0.5,
                },
                0.35 + i * 0.07
              );
            }
          });
        });

        mm.add("(max-width: 1120px)", () => {
          specialCards.forEach((card, i) => {
            const side = i % 2 === 0 ? -1 : 1;
            const flash = card.querySelector(".special-card-flash");

            const mobTl = gsap.timeline({
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 38%",
                scrub: 0.5,
              },
            });

            mobTl.fromTo(
              card,
              { x: side * 44, rotate: side * 6, scale: 0.92 },
              { x: 0, rotate: 0, scale: 1, ease: "power3.out", duration: 1 },
              0
            );

            if (flash) {
              mobTl.fromTo(
                flash,
                { xPercent: -130, opacity: 0 },
                { xPercent: 160, opacity: 0.75, ease: "power2.inOut", duration: 0.6 },
                0.3
              );
            }
          });
        });
      }

      // ================================================================
      // 4. TONIGHT'S SPECIAL -> BOOK A TABLE: Typography Zoom Reveal
      // ================================================================
      const bookSection = document.querySelector(".book-table-section");
      if (bookSection) {
        const bookTitle = bookSection.querySelector(".book-table-title");
        const bookBg = bookSection.querySelector(".book-table-bg");

        if (bookTitle) {
          const isMobile = window.matchMedia("(max-width: 640px)").matches;
          gsap.fromTo(
            bookTitle,
            {
              scale: isMobile ? 1.32 : 1.72,
              opacity: 0.14,
              letterSpacing: "0.08em",
              transformOrigin: isMobile ? "center top" : "left top",
            },
            {
              scale: 1,
              opacity: 1,
              letterSpacing: "-0.02em",
              ease: "none",
              scrollTrigger: {
                trigger: bookSection,
                start: "top 90%",
                end: "top 24%",
                scrub: 0.85,
              },
            }
          );
        }

        if (bookBg) {
          gsap.fromTo(
            bookBg,
            { scale: 1.15, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: bookSection,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }

      // ================================================================
      // 5. BOOK A TABLE -> REAL EXPERIENCE:
      //    3D Vertical Louver Shutter Flip + Skew Snap Title + Coin-Flip Stars
      //    (Zero zoom-in / zoom-out!)
      // ================================================================
      const expSection = document.querySelector(".real-experience");
      if (expSection) {
        const lamp = expSection.querySelector(".experience-lamp");
        const lampBeam = expSection.querySelector(".lamp-beam");
        const louvers = expSection.querySelectorAll(".exp-louver");
        const titleLines = expSection.querySelectorAll(
          ".experience-title-line"
        );
        const stars = expSection.querySelectorAll(".experience-stars svg");
        const quoteWrap = expSection.querySelector(".experience-quote-wrap");
        const controls = expSection.querySelector(".experience-controls");

        gsap.set(expSection, { clearProps: "clipPath" });

        // Corner lamp light gently breathes in angle around its diagonal aim onto the reviews
        if (lamp) {
          gsap.fromTo(
            lamp,
            { rotate: -2.5 },
            {
              rotate: 2.5,
              ease: "none",
              scrollTrigger: {
                trigger: expSection,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }

        if (lampBeam) {
          gsap.fromTo(
            lampBeam,
            { opacity: 0.25 },
            {
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: expSection,
                start: "top 78%",
                end: "top 24%",
                scrub: 0.65,
              },
            }
          );
        }

        // 4 vertical 3D gold-edged shutters flip open right in the middle of the viewport
        if (louvers.length) {
          gsap.fromTo(
            louvers,
            {
              transformPerspective: 900,
              rotateY: 0,
              opacity: 1,
            },
            {
              rotateY: 96,
              opacity: 0,
              stagger: 0.14,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: expSection,
                start: "top 68%",
                end: "center 46%",
                scrub: 0.75,
              },
            }
          );
        }

        // Kinetic opposing skew-snap headline: zips in slanted and snaps straight right in view
        if (titleLines.length >= 2) {
          gsap.fromTo(
            titleLines[0],
            { x: 110, skewX: -16, opacity: 0.2 },
            {
              x: 0,
              skewX: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: expSection,
                start: "top 74%",
                end: "top 12%",
                scrub: 0.7,
              },
            }
          );

          gsap.fromTo(
            titleLines[1],
            { x: -110, skewX: 16, opacity: 0.2 },
            {
              x: 0,
              skewX: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: expSection,
                start: "top 70%",
                end: "top 10%",
                scrub: 0.7,
              },
            }
          );
        }

        // 5 stars flip like gilded coins in sequence right as you settle on the quote
        if (stars.length) {
          gsap.fromTo(
            stars,
            {
              transformPerspective: 400,
              rotateY: -180,
              opacity: 0.1,
            },
            {
              rotateY: 0,
              opacity: 1,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: expSection,
                start: "top 64%",
                end: "center 50%",
                scrub: 0.65,
              },
            }
          );
        }

        // Quote wipes cleanly from left edge like film text
        if (quoteWrap) {
          gsap.fromTo(
            quoteWrap,
            {
              clipPath: "inset(0% 100% 0% 0%)",
              x: -18,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              x: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: expSection,
                start: "top 66%",
                end: "center 46%",
                scrub: 0.7,
              },
            }
          );
        }

        // Arrows roll horizontally into place
        if (controls) {
          gsap.fromTo(
            controls,
            { x: -64, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: expSection,
                start: "top 58%",
                end: "center 44%",
                scrub: 0.7,
              },
            }
          );
        }
      }

      // ================================================================
      // GARDEN CITY BRANCH: Dive straight through the knockout letter into fullscreen video
      // ================================================================
      const gardenTrack = document.querySelector(".garden-scroll-track");
      if (gardenTrack) {
        const mask = gardenTrack.querySelector(".garden-portal-mask");
        const wordWrap = gardenTrack.querySelector(".garden-portal-word-wrap");
        const videoEl = gardenTrack.querySelector(".garden-portal-video");
        const ui = gardenTrack.querySelector(".garden-portal-ui");

        const gardenTl = gsap.timeline({
          scrollTrigger: {
            trigger: gardenTrack,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
          },
        });

        // Stamp & hint dissolve cleanly right as the dive begins
        if (ui) {
          gardenTl.fromTo(
            ui,
            { opacity: 1, scale: 1 },
            {
              opacity: 0,
              scale: 0.92,
              ease: "power2.out",
              duration: 0.25,
            },
            0
          );
        }

        // Giant knockout word scales massively so the visitor dives right inside the letter
        if (wordWrap) {
          gardenTl.fromTo(
            wordWrap,
            { scale: 1 },
            {
              scale: 46,
              ease: "power3.in",
              duration: 0.85,
            },
            0
          );
        }

        // Fade mask completely out over the final stretch so video is 100% edge-to-edge on all screens
        if (mask) {
          gardenTl.fromTo(
            mask,
            { opacity: 1 },
            {
              opacity: 0,
              ease: "power2.inOut",
              duration: 0.34,
            },
            0.54
          );
        }

        // Subtle counter-zoom depth on the video itself so diving in feels physical
        if (videoEl) {
          gardenTl.fromTo(
            videoEl,
            { scale: 1.14 },
            {
              scale: 1.0,
              ease: "power2.out",
              duration: 0.9,
            },
            0
          );
        }

        // Hold fullscreen video briefly before scrolling down into the story copy
        gardenTl.to({}, { duration: 0.12 });
      }

      // Garden City Elastic Type Scroll Stage: words stretch, bend & morph around each other
      const elasticTrack = document.querySelector(".garden-elastic-track");
      if (elasticTrack) {
        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        const glow = elasticTrack.querySelector(".garden-elastic-glow");
        const progressFill = elasticTrack.querySelector(".el-progress-fill");
        const wBastian = elasticTrack.querySelector(".el-word-bastian");
        const wGarden = elasticTrack.querySelector(".el-word-garden");
        const wCity = elasticTrack.querySelector(".el-word-city");

        const v1 = elasticTrack.querySelector(".el-video-card-1");
        const v2 = elasticTrack.querySelector(".el-video-card-2");
        const v3 = elasticTrack.querySelector(".el-video-card-3");

        const finale = elasticTrack.querySelector(".el-finale");
        const finaleCopy = elasticTrack.querySelector(".el-finale-copy");
        const finaleCta = elasticTrack.querySelector(".el-finale-cta");

        // Initial hidden states for video reels & finale
        gsap.set([v1, v2, v3], { opacity: 0 });
        gsap.set(finale, { opacity: 0, pointerEvents: "none" });
        gsap.set(progressFill, { scaleX: 0 });

        const elTl = gsap.timeline({
          scrollTrigger: {
            trigger: elasticTrack,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.75,
          },
        });

        // Bottom hairline progress
        if (progressFill) {
          elTl.to(progressFill, { scaleX: 1, ease: "none", duration: 1 }, 0);
        }

        // Ambient glow expands warmly during peak video showcase
        if (glow) {
          elTl
            .fromTo(
              glow,
              { scale: 0.72, opacity: 0.45 },
              { scale: 1.32, opacity: 1, ease: "sine.inOut", duration: 0.5 },
              0
            )
            .to(
              glow,
              { scale: 0.96, opacity: 0.65, ease: "sine.inOut", duration: 0.5 },
              0.5
            );
        }

        // ── BEAT 0 (0.00 -> 0.16): Anchor words arrive stretched tall & snap wide ──
        elTl.fromTo(
          wBastian,
          { scaleX: 0.36, scaleY: 2.05, skewX: -16, x: "-10vw", opacity: 0.15 },
          { scaleX: 1.16, scaleY: 0.86, skewX: 4, x: 0, opacity: 1, ease: "power3.out", duration: 0.11 },
          0
        );
        elTl.fromTo(
          wGarden,
          { scaleX: 0.38, scaleY: 2.2, skewX: 0, y: "-12vh", opacity: 0.12 },
          { scaleX: 1.12, scaleY: 0.88, skewX: 0, y: 0, opacity: 1, ease: "power3.out", duration: 0.12 },
          0.02
        );
        elTl.fromTo(
          wCity,
          { scaleX: 0.36, scaleY: 2.05, skewX: 16, x: "10vw", opacity: 0.15 },
          { scaleX: 1.16, scaleY: 0.86, skewX: -4, x: 0, opacity: 1, ease: "power3.out", duration: 0.11 },
          0.03
        );

        // Quick recoil to neutral proportions
        elTl.to(
          [wBastian, wGarden, wCity],
          { scaleX: 1, scaleY: 1, skewX: 0, ease: "elastic.out(1, 0.5)", duration: 0.08 },
          0.11
        );

        // ── BEAT 1 (0.18 -> 0.44): Title parts & culinary video trio blooms in ──
        elTl.to(
          wBastian,
          {
            x: isMobile ? "-12vw" : "-14vw",
            y: isMobile ? "-33vh" : "-31vh",
            scaleX: isMobile ? 1.16 : 1.32,
            scaleY: 0.74,
            skewX: -10,
            opacity: 0.24,
            ease: "power2.inOut",
            duration: 0.16,
          },
          0.18
        );
        elTl.to(
          wGarden,
          {
            x: isMobile ? "14vw" : "18vw",
            y: isMobile ? "33vh" : "31vh",
            scaleX: 0.78,
            scaleY: 1.4,
            skewX: 10,
            opacity: 0.22,
            ease: "power2.inOut",
            duration: 0.16,
          },
          0.18
        );
        elTl.to(
          wCity,
          {
            x: isMobile ? "-16vw" : "-24vw",
            y: isMobile ? "34vh" : "32vh",
            scaleX: 1.24,
            scaleY: 0.78,
            skewX: -10,
            opacity: 0.2,
            ease: "power2.inOut",
            duration: 0.16,
          },
          0.18
        );

        // Center hero culinary reel un-stretches smoothly into focus
        if (v2) {
          elTl.fromTo(
            v2,
            {
              scale: 0.42,
              scaleY: 1.55,
              y: "14vh",
              rotate: -4,
              borderRadius: "140px",
              opacity: 0,
            },
            {
              scale: 1,
              scaleY: 1,
              y: "0vh",
              rotate: 0,
              borderRadius: isMobile ? "18px" : "20px",
              opacity: 1,
              ease: "elastic.out(1, 0.58)",
              duration: 0.22,
            },
            0.2
          );
        }

        // Left & right cooking reels fan out around center
        if (v1) {
          elTl.fromTo(
            v1,
            {
              x: isMobile ? "-34vw" : "-42vw",
              y: isMobile ? "14vh" : "10vh",
              rotate: -18,
              scale: 0.55,
              opacity: 0,
            },
            {
              x: isMobile ? "-24vw" : "-25vw",
              y: isMobile ? "6vh" : "4vh",
              rotate: isMobile ? -10 : -7,
              scale: isMobile ? 0.88 : 0.92,
              opacity: 0.96,
              ease: "elastic.out(1, 0.6)",
              duration: 0.22,
            },
            0.24
          );
        }

        if (v3) {
          elTl.fromTo(
            v3,
            {
              x: isMobile ? "34vw" : "42vw",
              y: isMobile ? "-14vh" : "-10vh",
              rotate: 18,
              scale: 0.55,
              opacity: 0,
            },
            {
              x: isMobile ? "24vw" : "25vw",
              y: isMobile ? "-6vh" : "-4vh",
              rotate: isMobile ? 10 : 7,
              scale: isMobile ? 0.88 : 0.92,
              opacity: 0.96,
              ease: "elastic.out(1, 0.6)",
              duration: 0.22,
            },
            0.26
          );
        }

        // ── BEAT 2 (0.45 -> 0.68): Reels gently orbit & shift depth as title ghosts drift ──
        elTl.to(
          wBastian,
          {
            x: isMobile ? "12vw" : "16vw",
            y: isMobile ? "-32vh" : "-30vh",
            scaleX: 0.8,
            scaleY: 1.38,
            skewX: 12,
            opacity: 0.2,
            ease: "power2.inOut",
            duration: 0.22,
          },
          0.45
        );
        elTl.to(
          wGarden,
          {
            x: isMobile ? "-12vw" : "-18vw",
            y: isMobile ? "33vh" : "30vh",
            scaleX: 1.32,
            scaleY: 0.72,
            skewX: -12,
            opacity: 0.22,
            ease: "power2.inOut",
            duration: 0.22,
          },
          0.45
        );
        elTl.to(
          wCity,
          {
            x: isMobile ? "10vw" : "18vw",
            y: isMobile ? "34vh" : "32vh",
            scaleX: 0.82,
            scaleY: 1.34,
            skewX: 10,
            opacity: 0.2,
            ease: "power2.inOut",
            duration: 0.22,
          },
          0.45
        );

        if (v1) {
          elTl.to(
            v1,
            {
              x: isMobile ? "-20vw" : "-23vw",
              y: isMobile ? "-10vh" : "-7vh",
              rotate: 4,
              scale: isMobile ? 0.94 : 0.98,
              ease: "power2.inOut",
              duration: 0.22,
            },
            0.46
          );
        }
        if (v2) {
          elTl.to(
            v2,
            {
              y: isMobile ? "2vh" : "-3vh",
              scale: isMobile ? 1.04 : 1.06,
              rotate: -2,
              ease: "power2.inOut",
              duration: 0.22,
            },
            0.46
          );
        }
        if (v3) {
          elTl.to(
            v3,
            {
              x: isMobile ? "20vw" : "23vw",
              y: isMobile ? "11vh" : "8vh",
              rotate: -5,
              scale: isMobile ? 0.94 : 0.98,
              ease: "power2.inOut",
              duration: 0.22,
            },
            0.46
          );
        }

        // ── BEAT 3 (0.68 -> 0.94): Video reels stretch away -> Bastian Garden City + Story ──
        if (v1) {
          elTl.to(
            v1,
            {
              x: isMobile ? "-55vw" : "-48vw",
              y: "-24vh",
              scaleX: 1.45,
              scaleY: 0.56,
              rotate: -18,
              opacity: 0,
              ease: "power2.in",
              duration: 0.14,
            },
            0.68
          );
        }
        if (v2) {
          elTl.to(
            v2,
            {
              scale: 0.54,
              scaleY: 1.42,
              y: "-28vh",
              borderRadius: "140px",
              opacity: 0,
              ease: "power2.in",
              duration: 0.14,
            },
            0.69
          );
        }
        if (v3) {
          elTl.to(
            v3,
            {
              x: isMobile ? "55vw" : "48vw",
              y: "24vh",
              scaleX: 1.45,
              scaleY: 0.56,
              rotate: 18,
              opacity: 0,
              ease: "power2.in",
              duration: 0.14,
            },
            0.68
          );
        }

        // Anchor trio recoils home cleanly above center
        elTl.to(
          [wBastian, wGarden, wCity],
          {
            x: 0,
            y: isMobile ? "-17vh" : "-15vh",
            scaleX: 1,
            scaleY: 1,
            skewX: 0,
            opacity: 1,
            stagger: 0.02,
            ease: "elastic.out(1, 0.52)",
            duration: 0.18,
          },
          0.72
        );

        elTl.to(
          finale,
          { opacity: 1, pointerEvents: "auto", duration: 0.08 },
          0.77
        );
        elTl.fromTo(
          finaleCopy,
          { scaleX: 1.24, scaleY: 0.58, y: 34, skewX: -8, opacity: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            y: 0,
            skewX: 0,
            opacity: 1,
            ease: "elastic.out(1, 0.6)",
            duration: 0.16,
          },
          0.77
        );
        elTl.fromTo(
          finaleCta,
          { scaleX: 0.65, scaleY: 1.45, y: 26, opacity: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            y: 0,
            opacity: 1,
            ease: "elastic.out(1, 0.55)",
            duration: 0.14,
          },
          0.81
        );

        // Hold calm readable frame through end of scroll track
        elTl.to({}, { duration: 0.08 }, 0.94);
      }

      // Garden City edge collage: opposing floating photo parallax
      const edgeSection = document.querySelector(".garden-edge-section");
      if (edgeSection) {
        const card1 = edgeSection.querySelector(".garden-edge-card-1");
        const card2 = edgeSection.querySelector(".garden-edge-card-2");
        const card3 = edgeSection.querySelector(".garden-edge-card-3");

        if (card1) {
          gsap.fromTo(
            card1,
            { y: 42 },
            {
              y: -52,
              ease: "none",
              scrollTrigger: {
                trigger: edgeSection,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (card2) {
          gsap.fromTo(
            card2,
            { y: -38 },
            {
              y: 64,
              ease: "none",
              scrollTrigger: {
                trigger: edgeSection,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (card3) {
          gsap.fromTo(
            card3,
            { y: 54 },
            {
              y: -44,
              ease: "none",
              scrollTrigger: {
                trigger: edgeSection,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }

      // ================================================================
      // 6. REAL EXPERIENCE -> FOOTER: Shared-Element Golden Bridge
      // ================================================================
      const footer = document.querySelector(".footer-nocturne");
      const bridgeLine = document.querySelector(".shared-bridge-line");
      const bridgeOrb = document.querySelector(".shared-bridge-orb");
      const wordmark = document.querySelector(".footer-wordmark");

      if (footer && bridgeLine) {
        gsap.fromTo(
          bridgeLine,
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 0.9,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top 98%",
              end: "top 56%",
              scrub: 0.8,
            },
          }
        );
      }

      if (footer && bridgeOrb) {
        gsap.fromTo(
          bridgeOrb,
          { y: -24, scale: 1.25, opacity: 1 },
          {
            y: 120,
            scale: 0.35,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top 96%",
              end: "top 46%",
              scrub: 0.85,
            },
          }
        );
      }

      if (footer && wordmark) {
        gsap.fromTo(
          wordmark,
          {
            y: 68,
            scale: 0.88,
            opacity: 0.35,
            backgroundPosition: "100% 0%",
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            backgroundPosition: "0% 0%",
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top 96%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      }
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 260);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
      if (elasticCanvas) {
        gsap.set(elasticCanvas, { clearProps: "skewX,scaleY" });
      }
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [branch]);

  return null;
};

export default ScrollChoreography;
