import { useState, useEffect, useRef } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import GlitterCursor from './components/GlitterCursor';

/* ============================================================
   DATA
   ============================================================ */
const PROJECTS = [
  {
    id: 'solar-flare',
    title: 'Solar Flare Forecasting System',
    hackathon: 'ISRO Bhartiya Antariksh Hackathon 2026',
    category: 'ai-ml',
    type: 'Collaborative Project',
    featured: true,
    tech: ['Python', 'LightGBM', 'PyTorch', 'HistGradientBoosting', 'Wavelets'],
    github: 'https://github.com/RamK2006/SolarFlareForecasting-main',
    live: 'https://solar-flare-forecasting-main.vercel.app/',
    desc: 'End-to-end solar flare detection and forecasting framework for space weather warning. Integrates statistical detectors (Dual-Window, CUSUM, Wavelet) alongside ML models and a custom deep MLP for high-recall screening. Validated against 2,783 events from Heliophysics Event Knowledgebase achieving 85.7% accuracy.',
  },
  {
    id: 'money-muling',
    title: 'Money Muling Detection System',
    hackathon: 'RIFT 2026 Hackathon — Semifinalist',
    category: 'fullstack',
    type: 'Team Lead (4-member)',
    featured: true,
    tech: ['Node.js', 'Express.js', 'React', 'D3.js', 'Graph Theory'],
    github: 'https://github.com/RamK2006/money_mulling_detection__rift-26',
    desc: 'Graph-based financial-fraud detector modelling bank transactions as directed graphs. Applies cycle detection (DFS), smurfing pattern analysis (fan-in/fan-out), shell-network identification (BFS), velocity analysis, and structuring detection to flag suspicious accounts. Features an interactive D3-force visualization frontend.',
  },
  {
    id: 'congestion-intel',
    title: 'Event-Driven Congestion Intelligence',
    hackathon: 'Flipkart GridLock Hackathon — Round 2',
    category: 'ai-ml',
    type: 'Solo Project',
    featured: false,
    tech: ['Python', 'Flask', 'LightGBM', 'HDBSCAN', 'Leaflet.js'],
    github: 'https://github.com/RamK2006/Event-Driven-Congestion-Intelligence-System',
    live: 'https://event-driven-congestion.vercel.app/',
    desc: 'Real-time traffic incident response platform processing 8K+ historical records in Bengaluru to predict severity, road closures, and clearance times using Optuna-tuned LightGBM. Incorporates HDBSCAN clustering for hotspot visualization.',
  },
  {
    id: 'compintel',
    title: 'CompIntel — Compensation Intelligence',
    category: 'fullstack',
    type: 'Solo Project',
    featured: false,
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Google OAuth'],
    github: 'https://github.com/RamK2006/compintel_production',
    desc: 'Salary benchmarking platform comparing tech compensation by tier, role, seniority, and location. Models compensation bands dynamically, addressing the gap that job titles alone don\'t reflect pay bands. Secure OAuth sign-in with Neon Postgres backend.',
  },
  {
    id: 'traffic-demand',
    title: 'GridLock Traffic Demand Predictor',
    hackathon: 'Flipkart GridLock Challenge',
    category: 'ai-ml',
    type: 'Solo Project',
    featured: false,
    tech: ['Python', 'XGBoost', 'LightGBM', 'Optuna', 'Geohash'],
    github: 'https://github.com/RamK2006/Flipkart_Gridlock_Traffic_Demand_Predictor',
    desc: 'High-precision traffic demand forecasting pipeline with advanced time-cyclical features, geohash spatial encoding, and out-of-fold target encoding. Leverages an Optuna-optimized weighted blend (XGBoost + LightGBM + Ridge) to achieve RMSE 0.0353.',
  },
  {
    id: 'ecg-arrhythmia',
    title: 'ECG Arrhythmia Classification',
    category: 'ai-ml',
    type: 'Solo Project',
    featured: false,
    tech: ['PyTorch', 'FastAPI', 'NeuroKit2', 'MLflow', 'Docker'],
    github: 'https://github.com/RamK2006/ecg_arrythmia',
    desc: 'Deep learning medical classifier mapping ECG signals to AAMI standard beat types. Compares CNN+LSTM champion model against 1D-CNN and BiLSTM baselines. Uses Focal Loss for class imbalance, patient-level splits to prevent leakage, and 1D Grad-CAM for explainability.',
  },
  {
    id: 'cineiq',
    title: 'CineIQ — Movie Discovery Platform',
    hackathon: 'ECSoC 2026 — Project Admin',
    category: 'fullstack',
    type: 'Project Admin',
    featured: false,
    tech: ['Next.js', 'React', 'FastAPI', 'PostgreSQL', 'Redis', 'Qdrant'],
    github: 'https://github.com/RamK2006/cineiq',
    desc: 'Next-gen movie recommendation platform with collaborative watch party concept. Leading 10+ open-source contributors as Project Admin for ECSoC\'26, scoping 60+ GitHub issues, conducting code reviews, and guiding contributor workflows.',
  },
];

