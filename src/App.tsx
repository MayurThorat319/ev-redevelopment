import { useEffect, useRef, useState } from "react";
import "./App.css";
import { useScrollMotion } from "../shared/useScrollMotion";
import "../shared/scroll-motion.css";

const base = import.meta.env.BASE_URL;
const image = (name: string) => `${base}images/${name}`;

type Project = {
  name: string;
  key: string;
  location: string;
  url: string;
  brochure?: string;
};
const projects: Project[] = [
  {
    name: "AkashGanga",
    key: "akashganga.jpeg",
    location: "Vashi",
    url: `${base}akashganga/`,
  },
  {
    name: "Kohinoor",
    key: "kohinoor.png",
    location: "Vashi",
    url: `${base}kohinoor/`,
  },
  {
    name: "Nakshatra",
    key: "nakshatra.png",
    location: "Vashi",
    url: `${base}nakshatra/`,
  },
];
const services = [
  {
    title: "Redevelopment",
    text: "Thoughtful transformation of existing spaces for modern community living.",
    path: "M4 21V9l12-7v19M8 21V11l4-2v12M16 8l5 4v9M2 21h22",
  },
  {
    title: "Design + Build",
    text: "An integrated approach from initial planning to careful execution.",
    path: "M3 3h18v18H3zM7 3v8h5M21 15h-9v6M16 7h5",
  },
  {
    title: "Modern Living",
    text: "Considered homes with comfort, functionality and timeless design.",
    path: "M12 2 22 12 12 22 2 12zM12 6l6 6-6 6-6-6z",
  },
];
const steps = [
  ["Discover", "Understand the society’s vision and needs."],
  ["Design", "Shape thoughtful architectural concepts."],
  ["Plan", "Coordinate the details and approvals."],
  ["Build", "Execute with care and precision."],
  ["Complete", "Deliver spaces designed for better living."],
];
const links = [
  ["About", "about"],
  ["What we do", "services"],
  ["Projects", "projects"],
  ["Our process", "process"],
  ["Contact", "contact"],
];
function Brand() {
  return (
    <a className="brand" href="#top" aria-label="EV Homes Redevelopment home">
      <span>EV HOMES</span>
      <small>RE-DEVELOPMENT</small>
    </a>
  );
}
function App() {
  const siteRef = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(
    null,
  );
  const [pdf, setPdf] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected) dialog.current?.showModal();
    else dialog.current?.close();
  }, [selected]);
  useScrollMotion(siteRef, menu || selected !== null);

  const close = () => {
    setSelected(null);
    setPdf(false);
  };
  return (
    <div id="top" ref={siteRef}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header wrap">
        <Brand />
        <button
          className="menu-toggle"
          aria-expanded={menu}
          aria-controls="navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Close" : "Menu"}{" "}
          <span aria-hidden="true">{menu ? "×" : "☰"}</span>
        </button>
        <nav
          id="navigation"
          className={menu ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
          <a className="outline" href="#contact" onClick={() => setMenu(false)}>
            Start a project
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="hero">
          <div
            className="hero-photo"
            role="img"
            aria-label="Illustrative contemporary architecture"
          />
          <div className="wrap hero-inner">
            <div className="hero-copy" data-reveal="hero">
              <h1>
                Architecture
                <br />
                Elevated<span>.</span>
              </h1>
              <div className="rule" />
              <p>
                EV Homes Re-development brings a thoughtful approach to
                transforming existing communities into spaces for modern living.
              </p>
              <a className="button" href="#projects">
                Explore our projects <span>→</span>
              </a>
            </div>
          </div>
        </section>
        <section id="services" className="services section">
          <div className="wrap">
            <h2 className="eyebrow centered" data-reveal="text">What we do</h2>
            <div className="service-grid">
              {services.map((s) => (
                <article className="service" data-reveal="card" key={s.title}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth=".65"
                    aria-hidden="true"
                  >
                    <path d={s.path} />
                  </svg>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="projects" className="projects section">
          <div className="wrap">
            <div className="section-head" data-reveal="text">
              <h2 className="eyebrow">Re-Development Projects</h2>
            </div>
            <div id="project-grid" className="project-grid">
              {projects.map((p) => (
                <a className="project" data-reveal="card" key={p.key} href={p.url}>
                  <div className="project-image">
                    <img
                      src={image(p.key)}
                      alt={`Illustrative architecture for ${p.name}`}
                      loading="lazy"
                      width="580"
                      height="356"
                    />
                    <span className="project-overlay">View project →</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.location}</p>
                  {/* <small className="image-note">Illustrative image</small> */}
                </a>
              ))}
            </div>
          </div>
        </section>
       <section id="about" className="philosophy">
  <div className="philosophy-copy" data-reveal="text">
    <h2 className="eyebrow">Our philosophy</h2>

    <h3>
      We believe great spaces
      <br />
      inspire great living.
    </h3>

    <div className="rule" />

    <p>
      Our approach is rooted in clarity, collaboration and
      craftsmanship. We believe redevelopment should respect the past
      while creating a better future for the community.
    </p>

    <a className="text-link" href="#process">
      Learn more about us <span>→</span>
    </a>
  </div>

  <img
    data-reveal="image" src={image("philosophy.webp")}
    alt="Illustrative calm, contemporary interior"
    loading="lazy"
  />
</section>
        <section id="process" className="process section">
          <div className="wrap">
            <h2 className="eyebrow centered" data-reveal="text">Our process</h2>
            <ol className="steps">
              {steps.map(([title, desc], i) => (
                <li key={title} data-reveal="card">
                  <span className="step-number">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="statement">
          <div className="statement-copy" data-reveal="text">
            <span className="quote" aria-hidden="true">
              “
            </span>
            <div>
              <h2>
                Building on the stories of today.
                <br /> Creating spaces for the generations of tomorrow.
              </h2>
              <p>EV Homes Re-development — Our vision</p>
            </div>
          </div>
          <img
            data-reveal="image" src={image("detail.webp")}
            alt="Illustrative contemporary interior detail"
            loading="lazy"
          />
        </section>
        <section id="contact" className="contact wrap" data-reveal="text">
          <h2>
            Let’s create something
            <br /> extraordinary together.
          </h2>
          <p>
            Interested in redevelopment?
            <br /> Explore our projects and learn about our approach.
          </p>
          <a href="#projects" className="button">
            Explore projects <span>→</span>
          </a>
        </section>
      </main>
      <footer>
        <div className="wrap footer-grid">
          <Brand />
          <p>
            Architecture. Design. Craftsmanship.
            <br />
            Thoughtful spaces for modern living.
          </p>
          <div>
            <h2>Location</h2>
            <p>Vashi, Navi Mumbai</p>
          </div>
          <div>
            <h2>Navigation</h2>
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="wrap copyright">
          © {new Date().getFullYear()} EV Homes Re-development.
        </div>
      </footer>
      <dialog
        ref={dialog}
        className="project-dialog"
        onCancel={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        aria-labelledby="dialog-title"
      >
        {selected && (
          <div className="dialog-content">
            <button
              className="close"
              onClick={close}
              aria-label="Close project"
            >
              ×
            </button>
            <h2 id="dialog-title">{selected.name}</h2>
            <p className="location">{selected.location}</p>
            <img
              src={image(selected.key)}
              alt="Illustrative project architecture"
            />
            <p className="image-note">
              Illustrative image; not an actual project photograph.
            </p>
            <h3>Project documents</h3>
            {selected.brochure ? (
              <>
                <button className="outline" onClick={() => setPdf(!pdf)}>
                  {pdf ? "Hide brochure" : "View brochure"}
                </button>
                {pdf && (
                  <>
                    <iframe
                      className="pdf-viewer"
                      title={`${selected.name} brochure`}
                      src={`${base}documents/${selected.brochure}#toolbar=0`}
                    />
                    <a
                      className="text-link"
                      href={`${base}documents/${selected.brochure}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open brochure in new tab →
                    </a>
                  </>
                )}
              </>
            ) : (
              <p>Project PDFs have not yet been supplied.</p>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
export default App;
