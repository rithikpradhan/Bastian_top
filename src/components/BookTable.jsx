import React, { useState } from "react";
import { motion } from "framer-motion";
import Booking from "./Booking.jsx";
import chefBanner from "../assets/book-table-chef.jpg";

const GUEST_OPTIONS = [
  "1 Person",
  "2 Persons",
  "4 Persons",
  "6 Persons",
  "8+ Private Table",
];

const TIME_OPTIONS = [
  "12:00 PM",
  "02:00 PM",
  "07:00 PM",
  "08:30 PM",
  "10:00 PM",
  "11:30 PM",
];

const getTodayISO = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const formatDateShort = (iso) => {
  if (!iso) return "";
  const [yyyy, mm, dd] = iso.split("-");
  if (!yyyy || !mm || !dd) return iso;
  return `${dd}-${mm}-${yyyy.slice(-2)}`;
};

const UserIcon = () => (
  <svg
    className="book-field-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5" />
  </svg>
);

const CalendarIcon = () => (
  <svg
    className="book-field-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17" />
    <path d="M8 3.2v3.6M16 3.2v3.6" />
  </svg>
);

const WatchIcon = () => (
  <svg
    className="book-field-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="5.5" />
    <path d="M12 9.4V12l1.8 1.2" />
    <path d="M9.5 6.8 10 3.2h4l.5 3.6" />
    <path d="M9.5 17.2 10 20.8h4l.5-3.6" />
  </svg>
);

const ChevronDown = () => (
  <svg
    className="book-field-chevron"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const BookTable = () => {
  const [guests, setGuests] = useState("1 Person");
  const [date, setDate] = useState(getTodayISO);
  const [time, setTime] = useState("08:30 PM");
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsBookingOpen(true);
  };

  return (
    <section
      id="book-table"
      className="book-table-section"
      aria-label="Book a table at Bastian"
    >
      <img
        src={chefBanner}
        alt="Chef torching seared scallops in a cast-iron skillet"
        className="book-table-bg"
      />
      <div className="book-table-scrim" aria-hidden="true" />

      <div className="book-table-top">
        <motion.h2
          className="book-table-title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.4 }}
        >
          B<span className="book-table-oo">oo</span>k A Table
        </motion.h2>
      </div>

      <motion.div
        className="book-table-bar-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.35 }}
      >
        <form className="book-table-bar" onSubmit={handleSubmit}>
          <div className="book-fields-card">
            {/* Guests */}
            <label className="book-field">
              <span className="book-field-label">Guests</span>
              <span className="book-field-control">
                <UserIcon />
                <span className="book-value-wrap">
                  <span className="book-mobile-value" aria-hidden="true">
                    {guests}
                  </span>
                  <select
                    className="book-input book-mobile-native"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    {GUEST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown />
                </span>
              </span>
            </label>

            {/* Date */}
            <label className="book-field">
              <span className="book-field-label">Date</span>
              <span className="book-field-control">
                <CalendarIcon />
                <span className="book-value-wrap">
                  <span className="book-mobile-value" aria-hidden="true">
                    {formatDateShort(date)}
                  </span>
                  <input
                    type="date"
                    className="book-input book-mobile-native"
                    value={date}
                    min={getTodayISO()}
                    onChange={(e) => setDate(e.target.value)}
                  />
                  <ChevronDown />
                </span>
              </span>
            </label>

            {/* Time */}
            <label className="book-field">
              <span className="book-field-label">Time</span>
              <span className="book-field-control">
                <WatchIcon />
                <span className="book-value-wrap">
                  <span className="book-mobile-value" aria-hidden="true">
                    {time}
                  </span>
                  <select
                    className="book-input book-mobile-native"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  >
                    {TIME_OPTIONS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  <ChevronDown />
                </span>
              </span>
            </label>
          </div>

          {/* CTA */}
          <button type="submit" className="book-bar-cta">
            <span className="book-bar-cta-text">Book a Table</span>
            <span className="book-bar-cta-circle" aria-hidden="true">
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
        </form>
      </motion.div>

      <Booking
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </section>
  );
};

export default BookTable;

