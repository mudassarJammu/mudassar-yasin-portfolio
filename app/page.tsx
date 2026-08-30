"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const expertise = [
  {
    index: "01",
    title: "Secure Laravel backends",
    copy: "Authentication, role-based access, clean service boundaries and maintainable REST APIs built for real operational workflows.",
    tags: ["Laravel", "PHP", "REST APIs"],
  },
  {
    index: "02",
    title: "Fintech integrations",
    copy: "Payment configuration, Persona KYC, currency exchange, webhooks and FINTRAC-oriented administrative workflows.",
    tags: ["Persona KYC", "Payments", "Compliance"],
  },
  {
    index: "03",
    title: "Multi-tenant SaaS",
    copy: "Tenant-aware CRM and employee-management products with subscriptions, administrative tools and isolated company workflows.",
    tags: ["SaaS", "Multi-tenant", "MySQL"],
  },
];

const projects = [
  {
    number: "01",
    category: "fintech",
    title: "Paysavo Fintech Platform",
    summary: "End-to-end product delivery across payment configuration, Persona KYC, flight booking, currency exchange, crypto interfaces and compliance-oriented administration.",
    contribution: "Frontend + Backend Development",
    tech: ["Laravel", "MySQL", "REST APIs", "Persona KYC"],
    url: "https://paysavo.com",
  },
  {
    number: "02",
    category: "saas",
    title: "TTNET CRM",
    summary: "Employee and HR management system covering attendance, performance, reporting, activity monitoring and role-based administration.",
    contribution: "Backend Development",
    tech: ["Laravel", "PHP", "MySQL", "RBAC"],
    url: "https://ttnetltd.co",
  },
  {
    number: "03",
    category: "saas",
    title: "Time Portal",
    summary: "Multi-company employee-management SaaS with tenant-aware data, subscriptions, automated billing, analytics and company-specific workflows.",
    contribution: "Full Product Build",
    tech: ["Multi-tenant", "Laravel", "MySQL", "AJAX"],
    url: "https://busy-pike.161-97-115-110.plesk.page/",
  },
  {
    number: "04",
    category: "api",
    title: "Premium Tech Zone",
    summary: "REST API-powered administrative panel with API authentication, data management and frontend-to-backend communication.",
    contribution: "Admin Panel + API Integration",
    tech: ["REST APIs", "Laravel", "JavaScript", "jQuery"],
    url: null,
  },
  {
    number: "05",
    category: "saas",
    title: "Lawncer",
    summary: "Subscription platform for law firms to manage professionals and clients, with location- and case-based search and consultation workflows.",
    contribution: "SaaS Development",
    tech: ["Laravel", "SaaS", "MySQL", "REST APIs"],
    url: "https://wukladiary.com/",
  },
];

