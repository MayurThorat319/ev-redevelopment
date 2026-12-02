"use client";

import { useState, useEffect } from "react";
import {
  FaTimes,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";
import styles from "./welcome-dialog.module.css";

export default function WelcomeDialog() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  if (!isOpen) return null;

  return (
    <div className={styles.dialogOverlay} onClick={() => setIsOpen(false)}>
      <div
        className={styles.dialogContent}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          onClick={() => setIsOpen(false)}
          aria-label="Close dialog"
        >
          <FaTimes />
        </button>

        <div className={styles.dialogBody}>
          <h2 className={styles.dialogTitle}>Upcoming Events</h2>
          <p className={styles.dialogText}>
            Discover and stay updated with our upcoming event and gatherings.
          </p>

          <div className={styles.dialogFeatures}>
            <div className={styles.feature}>
              <div className={styles.featureIconWrapper}>
                <FaCalendarAlt className={styles.featureIcon} />
              </div>
              <span>79A Meeting - 09/11/2025</span>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureIconWrapper}>
                <FaMapMarkerAlt className={styles.featureIcon} />
              </div>
              <span>Maratha Bhavan, Sector 8, Sanpada</span>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureIconWrapper}>
                <FaUsers className={styles.featureIcon} />
              </div>
              <span>Liladhar Parab Architects & Designers</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
