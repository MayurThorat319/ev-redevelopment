"use client";

import React, { useEffect, useState } from "react";
import styles from "./gallery.module.css";
import stylesAbt from "./about.module.css";

const photos = [
  {
    src: "/kohinoor/images/image4.jpeg",
    alt: "Society Gallery Photo 1",
  },
  {
    src: "/kohinoor/images/image1.jpeg",
    alt: "Society Gallery Photo 2",
  },
  {
    src: "/kohinoor/images/image2.jpeg",
    alt: "Society Gallery Photo 3",
  },
  {
    src: "/kohinoor/images/image3.jpeg",
    alt: "Society Gallery Photo 4",
  },
  {
    src: "/kohinoor/images/image5.jpeg",
    alt: "Society Gallery Photo 5",
  },
  {
    src: "/kohinoor/images/image6.jpeg",
    alt: "Society Gallery Photo 6",
  },
  // {
  //   src: "/kohinoor/images/image7.jpeg",
  //   alt: "Society Gallery Photo 7",
  // },
  // {
  //   src: "/kohinoor/images/image8.jpeg",
  //   alt: "Society Gallery Photo 8",
  // },
  // {
  //   src: "/kohinoor/images/image9.jpeg",
  //   alt: "Society Gallery Photo 9",
  // },
  // {
  //   src: "/kohinoor/images/image10.jpeg",
  //   alt: "Society Gallery Photo 10",
  // },
  // {
  //   src: "/kohinoor/images/image11.jpeg",
  //   alt: "Society Gallery Photo 11",
  // },
];

const certificatePhoto = {
  src: "/kohinoor/images/Society Reg. Certificate.jpeg",
  alt: "Society Registration Certificate",
};

const Gallery = () => {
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

  const openPhoto = (photo) => {
    setSelectedPhoto(photo);
  };

  return (
    <section className={styles.gallerySection}>
      <div className={stylesAbt.commContainer}>
        <div className={stylesAbt.commHeadline}>
          <span className={stylesAbt.leftdesigns}>
            <img src="/kohinoor/images/sidedesigns.png" alt="side" />
          </span>

          Gallery

          <span className={stylesAbt.rightdesigns}>
            <img
              src="/kohinoor/images/sidedesigns.png"
              alt="side"
              height={30}
            />
          </span>
        </div>

        <div className={styles.galleryPreviewGrid}>
          {previewPhotos.map((photo, index) => (
            <figure
              key={photo.src}
              className={`${styles.previewCard} ${
                index === 0 ? styles.previewCardFeature : ""
              }`}
              onClick={() => openPhoto(photo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openPhoto(photo);
                }
              }}
            >
              <img src={photo.src} alt={photo.alt} />
            </figure>
          ))}
        </div>

        <div className={styles.galleryActions}>
          <button
            type="button"
            className={styles.viewAllButton}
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

        <div className={stylesAbt.partitionDes}>
          <img
            src="/kohinoor/images/partition.png"
            alt="image"
            width={300}
          />
        </div>
       <div>
        <div className={stylesAbt.comm2Headline}>
          Society Registration Certificate
        </div>
        <div
          className={`${styles.societyCertificate} ${styles.galleryContainer}`}
        >
          <img
            src="/kohinoor/images/Society Reg. Certificate.jpeg"
            alt="soceityCertificate"
          />
        </div>
      </div>

        <div className={stylesAbt.partitionDes}>
          <img
            src="/kohinoor/images/partition.png"
            alt="image"
            width={300}
          />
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
                    Gallery
                  </h3>

                  <p>
                    {photos.length} Photos
                  </p>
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
                    onClick={() => openPhoto(photo)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (
                        e.key === "Enter" ||
                        e.key === " "
                      ) {
                        e.preventDefault();
                        openPhoto(photo);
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
      </div>
    </section>
  );
};

export default Gallery;