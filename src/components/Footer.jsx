import React from "react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-nocturne" id="contact">
      {/* Shared golden bridge element flowing from Real Experience into Footer */}
      <div className="shared-bridge" aria-hidden="true">
        <span className="shared-bridge-line" />
        <span className="shared-bridge-orb" />
      </div>

      <div className="footer-nocturne-inner">
        {/* Top meta & social bar */}
        <div className="footer-nocturne-top">
          <span className="footer-meta-text">48th Floor Dining</span>

          <span className="footer-meta-text footer-meta-address">
            Kohinoor Square, Dadar, Mumbai
          </span>

          <div className="footer-meta-actions">
            <div className="footer-icon-group">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-square-btn"
                aria-label="Instagram"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="footer-square-btn"
                aria-label="Twitter"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>

              <a
                href="mailto:reservations@bastian.co.in"
                className="footer-square-btn"
                aria-label="Email reservations"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </a>
            </div>

            <span className="footer-actions-divider" aria-hidden="true" />

            <button
              type="button"
              className="footer-square-btn footer-top-btn"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Monumental metallic display wordmark */}
        <div className="footer-wordmark-wrap" aria-hidden="true">
          <span className="footer-wordmark">Bastian</span>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="footer-nocturne-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-bottom-copy">© 2026 BASTIAN™</p>

          <a href="#cookies" className="footer-bottom-link">
            Cookie Policy
          </a>

          <a href="#terms" className="footer-bottom-link">
            Terms &amp; Conditions
          </a>

          <p className="footer-bottom-credit">Dadar West, Mumbai</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
