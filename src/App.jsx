import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  Mail,
  Menu,
  MessageSquare,
  X,
} from "lucide-react";
import Scene3D from "./components/Scene3D";
import TiltCard from "./components/TiltCard";
import AskPoojaBot from "./components/AskPoojaBot";
import {
  CERTS,
  EXPERIENCE,
  FOCUS_AREAS,
  NON_TECH,
  PROFILE,
  PROJECTS,
  SKILLS,
  STATS,
} from "./data/portfolioData";

function GithubIcon({ size = 18 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "beyond-tech", label: "Non-Tech" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [selectedSkillCat, setSelectedSkillCat] = useState("all");
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 20 });

  // Dynamic sliding nav indicator
  const navListRef = useRef(null);
  const navItemRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const updateIndicator = () => {
      const listEl = navListRef.current;
      const activeEl = navItemRefs.current[activeSection];
      if (!listEl || !activeEl) return;
      const listRect = listEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      setIndicator({
        left: activeRect.left - listRect.left,
        width: activeRect.width,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection]);

  // Rotating editorial role text
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Scroll progress, header compact state, active section spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 24);
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollPct(Math.min((scrollTop / docHeight) * 100, 100));

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Subtle ambient mouse spotlight
  useEffect(() => {
    const onMove = (e) => {
      setSpotlight({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Smooth scroll-reveal for sections
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const visibleSkills =
    selectedSkillCat === "all"
      ? SKILLS
      : SKILLS.filter((s) => s.id === selectedSkillCat);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="app-shell">
      <Scene3D />
      <div
        className="cursor-spotlight"
        aria-hidden="true"
        style={{
          background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.08), transparent 65%)`,
        }}
      />

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      <div className="app-content">
        {/* ─── DYNAMIC DARK ARCHITECTURAL HEADER ─── */}
        <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
          <div className="header-inner">
            <a href="#hero" className="brand-mark">
              <span className="brand-dot" />
              <span className="brand-name">{PROFILE.name}</span>
              <span className="brand-tag">AI / ML</span>
            </a>

            <ul className="nav-links" ref={navListRef}>
              {indicator.ready && (
                <span
                  className="nav-indicator"
                  style={{
                    width: `${indicator.width}px`,
                    transform: `translateX(${indicator.left}px)`,
                  }}
                />
              )}
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.id}
                  ref={(el) => {
                    navItemRefs.current[item.id] = el;
                  }}
                >
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="header-actions">
              <button
                className="header-cta"
                onClick={() => setChatOpen((prev) => !prev)}
              >
                <MessageSquare size={14} />
                <span>Ask Assistant</span>
              </button>
              <button
                className="mobile-menu-btn"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
              >
                {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </header>

        {mobileNavOpen && (
          <div className="mobile-nav-drawer">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
                onClick={() => setMobileNavOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}

        {/* ─── HERO SECTION ─── */}
        <section id="hero" className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="hero-meta-line">
                  <span>Bhopal, India</span>
                  <span className="hero-meta-sep">/</span>
                  <span key={roleIndex} className="hero-role-dynamic">
                    {PROFILE.roles[roleIndex]}
                  </span>
                </div>

                <h1 className="hero-title">
                  Designing <em>intelligent</em>
                  <br />
                  systems with craft.
                </h1>

                <p className="hero-desc">
                  I&apos;m <strong>{PROFILE.name}</strong> — an AI/ML engineer and
                  published Springer researcher at VIT Bhopal building production RAG
                  platforms, hybrid computer vision models, and full-stack software.
                </p>

                <div className="hero-actions">
                  <a href="#projects" className="btn-solid">
                    <span>View Selected Work</span>
                    <ArrowRight size={16} />
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="btn-outline">
                    <Mail size={16} />
                    <span>Get in Touch</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-square"
                    aria-label="GitHub"
                  >
                    <GithubIcon size={18} />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-square"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={18} />
                  </a>
                </div>

                <div className="metrics-band">
                  {STATS.map((st) => (
                    <div className="metric-item" key={st.label}>
                      <div className="metric-num">
                        {st.value}
                        <span>{st.suffix}</span>
                      </div>
                      <div className="metric-label">{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hero-3d-stage" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ─── ABOUT SECTION ─── */}
        <section id="about" className="section">
          <div className="container reveal">
            <div className="section-header">
              <div>
                <div className="section-kicker">01 — Profile</div>
                <h2 className="section-title">
                  Research depth meets <em>practical engineering</em>.
                </h2>
              </div>
            </div>

            <div className="about-grid">
              <TiltCard maxTilt={4.5}>
                <div className="portrait-card-inner">
                  <div className="portrait-box">
                    <img src={PROFILE.photo} alt={PROFILE.name} />
                  </div>
                  <div className="meta-table">
                    <div className="meta-row">
                      <span className="meta-k">Location</span>
                      <span className="meta-v">{PROFILE.location}</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-k">University</span>
                      <span className="meta-v">{PROFILE.universityShort}</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-k">Degree</span>
                      <span className="meta-v">{PROFILE.degree}</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-k">Batch</span>
                      <span className="meta-v">{PROFILE.batch}</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-k">CGPA</span>
                      <span className="meta-v accent">{PROFILE.cgpa}</span>
                    </div>
                  </div>
                </div>
              </TiltCard>

              <TiltCard maxTilt={3.5}>
                <div className="bio-card-inner">
                  <p className="bio-headline">
                    Bridging machine learning research and production-ready web products.
                  </p>

                  <div className="bio-copy">
                    <p>
                      I am a <strong>B.Tech Computer Science (AI-ML)</strong> student at{" "}
                      <strong>Vellore Institute of Technology, Bhopal</strong> with an{" "}
                      <strong>8.93 / 10 CGPA</strong>. My focus lies in combining deep
                      learning research with clean software engineering to ship tools people
                      actually use.
                    </p>
                    <p>
                      Previously an <strong>AI/ML Intern at Amasqis.ai</strong>, I have over
                      a year of hands-on Python and full-stack experience. My hybrid facial
                      expression recognition architecture (VGG16 + SVM) was peer-reviewed
                      and published in <strong>Springer proceedings (WCSC 2025)</strong>.
                    </p>
                    <p>
                      Alongside building RAG systems and computer vision apps, I regularly
                      practice algorithms on <strong>LeetCode (100+ solved)</strong> and
                      explore cloud-native deployment on GCP, AWS, and Vercel.
                    </p>
                  </div>

                  <div className="focus-list">
                    {FOCUS_AREAS.map((area) => (
                      <span className="focus-tag" key={area}>
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* ─── PROJECTS SECTION ─── */}
        <section id="projects" className="section">
          <div className="container reveal">
            <div className="section-header">
              <div>
                <div className="section-kicker">02 — Selected Work</div>
                <h2 className="section-title">
                  Featured <em>builds &amp; research</em>.
                </h2>
              </div>
              <p className="section-sub">
                End-to-end AI platforms, peer-reviewed computer vision research, and
                full-stack web applications.
              </p>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <TiltCard key={project.id} maxTilt={4.5}>
                  <div className="project-inner">
                    <div className="project-meta">
                      <span className="project-num">{project.number}</span>
                      <span className="project-cat">{project.category}</span>
                    </div>

                    {project.badge && (
                      <div className="springer-tag">
                        <Award size={14} />
                        <span>{project.badge}</span>
                      </div>
                    )}

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.subtitle}</p>

                    <div className="project-highlights">
                      {project.highlights.map((h) => (
                        <span className="highlight-item" key={h}>
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span className="project-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="proj-link primary"
                        >
                          <span>{project.liveLabel}</span>
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="proj-link"
                        >
                          <GithubIcon size={15} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SKILLS SECTION ─── */}
        <section id="skills" className="section">
          <div className="container reveal">
            <div className="section-header">
              <div>
                <div className="section-kicker">03 — Technical Stack</div>
                <h2 className="section-title">
                  Tools &amp; frameworks I <em>work with</em>.
                </h2>
              </div>
            </div>

            <div className="filter-row" role="tablist" aria-label="Skill domains">
              <button
                className={`filter-btn ${selectedSkillCat === "all" ? "active" : ""}`}
                onClick={() => setSelectedSkillCat("all")}
              >
                All
              </button>
              {SKILLS.map((cat) => (
                <button
                  key={cat.id}
                  className={`filter-btn ${selectedSkillCat === cat.id ? "active" : ""}`}
                  onClick={() => setSelectedSkillCat(cat.id)}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="skills-grid">
              {visibleSkills.map((group) => (
                <TiltCard key={group.id} maxTilt={4.5}>
                  <div className="skill-card-inner">
                    <div className="skill-head">
                      <h3 className="skill-title">{group.title}</h3>
                      <span className="skill-count">
                        {String(group.pills.length).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="skill-chips">
                      {group.pills.map((pill) => (
                        <span className="skill-chip" key={pill}>
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ─── NON-TECH / MANAGEMENT & GROWTH SECTION ─── */}
        <section id="beyond-tech" className="section">
          <div className="container reveal">
            <div className="section-header">
              <div>
                <div className="section-kicker">04 — Beyond Tech</div>
                <h2 className="section-title">
                  Management, <em>marketing &amp; client growth</em>.
                </h2>
              </div>
              <p className="section-sub">
                Combining engineering understanding with hands-on leadership, brand
                management, and client communication.
              </p>
            </div>

            <TiltCard maxTilt={3.5} className="nontech-hero-card">
              <div className="nontech-hero-inner">
                <div className="nontech-hero-top">
                  <span className="nontech-status-badge">{NON_TECH.status}</span>
                  <span className="nontech-company-tag">{NON_TECH.company}</span>
                </div>
                <h3 className="nontech-role-title">
                  {NON_TECH.role} at <em>{NON_TECH.company}</em>
                </h3>
                <p className="nontech-summary">{NON_TECH.summary}</p>
              </div>
            </TiltCard>

            <div className="nontech-grid">
              {NON_TECH.pillars.map((pillar) => (
                <TiltCard key={pillar.title} maxTilt={4.5}>
                  <div className="nontech-pillar-inner">
                    <span className="project-num">{pillar.number}</span>
                    <h3 className="nontech-pillar-title">{pillar.title}</h3>
                    <p className="nontech-pillar-desc">{pillar.description}</p>
                    <div className="nontech-tags">
                      {pillar.tags.map((tag) => (
                        <span className="skill-chip" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ─── EXPERIENCE & CERTIFICATIONS ─── */}
        <section id="experience" className="section">
          <div className="container reveal">
            <div className="section-header">
              <div>
                <div className="section-kicker">05 — Background</div>
                <h2 className="section-title">
                  Experience &amp; <em>credentials</em>.
                </h2>
              </div>
            </div>

            <div className="exp-grid">
              <div className="exp-stack">
                {EXPERIENCE.map((item) => (
                  <TiltCard key={item.role} maxTilt={3.5}>
                    <div className="exp-inner">
                      <div className="exp-top">
                        <span className="exp-kind">
                          {item.type === "work" ? "Experience" : "Education"}
                        </span>
                        <span className="exp-period">{item.period}</span>
                      </div>

                      <h3 className="exp-role">{item.role}</h3>
                      <div className="exp-org">
                        {item.org} · {item.location}
                      </div>
                      <p className="exp-desc">{item.description}</p>

                      <div className="exp-foot">
                        {item.metric && <span className="cgpa-pill">{item.metric}</span>}
                        {item.certUrl && (
                          <a
                            href={item.certUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="proj-link primary"
                          >
                            <FileText size={14} />
                            <span>{item.certLabel}</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>

              <div className="certs-panel">
                {CERTS.map((cert) => (
                  <a
                    key={cert.name}
                    href={cert.certUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cert-row"
                  >
                    <div>
                      <div className="cert-name">{cert.name}</div>
                      <div className="cert-issuer">
                        {cert.issuer} · {cert.category}
                      </div>
                    </div>
                    <ArrowUpRight size={17} className="cert-arrow" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── CONTACT BAND ─── */}
        <section id="contact" className="section">
          <div className="container reveal">
            <div className="contact-band">
              <div className="contact-copy">
                <div className="section-kicker">06 — Contact</div>
                <h2>
                  Let&apos;s build something <em>meaningful</em> together.
                </h2>
                <p>
                  Open to AI/ML internships, research collaborations, and full-stack
                  engineering opportunities.
                </p>
              </div>

              <div className="contact-actions">
                <a href={`mailto:${PROFILE.email}`} className="btn-solid">
                  <Mail size={16} />
                  <span>Send Email</span>
                </a>
                <button className="btn-outline" onClick={handleCopyEmail}>
                  {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedEmail ? "Copied!" : PROFILE.email}</span>
                </button>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-square"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-square"
                  aria-label="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container footer-inner">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <span>{PROFILE.location}</span>
          </div>
        </footer>
      </div>

      <AskPoojaBot open={chatOpen} setOpen={setChatOpen} />
    </div>
  );
}
