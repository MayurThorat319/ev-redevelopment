import { useEffect, useRef, useState } from "react";
import "./App.css";

const photos = [
  { src: "/nakshatra/images/Capitol_mobile.png", label: "Front elevation" },
  { src: "/nakshatra/images/carousel-1.png", label: "Tower perspective" },
  { src: "/nakshatra/images/carousel_2.png", label: "Podium and street frontage" },
];
const proposedPhotos = photos;
const documents: { title: string; subtitle: string; href: string }[] = [];

type IconName =
  | "menu"
  | "close"
  | "arrow"
  | "chevronLeft"
  | "chevronRight"
  | "pin"
  | "phone"
  | "mail"
  | "download"
  | "file"
  | "gem"
  | "leaf"
  | "home"
  | "expand"
  | "check";
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="M5 5l14 14M19 5L5 19" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </>
    ),
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M21 16.4v3a2 2 0 0 1-2.2 2A18.6 18.6 0 0 1 2.6 5.2 2 2 0 0 1 4.6 3h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.8L7.8 11a15 15 0 0 0 5.2 5.2l1.7-1.6a2 2 0 0 1 1.8-.6l2.8.4a2 2 0 0 1 1.7 2Z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 7 9-7" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />
      </>
    ),
    file: (
      <>
        <path d="M6 2h8l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
        <path d="M14 2v6h5M8 13h8M8 17h6" />
      </>
    ),
    gem: (
      <>
        <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
        <path d="M2 9h20M8 3l4 18 4-18" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 4C9 4 4 9 4 16a5 5 0 0 0 5 5c7 0 12-5 11-17ZM5 19c3-5 7-8 12-10" />
      </>
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7" />
      </>
    ),
    expand: (
      <>
        <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#home"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="Nakshatra redevelopment home"
    >
      <svg
        className="brand-mark"
        viewBox="0 0 62 64"
        fill="none"
        aria-hidden="true"
      >
        <path d="M5 55h52" stroke="currentColor" strokeWidth="2" />
        <path
          d="M10 54V27l9-8v35M20 54V15l8-6v45M29 54V5l9 7v42M39 54V19l8-5v40M48 54V28l7 5v21"
          fill="#C99747"
          stroke="#88551C"
          strokeWidth=".85"
        />
        <path
          d="M14 29v19m10-29v29m9-37v37m10-26v26m8-14v14"
          stroke="#FFE6A9"
          strokeWidth="1.5"
        />
      </svg>
      <span className="brand-copy">
        <strong>Nakshatra</strong>
        <small>Redevelopment Project</small>
      </span>
    </a>
  );
}

