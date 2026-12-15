"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  about,
  contact,
  education,
  experience,
  hero,
  nav,
  projects,
  services,
  site,
  skills,
  ui,
  type Lang,
  type T,
} from "@/lib/content";

/* ---------- small icon set (stroke icons, no emoji) ---------- */
const Icon = {
  sun: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="flip-rtl">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  external: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12M6 10l6 6 6-6M4 21h16" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5h18v14H3z" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
};

/* ---------- scroll reveal ---------- */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function SectionHead({ index, title, heading, t }: { index: string; title: T; heading: T; t: (x: T) => string }) {
  return (
    <Reveal>
      <div className="section-head">
        <span className="section-index">{index}</span>
        <span className="section-label">{t(title)}</span>
        <span className="section-rule" />
      </div>
      <h2 className="section-title">{t(heading)}</h2>
    </Reveal>
  );
}

/* ---------- main ---------- */
export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // pick up what the boot script applied
  useEffect(() => {
    const d = document.documentElement;
    setLang(d.lang === "ur" ? "ur" : "en");
    setTheme(d.getAttribute("data-theme") === "light" ? "light" : "dark");
  }, []);

  useEffect(() => {
    const d = document.documentElement;
    d.lang = lang;
    d.dir = lang === "ur" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight current section in navbar
  useEffect(() => {
    const ids = nav.map((n) => n.id);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const t = (x: T) => x[lang];
  const year = new Date().getFullYear();

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label={site.name.en}>
            <span className="brand-mark">MA</span>
            <span className="brand-name">{t(site.name)}</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? "active" : ""}>
                {t(n.label)}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="lang-switch" dir="ltr" role="group" aria-label="Language">
              <button
                className={lang === "en" ? "on" : ""}
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <button
                className={`ur-btn ${lang === "ur" ? "on" : ""}`}
                onClick={() => setLang("ur")}
                aria-pressed={lang === "ur"}
              >
                اردو
              </button>
              <span className={`lang-thumb ${lang === "ur" ? "right" : ""}`} aria-hidden="true" />
            </div>

            <button
              className="icon-btn"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={t(ui.theme)}
              title={t(ui.theme)}
            >
              {theme === "dark" ? Icon.sun : Icon.moon}
            </button>

            {site.resume ? (
              <a className="btn btn-primary btn-sm hide-sm" href={site.resume} download>
                {Icon.download}
                <span>{t(ui.resume)}</span>
              </a>
            ) : (
              <a className="btn btn-primary btn-sm hide-sm" href="#contact">
                {Icon.mail}
                <span>{t(ui.contactMe)}</span>
              </a>
            )}

            <button
              className="icon-btn show-md"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={t(ui.menu)}
              aria-expanded={menuOpen}
            >
              {menuOpen ? Icon.close : Icon.menu}
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          <div className="container">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)}>
                {t(n.label)}
              </a>
            ))}
            {site.resume && (
              <a className="btn btn-primary" href={site.resume} download onClick={() => setMenuOpen(false)}>
                {Icon.download}
                <span>{t(ui.resume)}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="top">
        {/* ================= HERO ================= */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="grid-lines" />
            <div className="glow glow-a" />
            <div className="glow glow-b" />
          </div>
          <div className="container hero-inner">
            <div className="hero-grid">
            <Reveal className="hero-eyebrow">
              <p className="eyebrow">
                <span className="pulse" />
                {t(hero.eyebrow)}
              </p>
            </Reveal>
            <div className="hero-copy">
            <Reveal delay={80}>
              <h1 className="hero-name">{t(site.name)}</h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="hero-headline gradient-text">{t(hero.headline)}</p>
            </Reveal>
            <Reveal delay={240}>
              <p className="hero-pitch">{t(hero.pitch)}</p>
            </Reveal>
            <Reveal delay={320}>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#projects">
                  <span>{t(ui.viewProjects)}</span>
                  {Icon.arrow}
                </a>
                {site.resume && (
                  <a className="btn btn-ghost" href={site.resume} download>
                    {Icon.download}
                    <span>{t(ui.resume)}</span>
                  </a>
                )}
                <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noreferrer">
                  {Icon.linkedin}
                  <span>LinkedIn</span>
                </a>
                <a className="btn btn-ghost" href={site.github} target="_blank" rel="noreferrer">
                  {Icon.github}
                  <span>GitHub</span>
                </a>
              </div>
            </Reveal>
            </div>
            <Reveal delay={200} className="hero-photo-wrap">
              <figure className="hero-photo">
                <span className="photo-glow" aria-hidden="true" />
                <Image
                  src="/anus-v3.webp"
                  alt={t(site.name)}
                  width={700}
                  height={792}
                  priority
                  sizes="(max-width: 900px) 280px, 420px"
                />
              </figure>
            </Reveal>
            </div>
            <Reveal delay={400}>
              <dl className="stats">
                {hero.stats.map((s) => (
                  <div className="stat" key={s.label.en}>
                    <dt className="stat-value" dir="ltr">{s.value}</dt>
                    <dd className="stat-label">{t(s.label)}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="section">
          <div className="container">
            <SectionHead index="01" title={about.title} heading={about.heading} t={t} />
            <div className="about-grid">
              <Reveal className="about-text">
                {about.paragraphs.map((p, i) => (
                  <p key={i}>{t(p)}</p>
                ))}
              </Reveal>
              <div className="highlights">
                {about.highlights.map((h, i) => (
                  <Reveal key={h.title.en} delay={i * 70}>
                    <div className="card highlight">
                      <h3>{t(h.title)}</h3>
                      <p>{t(h.text)}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SKILLS ================= */}
        <section id="skills" className="section">
          <div className="container">
            <SectionHead index="02" title={skills.title} heading={skills.heading} t={t} />
            <div className="skills-grid">
              {skills.groups.map((g, i) => (
                <Reveal key={g.name.en} delay={i * 60}>
                  <div className="card skill-card">
                    <h3>{t(g.name)}</h3>
                    <ul className="tags" dir="ltr">
                      {g.items.map((s) => (
                        <li key={s} className="tag">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section id="projects" className="section">
          <div className="container">
            <SectionHead index="03" title={projects.title} heading={projects.heading} t={t} />
            <div className="projects-grid">
              {projects.items.map((p, i) => (
                <Reveal key={p.title.en} delay={(i % 2) * 80} className={i === 0 ? "span-2" : ""}>
                  <article className={`card project ${i === 0 ? "featured" : ""}`}>
                    <div className="project-top">
                      <span className={`status status-${p.statusKind}`}>{t(p.status)}</span>
                      <span className="project-num">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="project-title">{t(p.title)}</h3>
                    <div className="project-body">
                      <div>
                        <span className="mini-label">{t(ui.problem)}</span>
                        <p>{t(p.problem)}</p>
                      </div>
                      <div>
                        <span className="mini-label">{t(p.roleLabel ? ui.myRole : ui.solution)}</span>
                        <p>{t(p.solution)}</p>
                      </div>
                    </div>
                    {p.bullets.length > 0 && (
                      <ul className="bullets">
                        {p.bullets.map((b) => (
                          <li key={b.en}>{t(b)}</li>
                        ))}
                      </ul>
                    )}
                    <ul className="tags" dir="ltr">
                      {p.tags.map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {(p.live || p.repo || p.privateNote) && (
                      <div className="project-links">
                        {p.live && (
                          <a className="btn btn-primary btn-sm" href={p.live} target="_blank" rel="noreferrer">
                            {Icon.external}
                            <span>{t(ui.live)}</span>
                          </a>
                        )}
                        {p.repo && (
                          <a className="btn btn-ghost btn-sm" href={p.repo} target="_blank" rel="noreferrer">
                            {Icon.github}
                            <span>{t(ui.code)}</span>
                          </a>
                        )}
                        {p.privateNote && <span className="private-note">{t(ui.privateClient)}</span>}
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE ================= */}
        <section id="experience" className="section">
          <div className="container">
            <SectionHead index="04" title={experience.title} heading={experience.heading} t={t} />
            <ol className="timeline">
              {experience.items.map((job, i) => (
                <li key={job.company} className="timeline-item">
                  <Reveal delay={i * 40}>
                    <span className="timeline-dot" aria-hidden="true" />
                    <div className="timeline-head">
                      <div>
                        <h3>{t(job.role)}</h3>
                        <p className="company">
                          {job.company}
                          {job.type && <span className="badge">{t(job.type)}</span>}
                        </p>
                      </div>
                      <span className="period">{t(job.period)}</span>
                    </div>
                    <ul className="bullets">
                      {job.bullets.map((b) => (
                        <li key={b.en}>{t(b)}</li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section id="services" className="section">
          <div className="container">
            <SectionHead index="05" title={services.title} heading={services.heading} t={t} />
            <Reveal>
              <p className="lead">{t(services.intro)}</p>
            </Reveal>
            <div className="packages">
              {services.packages.map((p, i) => (
                <Reveal key={p.name} delay={i * 70}>
                  <div className={`card package ${i === 1 ? "package-mid" : ""}`}>
                    <span className="package-name">{p.name}</span>
                    <p>{t(p.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <h3 className="process-title">{t(services.processTitle)}</h3>
              <ol className="process">
                {services.process.map((s, i) => (
                  <li key={s.en}>
                    <span className="process-num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{t(s)}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="section">
          <div className="container">
            <SectionHead index="06" title={education.title} heading={education.heading} t={t} />
            <div className="edu-grid">
              {education.items.map((e, i) => (
                <Reveal key={e.title.en} delay={i * 60}>
                  <div className="card edu">
                    <span className="period">{t(e.period)}</span>
                    <h3>{t(e.title)}</h3>
                    <p>{t(e.detail)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <div className="languages">
                <span className="mini-label">{t(education.languagesTitle)}</span>
                {education.languages.map((l) => (
                  <span key={l.en} className="lang-chip">
                    {t(l)}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="section contact">
          <div className="container">
            <SectionHead index="07" title={contact.title} heading={contact.heading} t={t} />
            <div className="contact-grid">
              <Reveal>
                <p className="lead">{t(contact.text)}</p>
                <div className="hero-ctas">
                  <a className="btn btn-primary" href={`mailto:${site.email}`}>
                    {Icon.mail}
                    <span>{t(ui.contactMe)}</span>
                  </a>
                  {site.resume ? (
                    <a className="btn btn-ghost" href={site.resume} download>
                      {Icon.download}
                      <span>{t(ui.resume)}</span>
                    </a>
                  ) : (
                    <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noreferrer">
                      {Icon.linkedin}
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              </Reveal>
              <Reveal delay={100}>
                <ul className="contact-list">
                  <li>
                    <a href={`mailto:${site.email}`}>
                      {Icon.mail}
                      <span className="c-label">{t(contact.labels.email)}</span>
                      <span className="c-value" dir="ltr">{site.email}</span>
                    </a>
                  </li>
                  <li>
                    <a href={site.whatsapp} target="_blank" rel="noreferrer">
                      {Icon.phone}
                      <span className="c-label">{t(contact.labels.phone)}</span>
                      <span className="c-value" dir="ltr">{site.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a href={site.linkedin} target="_blank" rel="noreferrer">
                      {Icon.linkedin}
                      <span className="c-label">{t(contact.labels.linkedin)}</span>
                      <span className="c-value" dir="ltr">in/muhammad-anus-ahmed</span>
                    </a>
                  </li>
                  <li>
                    <a href={site.github} target="_blank" rel="noreferrer">
                      {Icon.github}
                      <span className="c-label">{t(contact.labels.github)}</span>
                      <span className="c-value" dir="ltr">Muhammadanusahmed</span>
                    </a>
                  </li>
                  <li>
                    <div>
                      {Icon.pin}
                      <span className="c-label">{t(contact.labels.location)}</span>
                      <span className="c-value">{t(contact.location)}</span>
                    </div>
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {year} {t(site.name)}. {t(ui.rights)}
          </span>
          <span className="muted">{t(ui.builtWith)}</span>
        </div>
      </footer>
    </>
  );
}
