import Image from "next/image";
import { Logo } from "./components/Logo";
import styles from "./page.module.css";

const reviewsUrl =
  "https://www.google.com/search?q=window+cleaners+near+me&sca_esv=62591967603c4801&rlz=1C5CHFA_enGB971GB971&sxsrf=ANbL-n7bA0qx5FXEVXREKebGbCtfS_-iLg:1781351531065&udm=1&lsack=a0Qtao3IA9-HhbIP452_6Ak&sa=X&ved=2ahUKEwjNqerJk4SVAxXfQ0EAHePOD50QjGp6BAgpEAE&biw=1920&bih=992&dpr=1#sv=CAESzQEKuQEStgEKd0FNbjMteVR0RmZRMjA3T3BNNmdadE9RMjJuM21lN2F5NWtKRlVldzVuZ0hTWWRFbld5SlZ0MHlKOHBaTGFVaFBKOWRlek5RRmh0My0zZnp6MlBPVmJKMmZfei1wNTBFVXFjWGFVNG84T0xLdFR5Uk1JaHROSUhnEhdnRVF0YXFudEVPMnpoYklQMHVEXzJBaxoiQUpLTEZtTHNwXzRQNzY5cWFYUTQyNzRkUjlxckxOMWhiZxIEODA1MRoBMyoAMAA4AUAAGAAgrobq1wpKAhAC";

const services = [
  {
    number: "01",
    title: "Interior & exterior windows",
    description:
      "A complete clean inside and out for brighter rooms and a spotless, streak-free finish.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M9 8h30v32H9zM24 8v32M9 24h30M14 14l5-2M29 32l5-2" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Gutter cleaning",
    description:
      "Clear leaves, moss, and debris to keep rainwater flowing and help prevent costly damage.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M6 15h36M9 15v8c0 4 3 7 7 7h14c4 0 7 3 7 7v4M16 15v7M32 15v7" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Rooftop & skylight cleaning",
    description:
      "Specialist access and careful cleaning for rooftop glazing, skylights, and hard-to-reach areas.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M5 37 24 10l19 27M13 37h22L24 20 13 37ZM24 20v17M16 29h16" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Velux cleaning",
    description:
      "Clean, clear Velux windows inside and out, including frames and surrounding glass.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="m12 39 7-30h21l-7 30H12ZM17 25h19M25 9l-7 30" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Conservatory cleaning",
    description:
      "Restore conservatory roofs, windows, frames, and finials so the whole space feels brighter.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 39h34V22L24 8 7 22v17ZM14 39V21M24 39V9M34 39V21M7 27h34" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "High-rise window cleaning",
    description:
      "Safe, professional cleaning for elevated glazing using the right access system for the site.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M11 41V7h26v34M17 13h5M27 13h5M17 21h5M27 21h5M17 29h5M27 29h5M7 41h34" />
      </svg>
    ),
  },
  {
    number: "07",
    title: "Commercial window cleaning",
    description:
      "Reliable scheduled cleaning that keeps shops, offices, and commercial premises looking professional.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 40h34M10 40V17h28v23M16 17V9h16v8M17 25h5M27 25h5M17 32h5M27 32h5" />
      </svg>
    ),
  },
  {
    number: "08",
    title: "Residential window cleaning",
    description:
      "Dependable regular or one-off window cleaning for homes of every shape and size.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 23 24 9l17 14M11 20v20h26V20M18 40V28h12v12M14 23h20" />
      </svg>
    ),
  },
];

