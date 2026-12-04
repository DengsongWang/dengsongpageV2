import React, { useEffect, useRef, useState } from "react";
// Placeholder portrait. To use a real photo, change this import,
// e.g. `import portrait from "./img/hezhao.jpg";` (4:5 crops best).
import portrait from "./img/portrait-placeholder.png";
import {
  profile,
  contacts,
  sections,
  about,
  job,
  activities,
  education,
  experience,
  projects,
  skills,
  hobbies,
  ui,
} from "./content";
import "./App.css";

const SECTION_IDS = sections.map((s) => s.id);
const pad = (n) => String(n).padStart(2, "0");

// Lets long emails wrap after the @ on narrow screens.
const breakAfterAt = (text) => {
  const at = text.indexOf("@");
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at + 1)}
      <wbr />
      {text.slice(at + 1)}
    </>
  );
};

/* ---------- scroll spy ---------- */

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = Math.min(window.innerHeight * 0.3, 260);
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  return active;
}

/* ---------- small pieces ---------- */

function ArrowUpRight() {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

function ArrowUp() {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 13V3M4 7l4-4 4 4" />
    </svg>
  );
}

function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      className={`link ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight />
    </a>
  );
}

function LinkRow({ links }) {
  if (!links || links.length === 0) return null;
  return (
    <p className="link-row">
      {links.map((l) => (
        <ExternalLink key={l.href} href={l.href}>
          {l.label}
        </ExternalLink>
      ))}
    </p>
  );
}

function Period({ value }) {
  const [start, end] = value;
  return (
    <span className="period">
      <span>{start}</span>
      <span className="period-sep"> – </span>
      <span>{end}</span>
    </span>
  );
}

function CopyValue({ value }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard not available: the value stays visible and selectable.
    }
  };

  return (
    <button type="button" className="contact-value copy" onClick={copy}>
      <span>{value}</span>
      <span className={`copy-hint${copied ? " is-done" : ""}`} aria-live="polite">
        {copied ? ui.copied : ui.copy}
      </span>
    </button>
  );
}

/* ---------- page regions ---------- */

function Hero() {
  return (
    <header className="hero">
      <div className="hero-text">
        <p className="eyebrow">{profile.eyebrow}</p>
        <div className="hero-intro">
          <h1 className="hero-name">
            {profile.name}{" "}
            <span className="hero-nick">({profile.nickname})</span>{" "}
            {profile.surname}
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {profile.status}
          </p>
        </div>
      </div>

      <div className="hero-portrait">
        <p className="hero-cn" lang="zh-CN">
          {profile.chineseName}
        </p>
        <img
          src={portrait}
          alt={ui.portraitAlt}
          className="portrait"
          width="800"
          height="1000"
        />
      </div>
    </header>
  );
}

function Contacts() {
  return (
    <dl className="contacts">
      {contacts.map((c) => (
        <div className="contact" key={c.label}>
          <dt className="contact-label">{c.label}</dt>
          <dd className="contact-cell">
            {c.copy ? (
              <CopyValue value={c.value} />
            ) : c.external ? (
              <ExternalLink href={c.href} className="contact-value">
                {c.value}
              </ExternalLink>
            ) : (
              <a href={c.href} className="link contact-value">
                {breakAfterAt(c.value)}
              </a>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function SectionNav({ active }) {
  const navRef = useRef(null);

  // On small screens the nav scrolls sideways: keep the active item in view.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const link = nav.querySelector(`a[href="#${active}"]`);
    if (!link) return;
    const left = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    nav.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="toc" aria-label={ui.navLabel} ref={navRef}>
      <ol className="toc-list">
        {sections.map((s, i) => {
          const isActive = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`toc-link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="toc-num">{pad(i + 1)}</span>
                <span className="toc-label">{s.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Section({ id, children }) {
  const index = SECTION_IDS.indexOf(id);
  const { title } = sections[index];
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <header className="section-head">
        <span className="section-num">{pad(index + 1)}</span>
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}

function Prose({ paragraphs }) {
  return (
    <div className="prose">
      {paragraphs.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
    </div>
  );
}

/* ---------- app ---------- */

function App() {
  const active = useActiveSection(SECTION_IDS);
  const year = new Date().getFullYear();

  return (
    <div className="page" id="top">
      <Hero />
      <Contacts />

      <div className="layout">
        <SectionNav active={active} />

        <main className="content">
          <Section id="about">
            <Prose paragraphs={about.paragraphs} />
            <aside className="note">
              <p className="note-label">{about.noteLabel}</p>
              <p className="note-text">{about.note}</p>
            </aside>
          </Section>

          <Section id="job">
            <Prose paragraphs={job.paragraphs} />
          </Section>

          <Section id="study">
            {activities.map((a) => (
              <article className="entry" key={a.title}>
                <p className="entry-when">{a.date}</p>
                <div className="entry-body">
                  <h3 className="entry-title">
                    {a.href ? (
                      <ExternalLink href={a.href} className="title-link">
                        {a.title}
                      </ExternalLink>
                    ) : (
                      a.title
                    )}
                  </h3>
                  <p className="entry-meta">
                    <span className="badge">{a.role}</span>
                    <span>{a.location}</span>
                  </p>
                  <p className="entry-text">{a.description}</p>
                  <LinkRow links={a.links} />
                </div>
              </article>
            ))}
          </Section>

          <Section id="education">
            {education.map((e) => (
              <article className="entry" key={e.school}>
                <p className="entry-when">
                  <Period value={e.period} />
                </p>
                <div className="entry-body">
                  <h3 className="entry-title">{e.school}</h3>
                  <p className="entry-meta">{e.degree}</p>
                  {e.courses && (
                    <div className="courses">
                      <p className="mini-label">{e.coursesLabel}</p>
                      <ul className="tags">
                        {e.courses.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </Section>

          <Section id="experience">
            {experience.map((x) => (
              <article className="entry" key={x.org}>
                <p className="entry-when">
                  <Period value={x.period} />
                </p>
                <div className="entry-body">
                  <h3 className="entry-title">{x.org}</h3>
                  <p className="entry-meta">
                    <span>{x.role}</span>
                    <span>{x.location}</span>
                  </p>
                  <ul className="points">
                    {x.points.map((pt) => (
                      <li key={pt.slice(0, 32)}>{pt}</li>
                    ))}
                  </ul>
                  <LinkRow links={x.links} />
                </div>
              </article>
            ))}
          </Section>

          <Section id="projects">
            <div className="projects">
              {projects.map((p) => (
                <article className="project" key={p.title}>
                  <h3 className="project-title">{p.title}</h3>
                  {p.subtitle && <p className="project-sub">{p.subtitle}</p>}
                  <p className="entry-text">{p.description}</p>
                  <LinkRow links={p.links} />
                </article>
              ))}
            </div>
          </Section>

          <Section id="skills">
            <div className="skill-group">
              <h3 className="mini-label">{skills.technicalLabel}</h3>
              <dl className="skill-list">
                {skills.technical.map(([name, value]) => (
                  <div className="skill-row" key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="skill-group">
              <h3 className="mini-label">{skills.languageLabel}</h3>
              <p className="skill-language">{skills.language}</p>
            </div>
          </Section>

          <Section id="hobbies">
            <Prose paragraphs={hobbies.paragraphs} />
          </Section>
        </main>
      </div>

      <footer className="footer">
        <p className="footer-sign">
          <span>
            © {year} {profile.name} ({profile.nickname}) {profile.surname}
          </span>
          <span className="footer-cn" lang="zh-CN">
            {profile.chineseName}
          </span>
        </p>
        <a href="#top" className="link footer-top">
          {ui.backToTop}
          <ArrowUp />
        </a>
      </footer>
    </div>
  );
}

export default App;
