"use client";

import React, { useEffect, useState } from "react";
import stylesAbt from "./about.module.css";
import styles from "./MahaPuja.module.css";

const photos = [
  {
    src: "/kohinoor/images/mahaMain.jpeg",
    alt: "Felicitation during Maha Pooja",
  },
  {
    src: "/kohinoor/images/maha1.jpeg",
    alt: "Members gathered for the ceremony",
  },
  {
    src: "/kohinoor/images/maha2.jpeg",
    alt: "Group photo of society members",
  },
  {
    src: "/kohinoor/images/maha3.jpeg",
    alt: "Shawl felicitation ceremony",
  },
  {
    src: "/kohinoor/images/maha4.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha5.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha6.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha7.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha8.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha9.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha10.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha11.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha12.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha13.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha14.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha15.jpeg",
    alt: "Committee members on stage",
  },
  {
    src: "/kohinoor/images/maha16.jpeg",
    alt: "Committee members on stage",
  },
];

const Mahapuja = () => {
  const [showGallery, setShowGallery] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const previewPhotos = photos.slice(0, 5);

  useEffect(() => {
    if (!showGallery && !selectedPhoto) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selectedPhoto) {
          setSelectedPhoto(null);
        } else if (showGallery) {
          setShowGallery(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showGallery, selectedPhoto]);

  const closeGallery = () => {
    setSelectedPhoto(null);
    setShowGallery(false);
  };

  return (
    <section className={styles.mpSection} id="mahapuja">
     <div className={stylesAbt.commContainer}>
       <div className={stylesAbt.commHeadline}>
  <span className={stylesAbt.leftdesigns}>
    <img src="/kohinoor/images/sidedesigns.png" alt="side" />
  </span>

  <span>
    Shree Satyanarayan{" "}
    <br className={stylesAbt.mobileBreak} />
    MahaPuja
  </span>

  <span className={stylesAbt.rightdesigns}>
    <img
      src="/kohinoor/images/sidedesigns.png"
      alt="side"
      height={30}
    />
  </span>
</div>

        <div className={styles.mpGrid}>
          {previewPhotos.map((photo, index) => (
            <figure
              key={photo.src}
              className={`${styles.mpCard} ${
                index === 0 ? styles.mpCardFeature : ""
              }`}
              onClick={() => setSelectedPhoto(photo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedPhoto(photo);
                }
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
              />
            </figure>
          ))}
        </div>

        <div className={styles.mpActions}>
          <button
            type="button"
            className={styles.mpViewAll}
            onClick={() => setShowGallery(true)}
          >
            View All Photos
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {showGallery && (
          <div
            className={styles.galleryOverlay}
            onClick={closeGallery}
            role="presentation"
          >
            <div
              className={styles.galleryModal}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-title"
            >
              <div className={styles.galleryHeader}>
                <div className={styles.galleryHeading}>
                  <h3 id="gallery-title">
                    Mahapuja Gallery
                  </h3>
                </div>
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={closeGallery}
                  aria-label="Close gallery"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="25"
                    height="25"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 6l12 12M18 6L6 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <div className={styles.galleryContent}>
                {photos.map((photo, index) => (
                  <figure
                    key={`${photo.src}-${index}`}
                    className={styles.galleryCard}
                    onClick={() => setSelectedPhoto(photo)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPhoto(photo);
                      }
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        )}
        {selectedPhoto && (
          <div
            className={styles.photoLightbox}
            onClick={() => setSelectedPhoto(null)}
            role="presentation"
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image"
            >
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <div
              className={styles.lightboxImageWrapper}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className={styles.lightboxImage}
              />
            </div>
          </div>
        )}
        <div className={stylesAbt.partitionDes}>
          <img
            src="/kohinoor/images/partition.png"
            alt="image"
            width={300}
          />
        </div>
      </div>
    </section>
  );
};

export default Mahapuja;