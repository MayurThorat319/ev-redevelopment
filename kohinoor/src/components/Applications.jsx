"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./application.module.css";
import stylesAbt from "./about.module.css";

const members = [
  {
    id: 1,
    name: "2025-003 Audit Report of Kohinoor CHS Sanpada",
    src: "https://cdn.evhomes.tech/kohinoor/753bfb26-ffe1-44cc-a8b5-a0af23cbc873-2025-003-audit-report-of-kohinoor-chs-sanpada-(1).pdf",
    type: "pdf",
  },
  {
    id: 2,
    name: "Airport NOC",
    src: "https://cdn.evhomes.tech/kohinoor/4753ec11-ca59-4d10-b3b4-8f8c5829ef9b-airport-noc.pdf",
    type: "pdf",
  },
  {
    id: 3,
    name: "doc05364020250903105835",
    src: "https://cdn.evhomes.tech/kohinoor/ade2188b-5a5f-433c-a7ce-4e68ec041c01-doc05364020250903105835.pdf",
    type: "pdf",
  },
  {
    id: 4,
    name: "kohinoor 79 Application",
    src: "https://cdn.evhomes.tech/kohinoor/3001f379-67b5-44a2-aebd-4b1a2005fc5e-kohinoor-79-application.pdf",
    type: "pdf",
  },
  {
    id: 5,
    name: "Kohinoor CHS",
    src: "https://cdn.evhomes.tech/kohinoor/ba2cc94c-2f63-4dc8-9ae1-f41b2957636d-kohinoor-chs-(1).pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImJhMmNjOTRjLTJmNjMtNGRjOC05YWUxLWY0MWIyOTU3NjM2ZC1rb2hpbm9vci1jaHMtKDEpLnBkZiIsImlhdCI6MTc2NDMyMjY2NX0.WrA1Ft-A77iIRzgyVfLXd_qiug32FgFYiDjh3FvL2qo",
    type: "pdf",
  },
  {
    id: 6,
    name: "kohinoor CHS Letter of Submission of Pending Doc",
    src: "https://cdn.evhomes.tech/kohinoor/6f51f117-13f1-4cd5-9f7c-d15004bc1b94-kohinoor-chs-letter-of-submission-of-pending-doc-for-79a.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjZmNTFmMTE3LTEzZjEtNGNkNS05ZjdjLWQxNTAwNGJjMWI5NC1rb2hpbm9vci1jaHMtbGV0dGVyLW9mLXN1Ym1pc3Npb24tb2YtcGVuZGluZy1kb2MtZm9yLTc5YS5wZGYiLCJpYXQiOjE3NjQzMjI3MTF9.353B1yugpnH2cDL1wGfmbIiIBsYSLIudBH72Nn34Sic",
    type: "pdf",
  },
  {
    id: 7,
    name: "Kohinoor Chs Letter Proposed Redevlopemnt",
    src: "https://cdn.evhomes.tech/kohinoor/07ebe38a-591d-403c-a61d-7538e66c3b42-kohinoor-chs-letter-proposed-redevlopemnt.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjA3ZWJlMzhhLTU5MWQtNDAzYy1hNjFkLTc1MzhlNjZjM2I0Mi1rb2hpbm9vci1jaHMtbGV0dGVyLXByb3Bvc2VkLXJlZGV2bG9wZW1udC5wZGYiLCJpYXQiOjE3NjQzMjI3Mjh9.RkLNBPTHgypJJhLEsWABfCb1N-kpoeR8YVJFr6u1SkM",
    type: "pdf",
  },
  {
    id: 8,
    name: "Kohinoor Chs Ltd Acceptance Letter of Society",
    src: "https://cdn.evhomes.tech/kohinoor/c5f7b399-d8e6-44fb-a67a-394e3668c743-kohinoor-chs-ltd-application-of-noc.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImM1ZjdiMzk5LWQ4ZTYtNDRmYi1hNjdhLTM5NGUzNjY4Yzc0My1rb2hpbm9vci1jaHMtbHRkLWFwcGxpY2F0aW9uLW9mLW5vYy5wZGYiLCJpYXQiOjE3NjQzMjI4NzN9.G3tk10nFfljtBFtuFMJmXq5SLuc1C_cD4ib0e1nN3Ls",
    type: "pdf",
  },
  {
    id: 9,
    name: "Kohinoor chs Ltd Application of NOC",
    src: "https://cdn.evhomes.tech/kohinoor/c5f7b399-d8e6-44fb-a67a-394e3668c743-kohinoor-chs-ltd-application-of-noc.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImM1ZjdiMzk5LWQ4ZTYtNDRmYi1hNjdhLTM5NGUzNjY4Yzc0My1rb2hpbm9vci1jaHMtbHRkLWFwcGxpY2F0aW9uLW9mLW5vYy5wZGYiLCJpYXQiOjE3NjQzMjI4NzN9.G3tk10nFfljtBFtuFMJmXq5SLuc1C_cD4ib0e1nN3Ls",
    type: "pdf",
  },
  {
    id: 10,
    name: "Kohinoor Chs Ltd Approval For Structural Audit",
    src: "https://cdn.evhomes.tech/kohinoor/c85db2c8-0844-4f8f-8dee-147fb4bba72a-kohinoor-chs-ltd-approval-for-structural-audit.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImM4NWRiMmM4LTA4NDQtNGY4Zi04ZGVlLTE0N2ZiNGJiYTcyYS1rb2hpbm9vci1jaHMtbHRkLWFwcHJvdmFsLWZvci1zdHJ1Y3R1cmFsLWF1ZGl0LnBkZiIsImlhdCI6MTc2NDMyMjk0M30.5_jlJStHx8vhc5Wb9qvOVMTaVVKbkA3FGoAIpX2JmWc",
    type: "pdf",
  },

  {
    id: 11,
    name: "Kohinoor Chs Ltd Covering Letter & Final No Regret Offer",
    src: "https://cdn.evhomes.tech/kohinoor/cec64793-5990-45d9-b6b7-d44973afd88d-kohinoor-chs-ltd-covering-letter-&-final-no-regret-offer-in-society.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImNlYzY0NzkzLTU5OTAtNDVkOS1iNmI3LWQ0NDk3M2FmZDg4ZC1rb2hpbm9vci1jaHMtbHRkLWNvdmVyaW5nLWxldHRlci0mLWZpbmFsLW5vLXJlZ3JldC1vZmZlci1pbi1zb2NpZXR5LnBkZiIsImlhdCI6MTc2NDMyMjk3MX0.B1qxew9GfJ01CI7pqyD1HjPu5anN1vZ9-MaT35A1GUM",
    type: "pdf",
  },
  {
    id: 12,
    name: "Kohinoor Chs Ltd Letter for 79A",
    src: "https://cdn.evhomes.tech/kohinoor/8f75a77e-67f7-41cc-8836-e7571fb1a546-kohinoor-chs-ltd-letter-for-79a.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjhmNzVhNzdlLTY3ZjctNDFjYy04ODM2LWU3NTcxZmIxYTU0Ni1rb2hpbm9vci1jaHMtbHRkLWxldHRlci1mb3ItNzlhLnBkZiIsImlhdCI6MTc2NDMyMzA1OH0.Pj3lJo-sf__CwX7Oic9BmI6d0wmpH2TMoawbWXUbALM",
    type: "pdf",
  },
  {
    id: 13,
    name: "Kohinoor Chs Ltd LOI",
    src: "https://cdn.evhomes.tech/kohinoor/66cb2708-5913-4414-b95e-2d7e0ecd8053-kohinoor-chs-ltd-loi.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjY2Y2IyNzA4LTU5MTMtNDQxNC1iOTVlLTJkN2UwZWNkODA1My1rb2hpbm9vci1jaHMtbHRkLWxvaS5wZGYiLCJpYXQiOjE3NjQzMjMwODZ9.58RQR6E84Le8-kVbXy-6GpJcTC2p6WDoczO6-q0GIn8",
    type: "pdf",
  },
  {
    id: 14,
    name: "Kohinoor Chs Ltd No Regret Offer",
    src: "https://cdn.evhomes.tech/kohinoor/c21f604b-bc8b-484d-8d67-9266bc3d955a-kohinoor-chs-ltd-no-regret-offer.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImMyMWY2MDRiLWJjOGItNDg0ZC04ZDY3LTkyNjZiYzNkOTU1YS1rb2hpbm9vci1jaHMtbHRkLW5vLXJlZ3JldC1vZmZlci5wZGYiLCJpYXQiOjE3NjQzMjMxMDB9.EjVfintDT95l0g_zQJdkCImBU5Y5xpfRlQAwU8ReURs",
    type: "pdf",
  },
  {
    id: 15,
    name: "Kohinoor Chs Ltd Pending Documents Of Flats",
    src: "https://cdn.evhomes.tech/kohinoor/c50485e3-a2c6-4804-887b-04ebe9a70edc-kohinoor-chs-ltd-pending-documents-of-flats.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImM1MDQ4NWUzLWEyYzYtNDgwNC04ODdiLTA0ZWJlOWE3MGVkYy1rb2hpbm9vci1jaHMtbHRkLXBlbmRpbmctZG9jdW1lbnRzLW9mLWZsYXRzLnBkZiIsImlhdCI6MTc2NDMyMzM4OH0.2mu-weEBIchgcOkDuyFxdf3NWvosb9uMPJT-KBkfpy0",
    type: "pdf",
  },

  {
    id: 16,
    name: "Kohinoor CHS Submission of Members Consent letter",
    src: "https://cdn.evhomes.tech/kohinoor/0e0bb048-a688-47eb-b72d-106beef74b26-kohinoor-chs-submission-of-members-consent-letter.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjBlMGJiMDQ4LWE2ODgtNDdlYi1iNzJkLTEwNmJlZWY3NGIyNi1rb2hpbm9vci1jaHMtc3VibWlzc2lvbi1vZi1tZW1iZXJzLWNvbnNlbnQtbGV0dGVyLnBkZiIsImlhdCI6MTc2NDMyMzQwNX0.63zdDj57PYBnJ9sDC7doALpDo2uTetziU7dppm-q0XA",
    type: "pdf",
  },

  {
    id: 17,
    name: "KOHINOOR CHS TENDER BOOK",
    src: "https://cdn.evhomes.tech/kohinoor/0f549aa3-ea44-4316-a78b-f9bfe1594435-kohinoor-chs-tender-book.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjBmNTQ5YWEzLWVhNDQtNDMxNi1hNzhiLWY5YmZlMTU5NDQzNS1rb2hpbm9vci1jaHMtdGVuZGVyLWJvb2sucGRmIiwiaWF0IjoxNzY0MzIzNTk1fQ._ka7UDWROJkwA4sC0pXqOcm1QI1D55-fZdtr7PId5Mw",
    type: "pdf",
  },
  {
    id: 18,
    name: "Kohinoor CHS",
    src: "https://cdn.evhomes.tech/kohinoor/a54dd293-37ca-40e4-8b67-075bf395f350-kohinoor-chs.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImE1NGRkMjkzLTM3Y2EtNDBlNC04YjY3LTA3NWJmMzk1ZjM1MC1rb2hpbm9vci1jaHMucGRmIiwiaWF0IjoxNzY0MzIzNjEyfQ.qu41z9KXFiPY2OPrdfr7mwHIptR8_vvjFl0sFl7XS_Y",
    type: "pdf",
  },
  {
    id: 19,
    name: "Kohnoor Chs Ltd Final No Regret Letter Scan",
    src: "https://cdn.evhomes.tech/kohinoor/8380f9c2-6e98-467b-b72d-cc6971f4a796-kohnoor-chs-ltd-final-no-regret-letter-scan.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjgzODBmOWMyLTZlOTgtNDY3Yi1iNzJkLWNjNjk3MWY0YTc5Ni1rb2hub29yLWNocy1sdGQtZmluYWwtbm8tcmVncmV0LWxldHRlci1zY2FuLnBkZiIsImlhdCI6MTc2NDMyMzcwOH0.N35PaK4vdER9DBHzzOrJU053b-3RF4slsB0YrTY7qYE",
    type: "pdf",
  },
  {
    id: 20,
    name: "Kohinoor CHS Submission of Members Consent letter",
    src: "https://cdn.evhomes.tech/kohinoor/0e0bb048-a688-47eb-b72d-106beef74b26-kohinoor-chs-submission-of-members-consent-letter.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjBlMGJiMDQ4LWE2ODgtNDdlYi1iNzJkLTEwNmJlZWY3NGIyNi1rb2hpbm9vci1jaHMtc3VibWlzc2lvbi1vZi1tZW1iZXJzLWNvbnNlbnQtbGV0dGVyLnBkZiIsImlhdCI6MTc2NDMyMzQwNX0.63zdDj57PYBnJ9sDC7doALpDo2uTetziU7dppm-q0XA",
    type: "pdf",
  },
  {
    id: 21,
    name: "Request Letter given to IIT Powai for Revalidation",
    src: "https://cdn.evhomes.tech/kohinoor/83ff07ff-9bcc-4be1-96f5-6a7e09319ecd-request-letter-given-to-iit-powai-for-revalidation.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjgzZmYwN2ZmLTliY2MtNGJlMS05NmY1LTZhN2UwOTMxOWVjZC1yZXF1ZXN0LWxldHRlci1naXZlbi10by1paXQtcG93YWktZm9yLXJldmFsaWRhdGlvbi5wZGYiLCJpYXQiOjE3NjQzMjM3MzR9.FcWCfdfJSqweybYGXEKI1zKgp1fVd1BhdW9MZFwjI0E",
    type: "pdf",
  },
  {
    id: 22,
    name: "Site Elevation and Site Coordinates Certificate For",
    src: "https://cdn.evhomes.tech/kohinoor/54be1047-8fd9-4a4a-b557-54a768d23702-site-elevation-and-site-coordinates-certificate-for-kohinoor-chs-sld---copy.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjU0YmUxMDQ3LThmZDktNGE0YS1iNTU3LTU0YTc2OGQyMzcwMi1zaXRlLWVsZXZhdGlvbi1hbmQtc2l0ZS1jb29yZGluYXRlcy1jZXJ0aWZpY2F0ZS1mb3Ita29oaW5vb3ItY2hzLXNsZC0tLWNvcHkucGRmIiwiaWF0IjoxNzY0MzIzNzUzfQ.cdC9xazvKdfJze9mf1elkumTlvJOkV9nUbzDsnNAYzk",
    type: "pdf",
  },
  {
    id: 23,
    name: "Technical Bid & Financila Bid of Kohinoor Chs Ltd",
    src: "https://cdn.evhomes.tech/kohinoor/49df18c6-97e9-4f9e-8c4c-3e1cad88227d-technical-bid-&-financila-bid-of-kohinoor-chs-ltd.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjQ5ZGYxOGM2LTk3ZTktNGY5ZS04YzRjLTNlMWNhZDg4MjI3ZC10ZWNobmljYWwtYmlkLSYtZmluYW5jaWxhLWJpZC1vZi1rb2hpbm9vci1jaHMtbHRkLnBkZiIsImlhdCI6MTc2NDMyMzc2N30.zsuPdko2qt1AVMI6mlW0o6q9vJqIRb5JCBOBqbF86K4",
    type: "pdf",
  },

  {
    id: 24,
    name: "Undertaking of authorization Letter of Kohininoor Chs Ltd ",
    src: "https://cdn.evhomes.tech/kohinoor/b671b818-d3e0-4765-b1bc-32768d4a3210-undertaking-of-authorization-letter-of-kohininoor-chs-ltd---copy.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImI2NzFiODE4LWQzZTAtNDc2NS1iMWJjLTMyNzY4ZDRhMzIxMC11bmRlcnRha2luZy1vZi1hdXRob3JpemF0aW9uLWxldHRlci1vZi1rb2hpbmlub29yLWNocy1sdGQtLS1jb3B5LnBkZiIsImlhdCI6MTc2NDMyMzkzM30.DpS74lDEKnZKNUekuFUwvMS0X53inPkr5iPPXJyZK4Y",
    type: "pdf",
  },
  {
    id: 25,
    name: "Tender Notice of Kohinoor chs Ltd.",
    src: "https://cdn.evhomes.tech/kohinoor/423b309b-7382-4de3-9634-e39f3818f63d-tender-notice-of-kohinoor-chs-ltd.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6IjQyM2IzMDliLTczODItNGRlMy05NjM0LWUzOWYzODE4ZjYzZC10ZW5kZXItbm90aWNlLW9mLWtvaGlub29yLWNocy1sdGQucGRmIiwiaWF0IjoxNzY0MzIzNzg4fQ.A7FSBrK74AB2dNnYXYxWSsyFt8QPdfV2tjZ7LpBBeF0",
    type: "pdf",
  },
  {
    id: 26,
    name: "Kohinoor chs Ltd Revised 79A NOC",
    src: "https://cdn.evhomes.tech/kohinoor/d136b09a-55eb-45b0-9c8f-c7386dbc9673-kohinoor-chs-ltd-revised-79a-noc.pdf?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxlbmFtZSI6ImQxMzZiMDlhLTU1ZWItNDViMC05YzhmLWM3Mzg2ZGJjOTY3My1rb2hpbm9vci1jaHMtbHRkLXJldmlzZWQtNzlhLW5vYy5wZGYiLCJpYXQiOjE3NjQzMjMyOTB9.veEDmDe6Xn3AyOn-jtxWGWeyRhW2Mv4VzgUA1fgWDXA",
    type: "pdf",
  },
];