function useScrollMotion(root: React.RefObject<HTMLDivElement | null>, locked: boolean) {
  const lockedRef = useRef(locked);
  useEffect(() => { lockedRef.current = locked; }, [locked]);

  useEffect(() => {
    const site = root.current;
    if (!site) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};

    const setup = () => {
      dispose();
      if (preference.matches) return;
      const targets = Array.from(site.querySelectorAll<HTMLElement>("[data-reveal]"));
      let observer: IntersectionObserver | undefined;
      let resetObserver: IntersectionObserver | undefined;
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-revealed");

          }
        }, { threshold: 0 });
        resetObserver = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting && !entry.target.contains(document.activeElement)) {
              entry.target.classList.remove("is-revealed");
            }
          }
        }, { threshold: 0, rootMargin: "60px 0px 60px 0px" });
        site.classList.add("motion-ready");
        targets.forEach((element) => {
          observer?.observe(element);
          resetObserver?.observe(element);
        });
      }

      let frame = 0;
      let target = window.scrollY;
      let current = target;
      let previous = 0;
      const clamp = (value: number) => Math.max(0, Math.min(value, document.documentElement.scrollHeight - window.innerHeight));
      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
        current = target = window.scrollY;
      };
      const tick = (time: number) => {
        if (lockedRef.current || document.body.style.overflow === "hidden") { stop(); return; }
        const dt = previous ? Math.min(time - previous, 50) : 16.7;
        previous = time;
        target = clamp(target);
        current += (target - current) * (1 - Math.exp(-dt / 105));
        if (Math.abs(target - current) < 0.7) {
          window.scrollTo({ top: target, behavior: "instant" });
          stop();
          return;
        }
        window.scrollTo({ top: current, behavior: "instant" });
        frame = requestAnimationFrame(tick);
      };
      const wheel = (event: WheelEvent) => {
        if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey || lockedRef.current || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const node = event.target instanceof Element ? event.target : null;
        if (node?.closest(".modal-backdrop, input, textarea, select, [contenteditable], iframe")) return;
        for (let el = node; el && el !== site; el = el.parentElement) {
          if (el instanceof HTMLElement && el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return;
        }
        const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
        if (!delta) return;
        event.preventDefault();
        if (!frame) current = target = window.scrollY;
        target = clamp(target + delta);
        if (!frame) frame = requestAnimationFrame(tick);
      };
      const focus = (event: FocusEvent) => {
        if (!(event.target instanceof Element)) return;
        let element = event.target.closest("[data-reveal]");
        while (element) {
          element.classList.add("is-revealed");
          element = element.parentElement?.closest("[data-reveal]") ?? null;
        }
      };
      window.addEventListener("wheel", wheel, { passive: false });
      window.addEventListener("keydown", stop);
      window.addEventListener("pointerdown", stop);
      window.addEventListener("touchstart", stop, { passive: true });
      window.addEventListener("hashchange", stop);
      site.addEventListener("focusin", focus);
      dispose = () => {
        stop();
        observer?.disconnect();
        resetObserver?.disconnect();
        site.classList.remove("motion-ready");
        targets.forEach((element) => element.classList.remove("is-revealed"));
        window.removeEventListener("wheel", wheel);
        window.removeEventListener("keydown", stop);
        window.removeEventListener("pointerdown", stop);
        window.removeEventListener("touchstart", stop);
        window.removeEventListener("hashchange", stop);
        site.removeEventListener("focusin", focus);
      };
    };
    setup();
    preference.addEventListener("change", setup);
    return () => { preference.removeEventListener("change", setup); dispose(); };
  }, [root]);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);


  const [activePhoto, setActivePhoto] = useState(0);
  const [visionSlide, setVisionSlide] = useState(0);
  const moveVisionSlide = (offset: number) => {
    setVisionSlide(
      (current) =>
        (current + offset + proposedPhotos.length) % proposedPhotos.length,
    );
  };
  const [lightbox, setLightbox] = useState<number | null>(null);
  const photo = photos[activePhoto];
  const siteRef = useRef<HTMLDivElement>(null);
  useScrollMotion(siteRef, lightbox !== null || menuOpen);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const visionTimer = window.setInterval(() => {
      setVisionSlide((current) => (current + 1) % proposedPhotos.length);
    }, 5700);
    return () => window.clearInterval(visionTimer);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox(null);
        setMenuOpen(false);
      }
      if (lightbox !== null && event.key === "ArrowRight")
        setLightbox((i) => ((i ?? 0) + 1) % photos.length);
      if (lightbox !== null && event.key === "ArrowLeft")
        setLightbox((i) => ((i ?? 0) + photos.length - 1) % photos.length);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightbox]);
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const nav = [
    ["Home", "home"],
    ["About", "about"],
    ["Gallery", "gallery"],
    ["Documents", "documents"],
    ["Location", "location"],
  ];
  return (
    <div className="site" id="home" ref={siteRef}>
      <header className="site-header">
        <div className="header-inner container">
          <Brand />
          <nav
            className={`nav ${menuOpen ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            {nav.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={id === "home" ? "nav-active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              className="mobile-enquire"
              href="/#contact"
              onClick={() => setMenuOpen(false)}
            >
              Make an enquiry <Icon name="arrow" size={17} />
            </a>
          </nav>
          <a
            href="/#contact"
            className="button button-dark header-contact"
          >
            <Icon name="phone" size={17} /> Contact Us
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={27} />
          </button>
        </div>
      </header>

      <main>
        <div className="project-return"><a href={`${import.meta.env.BASE_URL}#projects`}>← Back to EV Homes projects</a></div>
        <section className="hero-shell" aria-labelledby="hero-title">
          <div className="hero-section hero-static">
            <div
              className="hero-background" data-reveal="image"
              role="img"
              aria-label="Architectural vision for the Nakshatra redevelopment"
            />
            <div className="hero-tint" />
            <div className="hero-inner container">
              <div className="hero-content" data-reveal="hero">
                <span className="eyebrow hero-eyebrow">NAKSHATRA REDEVELOPMENT</span>
                <h1 id="hero-title">
                  <span className="hero-heading-desktop">
                    <span>Transforming Today</span>
                    <span className="hero-title-small">for a</span>{" "}
                    <span>
                      <em>Better Tomorrow</em>
                    </span>
                  </span>
                  <span className="hero-heading-mobile">
                    <span className="hero-title-small">Transforming Today</span>
                    <span className="hero-title-main">
                      <span className="hero-title-small">for a</span>{" "}
                      <em>Better</em>
                    </span>
                    <span className="hero-title-main">
                      <em>Tomorrow</em>
                    </span>
                  </span>
                </h1>
              <p>
  A vision for modern, thoughtful living — rooted in the place
  we call home.
</p>

<span className="section-kicker hero-kicker" />

<div className="hero-location">
  <Icon name="pin" size={19} />
  <span>Nakshatra · Vashi, Navi Mumbai</span>
</div>

              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="container about-grid">
            <div className="about-copy" data-reveal="text">
              <span className="section-kicker" />
              <span className="eyebrow">OUR VISION</span>
              <h2>A Vision Beyond Rebuilding</h2>
              <p>
                Every address carries a story shaped by time, memories, and
                experiences. This legacy inspires a transformation that honours
                the past while embracing tomorrow. The vision is to create
                spaces that foster connections, enrich everyday living, and
                establish a lasting sense of belonging.
                <br />
                <br />
                Rooted in architectural excellence, the development brings
                together contemporary design, thoughtful planning, and
                considered design principles. Every detail reflects a balance of
                elegance, functionality, and comfort. More than rebuilding, it
                is about creating a timeless address that preserves its identity
                while evolving with the aspirations of modern living.
              </p>
              <div className="value-row">
                <div className="value" data-reveal="card">
                  <span className="value-icon">
                    <Icon name="gem" size={24} />
                  </span>
                  <strong>
                    Modern
                    <br />
                    Design
                  </strong>
                </div>
                <div className="value" data-reveal="card">
                  <span className="value-icon">
                    <Icon name="leaf" size={24} />
                  </span>
                  <strong>
                    Thoughtful
                    <br />
                    Planning
                  </strong>
                </div>
                <div className="value" data-reveal="card">
                  <span className="value-icon">
                    <Icon name="home" size={24} />
                  </span>
                  <strong>
                    Better
                    <br />
                    Living
                  </strong>
                </div>
              </div>
            </div>
            <div className="about-visual" data-reveal="image"><img src={photos[1].src} alt="Nakshatra tower perspective" loading="lazy" /></div>
          </div>
        </section>

        <section id="gallery" className="gallery-section section-pad">
          <div className="container">
            <div className="existing-gallery">
              <span className="eyebrow" data-reveal="text">ARCHITECTURAL GALLERY</span>
              <div className="section-heading-line" data-reveal="text">
                <div>
                  <h2>A New Perspective</h2>
                  <p>
                    Explore the supplied architectural concepts, from the tower elevation to the street-level frontage.
                  </p>
                </div>
              </div>
              <div
                className="gallery-grid"
                aria-label="Proposed building renders"
              >
                {photos.map((item, i) => (
                  <button
                    className={`gallery-card ${i === activePhoto ? "selected" : ""}`}
                    data-reveal="card"
                    type="button"
                    key={item.src}
                    onClick={() => {
                      setActivePhoto(i);
                      setLightbox(i);
                    }}
                    aria-label={`View architectural render ${i + 1} enlarged`}
                  >
                    <img
                      src={item.src}
                      alt={`Nakshatra architectural render ${i + 1}`}
                      loading="lazy"
                    />
                    <span className="gallery-card-label">{item.label}</span>
                    <span className="zoom-indicator">
                      <Icon name="expand" size={16} />
                    </span>
                  </button>
                ))}
              </div>
              <div className="gallery-caption" data-reveal="text">
                <span>{photo.label}</span>
                {/* <span>
                  {String(activePhoto + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span> */}
              </div>
            </div>
          </div>
        </section>

        <section className="vision-banner" aria-labelledby="vision-heading">
            <div className="container">
              <div className="vision-copy" data-reveal="text">
                <span className="eyebrow">THE NEXT CHAPTER</span>
                <h2 id="vision-heading">Proposed Redevelopment</h2>
                <p>
                  An architectural vision for the future. Concept renders are illustrative and subject to confirmation.
                </p>
              </div>
              <div
                className="vision-slider slider-card" data-reveal="image"
                aria-roledescription="carousel"
                aria-label="Proposed redevelopment photos"
              >
                <div className="slide-image-stack" aria-hidden="true">
                  {proposedPhotos.map((image, index) => (
                    <div
                      key={`${image.src}-${index}`}
                      className={`slide-image ${
                        visionSlide === index ? "slide-image-active" : ""
                      }`}
                      style={{ backgroundImage: `url('${image.src}')` }}
                    />
                  ))}
                </div>

                <div className="vision-image-shade" />

                <div className="slider-controls vision-slider-controls">
                  <button
                    type="button"
                    className="slider-arrow"
                    onClick={() => moveVisionSlide(-1)}
                    aria-label="Previous redevelopment photo"
                  >
                    <Icon name="chevronLeft" size={22} />
                  </button>

                  <div
                    className="slider-dots"
                    aria-label="Select redevelopment photo"
                  >
                    {proposedPhotos.map((_, index) => (
                      <button
                        type="button"
                        key={index}
                        className={`slider-dot ${
                          visionSlide === index ? "is-active" : ""
                        }`}
                        onClick={() => setVisionSlide(index)}
                        aria-label={`Show redevelopment photo ${index + 1}`}
                        aria-current={visionSlide === index ? "true" : undefined}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    className="slider-arrow"
                    onClick={() => moveVisionSlide(1)}
                    aria-label="Next redevelopment photo"
                  >
                    <Icon name="chevronRight" size={22} />
                  </button>
                </div>
              </div>
            </div>
        </section>

        <section className="info-section section-pad">
          <div className="container info-grid">
            <div className="info-column" data-reveal="card" id="documents">
              <span className="eyebrow">PROJECT INFORMATION</span>
              <h2>Documents</h2>
              <p>Official project documents have not yet been supplied.</p>
              <div className="documents-list">
                {documents.map((doc) => (
                  <a
                    key={doc.href}
                    href={doc.href}
                    className="document-card"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${doc.title} PDF in a new tab`}
                  >
                    <span className="pdf-icon">
                      <Icon name="file" size={23} />
                      <small>PDF</small>
                    </span>
                    <span className="document-name">
                      <strong>{doc.title}</strong>
                      <small>{doc.subtitle}</small>
                    </span>
                    <span className="download-icon">
                      <Icon name="file" size={19} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <div className="info-column" data-reveal="card" id="location">
              <span className="eyebrow">FIND US</span>
              <h2>Location</h2>
              <span className="map-note">
                Vashi, Navi Mumbai. Exact project address is yet to be confirmed.
              </span>
              <br></br>

              <div className="map-card">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Vashi%2C+Navi+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-iframe-link"
                  aria-label="Open Vashi in Google Maps"
                >
                  <iframe
                    src="https://maps.google.com/maps?q=Vashi%2C%20Navi%20Mumbai&z=13&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, pointerEvents: "none" }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Vashi area map"
                  />
                </a>
              </div>
            </div>
            <div className="info-column" data-reveal="card" id="contact">
              <span className="eyebrow">WE'RE HERE TO HELP</span>
              <h2>Get in Touch</h2>
              <p>
                Have a question about the redevelopment? We'd love to hear from
                you.
              </p>
              <a
                href="/#contact"
                className="button button-dark touch-button"
              >
                Enquiry Now <Icon name="arrow" size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Brand light />
          <div className="footer-divider" />
          <p>Building a better tomorrow, together.</p>
          <span className="footer-right">
            © {new Date().getFullYear()} Nakshatra Redevelopment
          </span>
        </div>
      </footer>
      {/* <div className="mobile-bottom-bar">
        <a href="/#contact" target="_blank" rel="noopener noreferrer">
          <Icon name="phone" size={19} /> Contact Us
        </a>
      </div> */}

      {lightbox !== null && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={() => setLightbox(null)}
        >
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Building photo viewer"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              aria-label="Close photo viewer"
              onClick={() => setLightbox(null)}
            >
              <Icon name="close" />
            </button>
            <img src={photos[lightbox].src} alt={photos[lightbox].label} />
            <div className="lightbox-bottom">
              <button
                aria-label="Previous photo"
                onClick={() =>
                  setLightbox(
                    (i) => ((i ?? 0) + photos.length - 1) % photos.length,
                  )
                }
              >
                <Icon name="chevronLeft" />
              </button>
              <span>
                {photos[lightbox].label} {lightbox + 1} of {photos.length}
              </span>
              <button
                aria-label="Next photo"
                onClick={() =>
                  setLightbox((i) => ((i ?? 0) + 1) % photos.length)
                }
              >
                <Icon name="chevronRight" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