const SKILLS = {
  Languages: ['JavaScript', 'TypeScript', 'Python', 'C/C++', 'SQL'],
  Frontend: ['React.js', 'Next.js', 'Tailwind CSS', 'D3.js'],
  Backend: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs'],
  'Databases & ORM': ['PostgreSQL', 'Prisma', 'Redis', 'Qdrant'],
  'Data & ML': ['PyTorch', 'LightGBM', 'XGBoost', 'scikit-learn', 'HDBSCAN'],
  'Tools & Infra': ['Git/GitHub', 'Docker', 'Vercel', 'MLflow', 'Google OAuth'],
};

const CERTS = [
  { org: 'NPTEL', title: 'Data Analytics with Python' },
  { org: 'AlgoUniversity', title: 'Nurture Camp — Web Dev, DSA, CS Fundamentals' },
  { org: 'AlgoUniversity', title: '4-Day AI Engineering Workshop' },
  { org: 'LamprosDAO', title: 'Web3 & Rust Fundamentals' },
  { org: 'CDAC', title: 'Virtual Training Internship' },
];

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'fullstack', label: 'Full Stack' },
];

const NAV_SECTIONS = ['projects', 'skills', 'journey', 'connect'];

/* ============================================================
   APP
   ============================================================ */
const App = () => {
  const [filter, setFilter] = useState('all');
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const revealRefs = useRef([]);

  // Navbar scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]); // re-observe when filter changes

  // Active section observer for nav
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    NAV_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <GlitterCursor />

      {/* ── Navbar ── */}
      <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <div className="nav__brand" onClick={() => scrollTo('hero')} style={{ cursor: 'pointer' }}>
            RAM<span>.</span>
          </div>
          <ul className="nav__links">
            {NAV_SECTIONS.map((s) => (
              <li key={s}>
                <button
                  className={`nav__link${activeSection === s ? ' nav__link--active' : ''}`}
                  onClick={() => scrollTo(s)}
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="hero" className="hero">
        <div className="hero__label">Portfolio // 2026</div>
        <h1 className="hero__name">
          <span>Ram Kumar</span>
          <span>Bissa</span>
        </h1>
        <div className="hero__tagline">
          AI/ML Enthusiast<span className="dot" />Full Stack Developer<span className="dot" />Problem Solver
        </div>
        <div className="hero__actions">
          <a href="mailto:rammkumar23108@gmail.com" className="hero__btn hero__btn--primary">
            <Mail size={14} /> Get In Touch
          </a>
          <a href="https://github.com/RamK2006" target="_blank" rel="noreferrer" className="hero__btn">
            <Github size={14} /> GitHub
          </a>
          <a href="https://linkedin.com/in/ram-kumar-bissa-a12a69411" target="_blank" rel="noreferrer" className="hero__btn">
            <Linkedin size={14} /> LinkedIn
          </a>
        </div>
        <div className="hero__scroll">
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </div>
      </section>

      <div className="container">
        {/* ── Stats ── */}
        <div className="stats-grid reveal">
          <div className="stat-item">
            <div className="stat-value stat-value--accent">250+</div>
            <div className="stat-label">GitHub Commits</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">18+</div>
            <div className="stat-label">Repositories</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">7+</div>
            <div className="stat-label">Hackathons</div>
          </div>
          <div className="stat-item">
            <div className="stat-value stat-value--amber">MLSS</div>
            <div className="stat-label">Amazon 2026 Selected</div>
          </div>
        </div>

        {/* ── About ── */}
        <div className="reveal" style={{ marginBottom: '60px' }}>
          <p className="about-text">
            <strong>B.Tech in Electronics & Communication Engineering</strong> at the Indian Institute of Information Technology, Pune (2024–2028).
            I build systems that bridge statistical modeling, machine learning, and full-stack engineering to solve real-world infrastructure problems —
            from forecasting solar flares for ISRO to detecting financial fraud through graph theory.
            3× hackathon semifinalist, 2× finalist.
          </p>
        </div>

        <div className="section__divider" />

        {/* ── Projects ── */}
        <section id="projects" className="section">
          <div className="section__header reveal">
            <span className="section__number">01 // Projects</span>
            <h2 className="section__title">Engineering & Research</h2>
            <div className="section__subtitle">Selected builds from hackathons, research, and production</div>
          </div>

          <div className="filter-bar reveal">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className={`filter-btn${filter === f.id ? ' filter-btn--active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((p, idx) => (
              <article
                key={p.id}
                className={`project-card${p.featured ? ' project-card--featured' : ''} reveal`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="project-card__top">
                  <span className="project-card__type">{p.type}</span>
                  {p.hackathon && <span className="project-card__badge">{p.hackathon.includes('—') ? p.hackathon.split('—')[1].trim() : 'Hackathon'}</span>}
                </div>
                <h3 className="project-card__title">{p.title}</h3>
                {p.hackathon && (
                  <div className="project-card__hackathon">{p.hackathon.split('—')[0].trim()}</div>
                )}
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__tech">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>
                <div className="project-card__links">
                  <a href={p.github} target="_blank" rel="noreferrer" className="project-card__link">
                    <Github size={13} /> Source
                  </a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="project-card__link project-card__link--live">
                      <ExternalLink size={13} /> Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="section__divider" />

        {/* ── Skills ── */}
        <section id="skills" className="section">
          <div className="section__header reveal">
            <span className="section__number">02 // Skills</span>
            <h2 className="section__title">Technical Stack</h2>
            <div className="section__subtitle">Core competencies and tools</div>
          </div>

          <div className="skills-grid reveal">
            {Object.entries(SKILLS).map(([category, skills]) => (
              <div key={category} className="skill-category">
                <div className="skill-category__label">{category}</div>
                <div className="skill-category__tags">
                  {skills.map((s) => (
                    <span key={s} className="skill-tag">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="section__divider" />

        {/* ── Journey ── */}
        <section id="journey" className="section">
          <div className="section__header reveal">
            <span className="section__number">03 // Journey</span>
            <h2 className="section__title">Education & Achievements</h2>
            <div className="section__subtitle">Academic path and milestones</div>
          </div>

          <div className="journey-grid">
            <div className="reveal">
              <div className="journey-block__title">Education</div>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-item__year">2024 – 2028</div>
                  <div className="timeline-item__title">Bachelor of Technology</div>
                  <div className="timeline-item__sub">Electronics & Communication Engineering</div>
                  <div className="timeline-item__school">Indian Institute of Information Technology, Pune</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-item__year">2023</div>
                  <div className="timeline-item__title">Higher Secondary (XII) — RBSE</div>
                  <div className="timeline-item__sub">GVT Mohata MC Sr Sec School, Bikaner</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-item__year">2021</div>
                  <div className="timeline-item__title">Secondary (X) — RBSE</div>
                  <div className="timeline-item__sub">Govt Sr Sec School, Bikaner</div>
                </div>
              </div>
            </div>

            <div className="reveal" style={{ transitionDelay: '120ms' }}>
              <div className="journey-block__title">Achievements</div>
              <div className="achievements-list">
                <div className="achievement-item">
                  <span className="achievement-item__tag">Selected · 2026</span>
                  <div className="achievement-item__title">Amazon ML Summer School (MLSS) 2026</div>
                  <div className="achievement-item__desc">Selected participant for Amazon's intensive machine learning program.</div>
                </div>
                <div className="achievement-item">
                  <span className="achievement-item__tag">Open Source · 2026</span>
                  <div className="achievement-item__title">ECSoC'26 — Project Admin for CineIQ</div>
                  <div className="achievement-item__desc">Leading 10+ contributors, scoping 60+ issues in a 2-month open-source program.</div>
                </div>
                <div className="achievement-item">
                  <span className="achievement-item__tag">Competitions · 2024–2026</span>
                  <div className="achievement-item__title">7+ Hackathons — 3× Semifinalist, 2× Finalist</div>
                  <div className="achievement-item__desc">ISRO BAH, Flipkart GridLock, RIFT, and more. Building under pressure.</div>
                </div>
                <div className="achievement-item">
                  <span className="achievement-item__tag">Development · 2024–2026</span>
                  <div className="achievement-item__title">250+ Commits · 18+ Repositories</div>
                  <div className="achievement-item__desc">Active open-source contributions across ML, full-stack, and data projects.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="certs-grid reveal">
            {CERTS.map((c, i) => (
              <div key={i} className="cert-item">
                <div className="cert-item__org">{c.org}</div>
                <div className="cert-item__title">{c.title}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="section__divider" />

        {/* ── Connect ── */}
        <section id="connect" className="connect reveal">
          <span className="section__number">04 // Connect</span>
          <h2 className="connect__heading">Let's Build Something</h2>
          <p className="connect__sub">
            Actively looking for opportunities in AI/ML and full-stack development.
            Let's talk about ideas, projects, or collaborations.
          </p>
          <div className="connect__links">
            <a href="mailto:rammkumar23108@gmail.com" className="connect__link connect__link--email">
              <Mail size={16} /> rammkumar23108@gmail.com
            </a>
            <a href="https://github.com/RamK2006" target="_blank" rel="noreferrer" className="connect__link connect__link--github">
              <Github size={16} /> GitHub
            </a>
            <a href="https://linkedin.com/in/ram-kumar-bissa-a12a69411" target="_blank" rel="noreferrer" className="connect__link connect__link--linkedin">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="footer">
          <div>© 2026 Ram Kumar Bissa. All links verified <span>active</span>.</div>
          <div>Built with React + Vite</div>
        </footer>
      </div>
    </>
  );
};

export default App;