const Applications = () => {
  const [selectedPdf, setSelectedPdf] = useState(null);
  const videoGalleryRef = useRef(null);

  useEffect(() => {
    const container = videoGalleryRef.current;
    if (!container) return;

    const scrollAmount = 50;

    const interval = setInterval(() => {
      if (!container) return;

      const atEnd =
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 5;

      if (atEnd) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scroll = (direction) => {
    const container = videoGalleryRef.current;
    const scrollAmount = 300;
    if (container) {
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleDownload = (url, name) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className={styles.commMemberContainer}>
        <div className={stylesAbt.commHeadline}>
          <span className={stylesAbt.leftdesigns}>
            <img src="/kohinoor/images/sidedesigns.png" alt="side" />
          </span>
          Applications
          <span className={stylesAbt.rightdesigns}>
            <img src="/kohinoor/images/sidedesigns.png" alt="side" />
          </span>
        </div>

        <div className={styles.membersContainer}>
          <button
            className={styles.navButton}
            onClick={() => scroll("left")}
            aria-label="Scroll Left"
          >
            &#8249;
          </button>

          <div className={styles.videoGallery} ref={videoGalleryRef}>
            {members.map((member) => (
              <div key={member.id} className={styles.pdfCard}>
                {member.type === "pdf" ? (
                  <div className={styles.pdfContainer}>
                    {/* PDF Preview */}
                    <div className={styles.pdfPreview}>
                      <iframe
                        src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                          member.src
                        )}`}
                        style={{ width: "100%", height: "100vh" }}
                        className={styles.embeddedPdf}
                        title={member.name}
                        loading="lazy"
                      />
                      <div className={styles.pdfOverlay}>
                        <button
                          className={styles.viewButton}
                          onClick={() => setSelectedPdf(member)}
                        >
                          View PDF
                        </button>
                      </div>
                    </div>

                    {/* PDF Name and Actions */}
                    <div className={styles.pdfInfo}>
                      <div className={styles.pdfName}>{member.name}</div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={member.src || "/placeholder.svg"}
                    alt={member.name}
                    className={styles.memberImage}
                  />
                )}
              </div>
            ))}
          </div>

          <button
            className={styles.navButton}
            onClick={() => scroll("right")}
            aria-label="Scroll Right"
          >
            &#8250;
          </button>
        </div>

        <div className={stylesAbt.partitionDes}>
          <img src="/kohinoor/images/partition.png" alt="image" width={300} />
        </div>
      </div>

      {/* PDF Modal */}
      {selectedPdf && (
        <div
          className={styles.pdfModalOverlay}
          onClick={() => setSelectedPdf(null)}
        >
          <div
            className={styles.pdfModalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.pdfCloseBtn}
              onClick={() => setSelectedPdf(null)}
            >
              ✕
            </button>

            {/* PDF Header with Name */}
            <div className={styles.pdfHeader}>
              <h3>{selectedPdf.name}</h3>
            </div>
 
            <div className={styles.pdfViewerContainer}>
              <iframe
                src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                  selectedPdf.src
                )}`}
                style={{ width: "100%", height: "100vh" }}
                className={styles.fullPdfViewer}
                title="PDF Viewer"
              />
            </div>

            {/* PDF Actions */}
            <div className={styles.pdfModalActions}>
              <button
                className={styles.pdfActionButton}
                onClick={() =>
                  handleDownload(selectedPdf.src, selectedPdf.name)
                }
              >
                Download PDF
              </button>
              <button
                className={styles.pdfActionButton}
                onClick={() => setSelectedPdf(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Applications;
