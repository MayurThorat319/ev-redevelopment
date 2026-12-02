"use client";

import React, { useEffect, useState } from "react";
import styles from "./events.module.css";
import stylesAbt from "./about.module.css";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUserTie,
  FaBuilding,
  FaTimes,
  FaFilePdf,
} from "react-icons/fa";

const Events = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const commonDetails = {
    venue:
      "Maratha Banquets, Sector 8, Sanpada, Navi Mumbai, Maharashtra 400705",

    building:
      "Kohinoor Co-operative Housing Society Ltd., Building No. B34 to B42, Plot No. 34, Sector 8, Sanpada, Navi Mumbai, Maharashtra 400705.",

    pmc: "Liladhar Parab Architects & Designers",
  };

  const galleryImages = [
    {
      src: "/kohinoor/images/image11.jpeg",
      alt: "Kohinoor CHSL 79A Meeting",
    },
    {
      src: "/kohinoor/images/image9.jpeg",
      alt: "Kohinoor society member registration",
    },
    {
      src: "/kohinoor/images/image10.jpeg",
      alt: "Kohinoor society meeting",
    },
    {
      src: "/kohinoor/images/image7.jpeg",
      alt: "Kohinoor CHSL event",
    },
    {
      src: "/kohinoor/images/image8.jpeg",
      alt: "Kohinoor CHSL redevelopment meeting",
    },
  ];

  const events = [
    {
      title: "Letter from Society to CIDCO of SGM of Society",
      date: "11/03/2021",
    },
    {
      title:
        "Letter from Society to CIDCO for Annual General Meeting for Members only",
      date: "22/07/2022",
    },
    {
      title:
        "Letter from Society to CIDCO of Annual General Meeting for Members only",
      date: "07/12/2022",
    },
    {
      title: "Annual General Meeting of Society",
      date: "25/12/2022",
    },
    {
      title: "Letter from Society to CIDCO for SGM of the Members",
      date: "14/02/2023",
    },
    {
      title: "Special General Meeting of Society",
      date: "05/03/2023",
    },
    {
      title:
        "Letter from Society to CIDCO For Your Apointment for architect & PMC for carrying out proposed redevlopment of society",
      date: "22/03/2023",
    },
    {
      title:
        "Letter from Society to CIDCO for Submission of the Society's audited report for the year 2022-23 and the miniutes of the AGM",
      date: "06/09/2023",
    },
    {
      title:
        "Letter from Society to CIDCO for all the members of the society are informed that the feasibility report of the society redevlopment has been received from PMC.",
      date: "13/12/2023",
    },
    {
      title: "Special General Meeting of Society",
      date: "07/01/2024",
    },
    {
      title:
        "Letter from Society to CIDCO for regarding Submission of feasibility report from PMC and copy of consent resolution of society members.",
      date: "17/01/2024",
    },
    {
      title:
        "Letter from Society to CIDCO for Special General Metting (SGM) the Developer Under Section 79A",
      date: "30/04/2024",
    },
    {
      title: "Notice of meeting Letter from Society to PMC",
      date: "05/05/2024",
    },
    {
      title: "Special General Meeting of Society",
      date: "11/05/2024",
    },
    {
      title: "Special General Meeting of Society",
      date: "26/05/2024",
    },
    {
      title: "Tender Advertised in Newspaper",
      date: "06/06/2024",
    },
    {
      title: "Tender book collected",
      date: "24/06/2024",
    },
    {
      title: "Tender submission",
      date: "01/07/2024",
    },
    {
      title: "Minutes of Meeting of Society & PMC",
      date: "07/07/2024",
    },
    {
      title: "Module Unit Plan For Society List of Projects ongoing & Completed.",
      date: "25/07/2024",
    },
    {
      title:
        "Letter from Society to CIDCO for Annual General Meeting for Members only",
      date: "26/07/2024",
    },
    {
      title: "Letter from Society to CIDCO for Notice of Meeting",
      date: "28/07/2024",
    },
    {
      title: "Minutes of Meeting of Society",
      date: "03/08/2024",
    },
    {
      title: "Special General Meeting of Society",
      date: "11/08/2024",
    },
    {
      title:
        "Letter from Society to CIDCO for Special General Meeting (SGM) Members only",
      date: "13/10/2024",
    },
    {
      title: "Minutes of Meeting of Society",
      date: "27/10/2024",
    },
    {
      title: "Revised Tender Offer for Society",
      date: "28/10/2024",
    },
    {
      title: "Covering Letter for the Revised Tender offer for Society",
      date: "28/10/2024",
    },
    {
      title:
        "Letter from Society to CIDCO for regarding submission of the special AGM held for the redevelopment of the society. 8th meeting dated 26/05/2024",
      date: "18/12/2024",
    },
    {
      title:
        "Letter From Society to CIDCO for regarding submission of a copy of the minutes of the special general meeting held for the redevelopment of the society (meeting dated 27/10/2024)",
      date: "25/12/2024",
    },
    {
      title: "Final No Regret Offer letter for Society",
      date: "10/01/2025",
    },
    {
      title: "Covering Letter for Final No Regret Offer letter for Society",
      date: "10/01/2025",
    },
    {
      title:
        "MOM For Discussion About the Procedure of 79A, C1 Declaration, D.A",
      date: "20/01/2025",
    },
    {
      title:
        "Letter From society to NMMC for Request to Declare our Society as Dengerous Under C1 Category to its Diapidated Condition",
      date: "30/01/2025",
    },
    {
      title:
        "Letter From Society to EVHCPL Letter of Intent for Redevelopment of Society",
      date: "14/01/2025",
    },
    {
      title:
        "Letter From EVHCPL to Society Acceptance letter for Appointment as a Developer to Carry out Your Proposed Redevelopment of Society",
      date: "22/01/2025",
    },
    {
      title:
        "Letter from Society to EVHCPL for regarding submission of all the papers",
      date: "28/02/2025",
    },
    {
      title: "Project Feasibility Report",
      date: "06/03/2025",
    },
    {
      title:
        "Letter From EVHCPL to Society for Submission of Pending Documents for 79A Procedure",
      date: "08/03/2025",
    },
    {
      title:
        "Letter from Society to CIDCO for Request for Issuance of (Commencement Certificate - CC)",
      date: "16/03/2025",
    },
    {
      title: "Letter From PMC for Proposed Redevelopment of Kohinoor CHSL",
      date: "19/03/2025",
    },
    {
      title: "First SGBM of Society for Redevelopment",
      date: "05/03/2023",
    },
    {
      title:
        "Letter From Society For Granting Permission For Submission of 79A, & C1 Application",
      date: "21/03/2025",
    },
    {
      title:
        "Letter from Society to EVHCPL for Submission of pending Documents",
      date: "23/04/2025",
    },
    {
      title:
        "Letter from CIDCO to Society for Rtegardin Clarification of OC & CC.",
      date: "28/04/2025",
    },
    {
      title: "Special General Meeting of Society",
      date: "30/04/2025",
    },
    {
      title:
        "Letter from Society for Appointing Techno Consulting Engineers & Contractors",
      date: "24/05/2025",
    },
    {
      title: "Quotation received from Destech for Structural Audit",
      date: "31/05/2025",
    },
    {
      title:
        "WO to issued for Appointment of Conultancy Services for AAI Height",
      date: "07/06/2025",
    },
    {
      title: "WO to issued to Destech (IIT Structural Report)",
      date: "17/06/2025",
    },
    {
      title: "Request for Obtain a validity Certificate from IIT Mumbai",
      date: "20/07/2025",
    },
    {
      title:
        "Request letter given to IIT, Powai for Revalidation of the Structural Audit Report of the Society",
      date: "21/07/2025",
    },
    {
      title: "Structural Audit Report Received from Destech",
      date: "21/07/2025",
    },
    {
      title: "Peer Review of Structural Audit Report received from IIT Powai",
      date: "22/07/2025",
    },
    {
      title:
        "NOC for Height Clearance received from Airport Authority of India",
      date: "05/08/2025",
    },
    {
      title:
        "Letter given by the Society to CIDCO for the Appointment of Registrar for 79A",
      date: "16/09/2025",
    },
    {
      title:
        "Application along with Peer Review of Structural Audit Report of IIT Powai given by PMC Liladhar Parab to NMMC for C1 Declaration",
      date: "28/08/2025",
    },
    {
      title:
        "Letter received from the Society for 79A Held on Sunday, 09-11-2025 10.00 AM at Maratha Bhavan Sec - 8 Sanpada",
      date: "29/10/2025",
    },
    {
      title:
        "Letter given to the Society of submission of Member's Consent",
      date: "10/11/2025",
    },
    {
      title: "79A Noc Received from NMMMC",
      date: "10/11/2025",
    },
    {
      title:
        "Letter From Society to EVHCPL Letter of Intent for Redevelopment of Society",
      date: "22/11/2025",
    },
    {
      title: "C1 Certificate From NMMC",
      date: "30/04/2026",
    },
    {
      title: "Application Letter from Society for C1 Certificate copy",
      date: "16/05/2026",
    },
    {
      title: "DA Finalization",
      date: "04/07/2026",
    },
    {
      title: "DA Finalization",
      date: "23/07/2026",
    },
    {
      title:
        "Undertaking to pay Rent Temporary Society Office Prmises During Redevlopment",
      date: "24/07/2026",
    },
    {
      title:
        "Grant of 10% Discount to Existing Members Purchasing Additional Area and Payment Terms",
      date: "24/07/2026",
    },
    {
      title:
        "Addendum/ Clarification regarding Corpus Fund Payment for Sale Component Buyers, Extended Brokerage Payment and montly Rent Payments",
      date: "24/07/2026",
    },
  ];

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedImage]);

  return (
    <>
      <section className={styles.mainContainer}>
        <div className={styles.eventsContainer}>
          <div className={styles.sectionHeading}>
            <h2>Successful Events</h2>
          </div>

          <div className={styles.mainEventBox}>
            <div className={styles.detailsSection}>
              <div className={styles.eventGallery}>
                <button
                  type="button"
                  className={styles.mainPhoto}
                  onClick={() => setSelectedImage(galleryImages[0])}
                  aria-label="View 79A Meeting image"
                >
                  <img
                    src={galleryImages[0].src}
                    alt={galleryImages[0].alt}
                  />

                  <div className={styles.mainPhotoShade} />

                  <div className={styles.photoOverlay}>
                    <span className={styles.eventTag}>Successful Event</span>

                    <h3>79A Meeting</h3>

                    <div className={styles.photoDate}>
                      <FaCalendarAlt />
                      <span>09 November 2025</span>
                    </div>
                  </div>

                  <span className={styles.viewPhoto}>View Photo</span>
                </button>

                <div className={styles.sidePhotos}>
                  {galleryImages.slice(1).map((image, index) => (
                    <button
                      type="button"
                      key={image.src}
                      className={styles.smallPhoto}
                      onClick={() => setSelectedImage(image)}
                      aria-label={`View event photo ${index + 2}`}
                    >
                      <img src={image.src} alt={image.alt} />

                      <div className={styles.thumbnailShade} />

                      <span className={styles.smallPhotoOverlay}>View</span>

                      {/* {index === 3 && (
                        <div className={styles.allPhotosBadge}>
                          <span className={styles.photoCount}>5</span>
                          <span>Photos</span>
                        </div>
                      )} */}
                    </button>
                  ))}

                  <a
                    href="/kohinoor/images/event.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.smallPhoto} ${styles.pdfPhoto}`}
                    aria-label="Open 79A Meeting event PDF"
                  >
                    <FaFilePdf className={styles.pdfIcon} aria-hidden="true" />
                    <span className={styles.pdfText}>Minutes Of Meeting</span>
                    <span className={styles.pdfAction}>View PDF</span>
                  </a>
                </div>
              </div>

              <div className={styles.detailsContent}>
                <div className={styles.detailsList}>
                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <FaMapMarkerAlt />
                    </div>

                    <div className={styles.detailText}>
                      <span className={styles.detailLabel}>Venue</span>
                      <p>{commonDetails.venue}</p>
                    </div>
                  </div>

                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <FaBuilding />
                    </div>

                    <div className={styles.detailText}>
                      <span className={styles.detailLabel}>Building</span>
                      <p>{commonDetails.building}</p>
                    </div>
                  </div>

                  <div className={styles.detailItem}>
                    <div className={styles.detailIcon}>
                      <FaUserTie />
                    </div>

                    <div className={styles.detailText}>
                      <span className={styles.detailLabel}>PMC</span>
                      <p>{commonDetails.pmc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.timelineHeader}>
              <div>
                <span className={styles.timelineSmall}>Society Journey</span>
                <h3>Event Timeline</h3>
              </div>

              <span className={styles.scrollHint}>Scroll to explore</span>
            </div>

            <div className={styles.scrollEvents}>
              {events.map((event, index) => (
                <div
                  className={styles.eventRow}
                  key={`${event.title}-${event.date}-${index}`}
                >
                  <div className={styles.eventLeft}>
                    <div className={styles.eventNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className={styles.eventLine}>
                      <span className={styles.eventDot} />
                    </div>

                    <div className={styles.eventContent}>
                      <span className={styles.eventLabel}>
                        Event {index + 1}
                      </span>

                      <h4>{event.title}</h4>
                    </div>
                  </div>

                  <div className={styles.eventDate}>
                    <FaCalendarAlt />
                    <span>{event.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={stylesAbt.partitionDes}>
            <img
              src="/kohinoor/images/partition.png"
              alt="partition"
              width={300}
            />
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className={styles.lightbox}
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <FaTimes />
          </button>

          <div
            className={styles.lightboxContent}
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </div>
        </div>
      )}
    </>
  );
};

export default Events;