const steps = [
  ["Tell us what needs cleaning", "Send a few photos or book a quick site visit."],
  ["Get a clear, fixed quote", "No vague estimates and no surprise extras."],
  ["Enjoy the transformation", "We arrive on time and leave everything tidy."],
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 2c.9 8.2 5.8 13.1 14 14-8.2.9-13.1 5.8-14 14-.9-8.2-5.8-13.1-14-14C10.2 15.1 15.1 10.2 16 2Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <header className={styles.header}>
          <Logo />
          <nav className={styles.nav} aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#results">Results</a>
            <a href="#process">How it works</a>
          </nav>
          <a className={styles.headerCta} href="tel:07469718844">
            Call 07469 718844
            <ArrowIcon />
          </a>
        </header>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              <span />
              Exterior cleaning services · SW11
            </div>
            <h1>
              Crystal clear.
              <br />
              <em>Every time.</em>
            </h1>
            <p className={styles.heroIntro}>
              Professional window cleaning for homes, businesses, rooftops,
              conservatories, and hard-to-reach glass.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#quote">
                Get your free quote
                <ArrowIcon />
              </a>
              <a className={styles.textLink} href="#results">
                See our results
                <span>↘</span>
              </a>
            </div>
            <a
              className={styles.reassurance}
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read Powerclean's 133 five-star reviews on Google"
            >
              <div className={styles.avatarStack} aria-hidden="true">
                <span>JM</span>
                <span>AR</span>
                <span>SL</span>
              </div>
              <p>
                <strong>133 five-star reviews</strong>
                Fully insured · Serving SW11 & nearby areas
              </p>
            </a>
          </div>

          <div className={styles.heroVisual} id="results">
            <div className={styles.resultsGrid}>
              <figure className={`${styles.resultImage} ${styles.resultFeatured}`}>
                <Image
                  src="/img2.jpg"
                  alt="Before and after glass roof cleaning by Powerclean"
                  fill
                  sizes="(max-width: 900px) 85vw, 520px"
                  priority
                />
                <figcaption>Before & after</figcaption>
              </figure>
              <figure className={styles.resultImage}>
                <Image
                  src="/img1.jpg"
                  alt="Clean residential glazing and glass extension"
                  fill
                  sizes="(max-width: 900px) 42vw, 260px"
                />
                <figcaption>Residential</figcaption>
              </figure>
              <figure className={styles.resultImage}>
                <Image
                  src="/img3.jpg"
                  alt="Large high-level windows cleaned by Powerclean"
                  fill
                  sizes="(max-width: 900px) 42vw, 260px"
                />
                <figcaption>High-level glass</figcaption>
              </figure>
              <figure className={styles.resultImage}>
                <Image
                  src="/img4.jpg"
                  alt="Modern home windows cleaned with a water-fed pole"
                  fill
                  sizes="(max-width: 900px) 42vw, 260px"
                />
                <figcaption>Pure water clean</figcaption>
              </figure>
              <div className={styles.resultNote}>
                <SparkIcon />
                <p>
                  <strong>Real local results.</strong>
                  Four recent Powerclean jobs.
                </p>
              </div>
            </div>
            <a
              className={styles.ratingCard}
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read Powerclean's 133 five-star reviews on Google"
            >
              <span className={styles.stars}>★★★★★</span>
              <strong>133</strong>
              <small>five-star reviews</small>
            </a>
          </div>
        </div>

        <div className={styles.heroFooter}>
          <span>Residential</span>
          <i />
          <span>Commercial</span>
          <i />
          <span>SW11 & nearby</span>
          <i />
          <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">
            133 five-star reviews
          </a>
        </div>
      </section>

      <section className={styles.services} id="services">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.kicker}>What we clean</span>
            <h2>Every pane, perfectly handled.</h2>
          </div>
          <p>
            From ground-floor windows to high-rise glazing, we use the right
            equipment and method for a safe, streak-free finish.
          </p>
        </div>

        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.title}>
              <div className={styles.serviceTop}>
                <span>{service.number}</span>
                <div className={styles.serviceIcon}>{service.icon}</div>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#quote" aria-label={`Get a quote for ${service.title}`}>
                Get a quote
                <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.process} id="process">
        <div className={styles.processIntro}>
          <span className={styles.kicker}>Simple from start to finish</span>
          <h2>A cleaner home in three easy steps.</h2>
        </div>
        <ol className={styles.stepList}>
          {steps.map(([title, description], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.quote} id="quote">
        <div>
          <span className={styles.kicker}>SW11 & nearby areas</span>
          <h2>Let&apos;s bring back the clean.</h2>
        </div>
        <a href="tel:07469718844" aria-label="Call Powerclean on 07469 718844">
          <span>Call for a free quote</span>
          <strong>07469 718844</strong>
          <ArrowIcon />
        </a>
      </section>

      <footer className={styles.footer}>
        <Logo />
        <p>Professional window cleaning across SW11 and nearby areas.</p>
        <div className={styles.footerLinks}>
          <a
            href="https://www.instagram.com/power_clean_london?igsh=MTdub3B0MDRjNnNwNA=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Powerclean London on Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" className={styles.instagramDot} />
            </svg>
            @power_clean_london
          </a>
          <a href="tel:07469718844">07469 718844</a>
        </div>
      </footer>
    </main>
  );
}