const skillGroups = [
  ["Backend", "PHP · Laravel · REST APIs · Authentication · RBAC"],
  ["Architecture", "SaaS · Multi-tenant systems · CRM · API-driven products"],
  ["Fintech", "Persona KYC · Payment methods · Currency exchange · Webhooks · FINTRAC workflows"],
  ["Frontend", "HTML · CSS · JavaScript · Bootstrap · Blade · jQuery · AJAX"],
  ["Workflow", "Git · GitHub · Postman · Linux · CI/CD · Laravel Scheduler"],
  ["AI Development", "ChatGPT · OpenAI Codex · Code review · Debugging · Documentation"],
];

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#0c1220" : "#f5f1e8",
    );
  }, [theme]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      const updateTheme = window.requestAnimationFrame(() => setTheme(savedTheme));
      return () => window.cancelAnimationFrame(updateTheme);
    }
  }, []);

  const visibleProjects = projectFilter === "all"
    ? projects
    : projects.filter((project) => project.category === projectFilter);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("proofficebro@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <nav className="navbar navbar-expand-lg portfolio-nav fixed-top" aria-label="Primary navigation">
        <div className="container portfolio-container">
          <a className="navbar-brand brand-mark" href="#home" aria-label="Mudassar Yasin home">
            <span>MY</span><small>Laravel Engineer</small>
          </a>

          <div className="nav-actions order-lg-3">
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              onClick={() => {
                const nextTheme = theme === "dark" ? "light" : "dark";
                window.localStorage.setItem("portfolio-theme", nextTheme);
                setTheme(nextTheme);
              }}
            >
              <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
            </button>
            <a className="btn btn-primary-nav d-none d-sm-inline-flex" href="mailto:proofficebro@gmail.com">Let&apos;s talk</a>
            <button
              className={`navbar-toggler ${menuOpen ? "is-open" : ""}`}
              type="button"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span><span></span>
            </button>
          </div>

          <div className={`collapse navbar-collapse justify-content-center ${menuOpen ? "show" : ""}`}>
            <ul className="navbar-nav gap-lg-4">
              {["About", "Expertise", "Experience", "Work", "Contact"].map((item) => (
                <li className="nav-item" key={item}>
                  <a className="nav-link" href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div id="main-content">
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="container portfolio-container position-relative">
            <div className="row align-items-center min-vh-100 hero-row g-5">
              <div className="col-xl-7 col-lg-7">
                <div className="availability-pill reveal-in">
                  <span></span> Laravel backend developer · Lahore / Remote
                </div>
                <p className="eyebrow reveal-in delay-1">Mudassar Yasin · Product-focused backend developer</p>
                <h1 className="display-title reveal-in delay-2">
                  Laravel engineering for <em>fintech</em> and SaaS products.
                </h1>
                <p className="hero-copy reveal-in delay-3">
                  I design and deliver secure backend systems, API integrations and operational workflows for payments, KYC, currency exchange and multi-tenant products.
                </p>
                <div className="hero-cta reveal-in delay-4">
                  <a className="btn btn-accent" href="#work">View selected work <span aria-hidden="true">↘</span></a>
                  <a className="text-link" href="/Mudassar-Yasin-CV.pdf" target="_blank">Download CV <span aria-hidden="true">↗</span></a>
                </div>
                <div className="hero-network reveal-in delay-4" aria-label="Professional contact links">
                  <span>Connect</span>
                  <a href="https://www.linkedin.com/in/mudassar-fareedi-b24b44280/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                  <a href="https://wa.me/923039871758" target="_blank" rel="noreferrer">WhatsApp ↗</a>
                  <a href="mailto:proofficebro@gmail.com">Email ↗</a>
                </div>
              </div>

              <div className="col-xl-4 offset-xl-1 col-lg-5">
                <aside className="profile-showcase reveal-in delay-3" aria-label="Mudassar Yasin profile">
                  <div className="profile-backdrop" aria-hidden="true"></div>
                  <div className="profile-visual">
                    <Image
                      className="profile-photo"
                      src="/assets/images/mudassar-yasin.jpeg"
                      alt="Mudassar Yasin, Laravel backend developer"
                      width="717"
                      height="1373"
                      sizes="(min-width: 992px) 300px, 0px"
                      priority
                    />
                  </div>
                  <div className="profile-identity">
                    <div className="profile-identity-main"><span>Laravel Backend Developer</span><h2>Mudassar Yasin</h2><p>Lahore, Pakistan · Remote</p></div>
                    <div className="profile-experience"><strong>2+</strong><span>Years of<br/>experience</span></div>
                    <div className="profile-status"><i></i> Open to opportunities</div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
          <div className="hero-marquee" aria-label="Technology stack">
            <div className="marquee-track">
              {["Laravel", "PHP", "MySQL", "REST APIs", "Persona KYC", "Multi-tenant SaaS", "Bootstrap", "GitHub"].map((item) => (
                <span key={item}>{item}<i>✦</i></span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" id="about">
          <div className="container portfolio-container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-4">
                <p className="section-kicker">About / 01</p>
                <h2 className="section-title">Backend depth.<br/><em>Product thinking.</em></h2>
              </div>
              <div className="col-lg-7 offset-lg-1">
                <p className="lead-statement">I turn complex operational requirements into dependable product experiences—from the database and API layer through to the administrative interface.</p>
                <p className="body-copy">My recent work spans payment method configuration, KYC review flows, flight booking, currency exchange, crypto interfaces and compliance-oriented reporting. I collaborate comfortably across frontend and backend boundaries while keeping the core business logic structured and maintainable.</p>
                <div className="principle-list">
                  <span>01 · Practical architecture</span>
                  <span>02 · Clear API contracts</span>
                  <span>03 · Security-aware delivery</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad section-panel" id="expertise">
          <div className="container portfolio-container">
            <div className="section-heading-row">
              <div>
                <p className="section-kicker">Capabilities / 02</p>
                <h2 className="section-title">What I bring to the build.</h2>
              </div>
              <p className="section-note">Focused engineering for product teams that need reliable delivery across backend, integrations and administration.</p>
            </div>
            <div className="row g-4 mt-2">
              {expertise.map((item) => (
                <div className="col-lg-4" key={item.index}>
                  <article className="expertise-card h-100">
                    <span className="card-index">{item.index}</span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                    <div className="tag-row">
                      {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad experience-section" id="experience">
          <div className="container portfolio-container">
            <div className="row g-5">
              <div className="col-lg-4">
                <div className="sticky-heading">
                  <p className="section-kicker section-kicker-light">Experience / 03</p>
                  <h2 className="section-title section-title-light">Where I&apos;ve<br/><em>made impact.</em></h2>
                  <p>Hands-on product work across Canadian fintech and Lahore-based SaaS development teams.</p>
                </div>
              </div>
              <div className="col-lg-7 offset-lg-1">
                <article className="experience-item">
                  <div className="experience-meta">
                    <span>February 2025 — Present</span>
                    <span>Remote · Canada</span>
                  </div>
                  <h3>Paysavo</h3>
                  <p className="experience-role">Frontend / Backend Developer</p>
                  <p className="experience-summary">Developing fintech product capabilities across Laravel backends, MySQL data flows, REST integrations and customer-facing interfaces.</p>
                  <ul className="experience-points">
                    <li>Delivered administrative payment method configuration and management workflows.</li>
                    <li>Integrated Persona-based KYC flows with administrative review capabilities.</li>
                    <li>Built user and admin functionality for flight booking and currency exchange.</li>
                    <li>Developed the user-side crypto exchange interface and FINTRAC-oriented reporting workflows.</li>
                  </ul>
                  <div className="experience-stack">Laravel <i></i> PHP <i></i> MySQL <i></i> REST APIs <i></i> Fintech</div>
                </article>

                <article className="experience-item">
                  <div className="experience-meta">
                    <span>December 2023 — January 2025</span>
                    <span>Lahore · Pakistan</span>
                  </div>
                  <h3>Einnovention Software Solution</h3>
                  <p className="experience-role">Backend Developer</p>
                  <p className="experience-summary">Built and maintained Laravel applications across multi-tenant SaaS, CRM and hotel-booking products in collaboration with senior developers.</p>
                  <ul className="experience-points">
                    <li>Developed PHP/Laravel backend functionality with MySQL and REST APIs.</li>
                    <li>Contributed to a complete SaaS CRM and multi-tenant employee platform.</li>
                    <li>Built hotel-booking workflows and administrative functionality.</li>
                    <li>Implemented authentication, role-based access and structured data management.</li>
                  </ul>
                  <div className="experience-stack">Laravel <i></i> SaaS <i></i> MySQL <i></i> RBAC <i></i> REST APIs</div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad work-section" id="work">
          <div className="container portfolio-container">
            <div className="section-heading-row work-heading">
              <div>
                <p className="section-kicker">Selected work / 04</p>
                <h2 className="section-title">Products, not just code.</h2>
              </div>
              <div className="project-filters" role="group" aria-label="Filter projects">
                {[
                  ["all", "All"],
                  ["fintech", "Fintech"],
                  ["saas", "SaaS"],
                  ["api", "API"],
                ].map(([value, label]) => (
                  <button
                    type="button"
                    className={projectFilter === value ? "active" : ""}
                    onClick={() => setProjectFilter(value)}
                    aria-pressed={projectFilter === value}
                    key={value}
                  >{label}</button>
                ))}
              </div>
            </div>

            <div className="project-list" aria-live="polite">
              {visibleProjects.map((project) => (
                <article className="project-row" key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <div className="project-detail">
                    <span>Contribution</span>
                    <strong>{project.contribution}</strong>
                    <div className="project-tech">{project.tech.map((tech) => <i key={tech}>{tech}</i>)}</div>
                  </div>
                  <div className="project-action">
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>↗</a>
                    ) : <span aria-label="Private project">—</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad skills-section" id="skills">
          <div className="container portfolio-container">
            <div className="row g-5">
              <div className="col-lg-5">
                <p className="section-kicker section-kicker-light">Technical toolkit / 05</p>
                <h2 className="section-title section-title-light">Built around a<br/><em>Laravel core.</em></h2>
                <p className="skills-intro">A practical stack for shipping secure, API-driven business products and maintaining them with confidence.</p>
              </div>
              <div className="col-lg-6 offset-lg-1">
                <div className="skill-groups">
                  {skillGroups.map(([label, content], index) => (
                    <div className="skill-group" key={label}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div><h3>{label}</h3><p>{content}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad credentials-section" id="education">
          <div className="container portfolio-container">
            <div className="row g-5">
              <div className="col-lg-4">
                <p className="section-kicker">Credentials / 06</p>
                <h2 className="section-title">Always<br/><em>learning.</em></h2>
              </div>
              <div className="col-lg-7 offset-lg-1">
                <div className="credential-row">
                  <span>Education</span>
                  <div><h3>Bachelor of Science in Computer Science</h3><p>Virtual University of Pakistan</p></div>
                </div>
                <div className="credential-row">
                  <span>Education</span>
                  <div><h3>FSc Pre-Engineering</h3><p>Misali College</p></div>
                </div>
                <div className="credential-row compact">
                  <span>Professional development</span>
                  <div><h3>Laravel Framework Training</h3><p>Tech Academy · July 2024</p></div>
                </div>
                <div className="credential-row compact">
                  <span>Professional development</span>
                  <div><h3>Full Stack Development Workshop</h3><p>June 2023</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-grid" aria-hidden="true"></div>
          <div className="container portfolio-container position-relative">
            <div className="row g-5 align-items-start contact-layout">
              <div className="col-lg-6">
                <p className="section-kicker section-kicker-light">Contact / 07</p>
                <h2>Let&apos;s talk about<br/><em>what you&apos;re building.</em></h2>
                <p className="contact-copy">For Laravel backend roles, fintech integrations or SaaS product work, send a short brief and I&apos;ll respond directly.</p>
                <a className="contact-primary-action" href="mailto:proofficebro@gmail.com">
                  <span><small>Start a conversation</small><strong>proofficebro@gmail.com</strong></span>
                  <i aria-hidden="true">↗</i>
                </a>
                <p className="contact-availability"><i aria-hidden="true"></i>Based in Lahore · Available for remote collaboration</p>
              </div>
              <div className="col-lg-5 offset-lg-1">
                <p className="contact-directory-title">Direct channels</p>
                <nav className="contact-directory" aria-label="Professional contact details">
                  <a className="contact-directory-row" href="mailto:proofficebro@gmail.com"><span>Email</span><strong>proofficebro@gmail.com</strong><i aria-hidden="true">↗</i></a>
                  <a className="contact-directory-row" href="https://www.linkedin.com/in/mudassar-fareedi-b24b44280/" target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Mudassar Fareedi</strong><i aria-hidden="true">↗</i></a>
                  <a className="contact-directory-row" href="https://wa.me/923039871758" target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>+92 303 9871758</strong><i aria-hidden="true">↗</i></a>
                </nav>
                <button type="button" className="copy-button contact-copy-button" onClick={copyEmail}>{copied ? "Email copied" : "Copy email address"}</button>
              </div>
            </div>

            <div className="contact-footer">
              <div className="footer-brand"><span>MY</span><p>Mudassar Yasin<br/><small>Laravel Backend Developer</small></p></div>
              <div className="footer-links">
                <a href="https://github.com/mudassarJammu" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/mudassar-fareedi-b24b44280/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href="https://wa.me/923039871758" target="_blank" rel="noreferrer">WhatsApp ↗</a>
                <a href="/Mudassar-Yasin-CV.pdf" target="_blank">Download CV ↗</a>
                <a href="/Mudassar-Yasin-Portfolio-Preview.pdf" target="_blank">Portfolio PDF ↗</a>
                <a href="/Mudassar-Yasin-Portfolio-Static.zip">Source ZIP ↓</a>
              </div>
              <p className="footer-location">Lahore, Pakistan · Available for remote collaboration</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
