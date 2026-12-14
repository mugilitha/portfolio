import { useEffect, useState, type ReactNode } from 'react';
import './App.css';

interface HighlightMetric {
  label: string;
  value: string;
}

interface StudentProfile {
  name: string;
  initials: string;
  eyebrow: string;
  headline: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  photo: string;
  about: string;
  highlights: HighlightMetric[];
}

type SkillCategory = 'Technical' | 'Professional';

interface SkillItem {
  name: string;
  category: SkillCategory;
  level: string;
}

interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
}

interface ProjectItem {
  featured?: boolean;
  type: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  highlights?: string[];
  screenshots?: ProjectScreenshot[];
}

type HobbyIconName = 'palette' | 'code' | 'spark' | 'book';

interface HobbyItem {
  title: string;
  description: string;
  icon: HobbyIconName;
}

interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score: string;
  details: string;
}

interface ContactCardItem {
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: ReactNode;
}

const STUDENT_PROFILE: StudentProfile = {
  name: 'Mugilitha K',
  initials: 'MK',
  eyebrow: "HI THERE, I'M MUGILITHA K",
  headline: 'I build clean, responsive web pages with thoughtful design.',
  title: 'Front-End Developer | Computer Science Undergraduate',
  location: 'Chennai, India',
  email: 'mugilitha@gmail.com',
  phone: '+91 9884744870',
  linkedin: 'https://www.linkedin.com/in/Mugilitha-k-59ab4a31',
  linkedinLabel: 'linkedin.com/in/Mugilitha-k-59ab4a31',
  github: 'https://github.com/',
  githubLabel: 'github.com',
  photo: '/profile-theme-portrait.jpg',
  about:
    'Enthusiastic Front-End Developer and Computer Science undergraduate with hands-on experience in building responsive, user-friendly web pages and interfaces using HTML, CSS, JavaScript, Bootstrap, and React. Strong interest in UI/UX design and improving user experience, seeking an opportunity to contribute and grow as a developer.',
  highlights: [
    { label: 'Degree', value: 'B.Sc. Computer Science' },
    { label: 'Current CGPA', value: '86.3' },
    { label: 'Focus Area', value: 'Front-End & UI/UX' },
    { label: 'Location', value: 'Chennai, India' },
  ],
};

const SKILLS_DATA: SkillItem[] = [
  { name: 'HTML', category: 'Technical', level: 'Front-End' },
  { name: 'CSS', category: 'Technical', level: 'Front-End' },
  { name: 'JavaScript', category: 'Technical', level: 'Front-End' },
  { name: 'Bootstrap', category: 'Technical', level: 'Front-End' },
  { name: 'Responsive Web Design', category: 'Technical', level: 'UI / UX' },
  { name: 'React', category: 'Technical', level: 'Front-End' },
  { name: 'TypeScript', category: 'Technical', level: 'Front-End' },
  { name: 'Tailwind CSS', category: 'Technical', level: 'UI Styling' },
  { name: 'Java', category: 'Technical', level: 'Programming' },
  { name: 'SQL', category: 'Technical', level: 'Database' },
  { name: 'Microsoft Excel', category: 'Technical', level: 'Data' },
  { name: 'Visual Studio Code', category: 'Technical', level: 'Dev Tool' },
  { name: 'Problem Solving', category: 'Professional', level: 'Core' },
  { name: 'Teamwork & Collaboration', category: 'Professional', level: 'Core' },
  { name: 'Verbal & Written Communication', category: 'Professional', level: 'Core' },
  { name: 'Time Management', category: 'Professional', level: 'Core' },
  { name: 'Task Prioritization', category: 'Professional', level: 'Core' },
];

const PROJECTS_DATA: ProjectItem[] = [
  {
    featured: true,
    type: 'E-Commerce Web App',
    title: 'TuneTrove Music – E-Commerce Website',
    subtitle: 'Feel the Beat. Find Your Sound.',
    description:
      'Built an independent musical instrument and studio gear e-commerce showcase with a clean, responsive storefront layout, interactive Featured Studio Carousel, and persistent browser cookie shopping cart.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Cookie Cart', 'Responsive UI'],
    highlights: [
      'Top navigation bar, search bar & instrument category bento grid',
      'Interactive 5-slide Featured Studio Carousel with auto-play controls',
      '48-Point Bench Inspection & persistent browser cookie cart',
    ],
    screenshots: [
      {
        src: '/tunetrove-1.jpg',
        label: 'Storefront & Categories',
        caption: 'Home page with search bar, flagship banner, and instrument category grid',
      },
      {
        src: '/tunetrove-2.jpg',
        label: 'Studio Carousel',
        caption: 'Interactive Featured Studio Carousel with auto-play and slide selector',
      },
      {
        src: '/tunetrove-3.jpg',
        label: 'Standards & Footer',
        caption: 'Musician-first service highlights, newsletter signup, and department footer',
      },
    ],
  },
  {
    type: 'Web Portfolio',
    title: 'Digital Portfolio Website',
    description:
      'Built a responsive personal portfolio website to showcase education, technical skills, projects, hobbies, and contact details with a clean editorial layout, interactive filtering, and screenshot preview modal.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
  },
  {
    type: 'E-Commerce UI',
    title: 'E-Commerce Website – Home Page',
    description:
      'Designed a user-friendly e-commerce home page featuring a navigation bar, search bar, banner section, product categories, and product display grid focused on visual hierarchy and cross-device responsiveness.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
];

const HOBBIES_DATA: HobbyItem[] = [
  {
    title: 'UI Sketching & Web Design',
    description:
      'Designing clean page layouts, color palettes, and responsive component prototypes.',
    icon: 'palette',
  },
  {
    title: 'Building Mini Web Applications',
    description:
      'Practicing HTML, CSS, JavaScript, and React by crafting interactive landing pages.',
    icon: 'code',
  },
  {
    title: 'Exploring Emerging Tech & Cloud AI',
    description:
      'Learning about cloud AI foundations, modern developer tools, and web accessibility.',
    icon: 'spark',
  },
  {
    title: 'Reading & Communication',
    description:
      'Reading technical articles and refining clear, structured written and verbal communication.',
    icon: 'book',
  },
];

const EDUCATION_DATA: EducationItem[] = [
  {
    period: '2024 – 2027',
    degree: 'Bachelor of Computer Science',
    institution: 'Prince Shri Venkateshwara Arts & Science College',
    score: 'CGPA: 86.3',
    details:
      'Pursuing undergraduate studies focused on web technologies, programming fundamentals, database management, and software design.',
  },
  {
    period: '2021 – 2024',
    degree: 'Senior Secondary Education (12th Grade)',
    institution: 'Ramaniyam Sankara School',
    score: 'Score: 68%',
    details:
      'Completed higher secondary schooling with a strong foundation in analytical thinking and computer studies.',
  },
  {
    period: '2021',
    degree: 'Higher Secondary Education (10th Grade)',
    institution: 'May Field School',
    score: 'Score: 60%',
    details:
      'Completed secondary education, building core academic and problem-solving skills.',
  },
];

const CERTIFICATIONS_DATA: string[] = [
  'Oracle Cloud Infrastructure 2025 Certified AI Foundations',
  'Fundamental of Web Development — Naan Mudhalvan',
  'Overview of English Language Communication — Naan Mudhalvan',
  'Programming in Java — Online Certification Course',
  'Idea Showcase — Certificate of Participation',
];

function HobbyIcon({ name }: { name: HobbyIconName }) {
  switch (name) {
    case 'palette':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.3A3.7 3.7 0 0 0 21 10.8C21 6.5 17 3 12 3Z" />
          <circle cx="7.5" cy="10.5" r="1" fill="currentColor" />
          <circle cx="10.5" cy="7.5" r="1" fill="currentColor" />
          <circle cx="15" cy="8.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'code':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2Z" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        </svg>
      );
  }
}

function Navbar({ studentName, initials }: { studentName: string; initials: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About Me' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#hobbies', label: 'Hobbies' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-badge">{initials}</span>
          <span className="brand-name">{studentName}</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero({ profile }: { profile: StudentProfile }) {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-split">
          <div className="hero-photo-pane">
            <img
              src={profile.photo}
              alt={`${profile.name} — Front-End Developer`}
              className="hero-split-photo"
            />
          </div>

          <div className="hero-copy-pane">
            <p className="hero-kicker">{profile.eyebrow}</p>
            <h1>{profile.headline}</h1>
            <p className="hero-lead">{profile.about}</p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">
                Get In Touch
              </a>
              <a
                className="btn btn-outline"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn btn-outline"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection({ profile }: { profile: StudentProfile }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Introduction</span>
          <h2>About Me</h2>
        </div>

        <div className="about-card">
          <div className="about-text">
            <p>
              I am <strong>{profile.name}</strong>, a Bachelor of Computer Science
              student at Prince Shri Venkateshwara Arts &amp; Science College in{' '}
              {profile.location}.
            </p>
            <p>
              I enjoy turning ideas into clean, responsive web interfaces while
              strengthening my foundation in front-end engineering, Java, and SQL.
            </p>
            <div className="about-contact-row">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span>&bull;</span>
              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
              <span>&bull;</span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <span>&bull;</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <div className="about-metrics">
            {profile.highlights.map((item) => (
              <div key={item.label} className="metric-tile">
                <span className="metric-value">{item.value}</span>
                <span className="metric-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection({ skills }: { skills: SkillItem[] }) {
  const [filter, setFilter] = useState<'All' | SkillCategory>('All');
  const categories: Array<'All' | SkillCategory> = ['All', 'Technical', 'Professional'];

  const filteredSkills =
    filter === 'All' ? skills : skills.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-kicker">Capabilities</span>
            <h2>Skills</h2>
          </div>

          <div className="filter-group" role="group" aria-label="Filter skills by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${filter === category ? 'is-active' : ''}`}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <article key={skill.name} className="skill-card">
              <div className="skill-top">
                <span className="skill-category">{skill.category}</span>
                <span className="skill-level">{skill.level}</span>
              </div>
              <h3>{skill.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const featuredProject = projects.find((p) => p.featured);
  const shots = featuredProject?.screenshots ?? [];
  const currentShot = shots[activeShotIndex] ?? shots[0];

  useEffect(() => {
    if (!lightboxOpen || shots.length === 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveShotIndex((i) => (i + 1) % shots.length);
      if (e.key === 'ArrowLeft') setActiveShotIndex((i) => (i - 1 + shots.length) % shots.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, shots.length]);

  const secondaryProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Featured Work</span>
          <h2>Projects</h2>
        </div>

        <div className="projects-stack">
          {featuredProject && currentShot && (
            <article className="project-card project-featured">
              <div className="featured-info">
                <span className="project-type">{featuredProject.type}</span>
                <h3>{featuredProject.title}</h3>
                {featuredProject.subtitle && (
                  <p className="project-subtitle">{featuredProject.subtitle}</p>
                )}
                <p>{featuredProject.description}</p>

                {featuredProject.highlights && (
                  <ul className="project-highlights">
                    {featuredProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <ul className="project-tags">
                  {featuredProject.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="featured-preview">
                <button
                  type="button"
                  className="preview-window"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Enlarge ${currentShot.label} screenshot`}
                >
                  <div className="window-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span className="window-title">
                      tunetrove-music &bull; {currentShot.label}
                    </span>
                  </div>
                  <img
                    src={currentShot.src}
                    alt={`${featuredProject.title} — ${currentShot.label}`}
                    className="preview-img"
                  />
                  <span className="preview-zoom-hint">Click to enlarge</span>
                </button>

                <p className="shot-caption">{currentShot.caption}</p>

                <div className="shot-tabs" role="group" aria-label="TuneTrove Music screenshots">
                  {shots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      className={`shot-tab ${idx === activeShotIndex ? 'is-active' : ''}`}
                      onClick={() => setActiveShotIndex(idx)}
                    >
                      {idx + 1}. {shot.label}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          )}

          <div className="projects-secondary-grid">
            {secondaryProjects.map((project) => (
              <article key={project.title} className="project-card">
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>

      {lightboxOpen && currentShot && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Project screenshot preview"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <span>{currentShot.label}</span>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close preview"
                onClick={() => setLightboxOpen(false)}
              >
                &times;
              </button>
            </div>
            <img src={currentShot.src} alt={currentShot.label} className="lightbox-img" />
            <div className="lightbox-footer">
              <p>{currentShot.caption}</p>
              <div className="lightbox-controls">
                <button
                  type="button"
                  onClick={() => setActiveShotIndex((i) => (i - 1 + shots.length) % shots.length)}
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveShotIndex((i) => (i + 1) % shots.length)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function HobbiesSection({ hobbies }: { hobbies: HobbyItem[] }) {
  return (
    <section id="hobbies" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Beyond Academics</span>
          <h2>Hobbies &amp; Interests</h2>
        </div>

        <div className="hobbies-grid">
          {hobbies.map((hobby) => (
            <article key={hobby.title} className="hobby-card">
              <div className="hobby-icon">
                <HobbyIcon name={hobby.icon} />
              </div>
              <h3>{hobby.title}</h3>
              <p>{hobby.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection({
  education,
  certifications,
}: {
  education: EducationItem[];
  certifications: string[];
}) {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Academic Background</span>
          <h2>Education Details</h2>
        </div>

        <div className="education-layout">
          <div className="timeline">
            {education.map((item) => (
              <article key={`${item.period}-${item.degree}`} className="edu-card">
                <div className="edu-header">
                  <span className="edu-period">{item.period}</span>
                  <span className="edu-score">{item.score}</span>
                </div>
                <h3>{item.degree}</h3>
                <p className="edu-institution">{item.institution}</p>
                <p className="edu-desc">{item.details}</p>
              </article>
            ))}
          </div>

          <aside className="cert-card">
            <h3>Certifications &amp; Achievements</h3>
            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ profile }: { profile: StudentProfile }) {
  const contactItems: ContactCardItem[] = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
      icon: (
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M2.5 5.5A1.5 1.5 0 0 1 4 4h12a1.5 1.5 0 0 1 1.5 1.5v.38l-7.5 4.5-7.5-4.5V5.5Zm0 2.13v6.87A1.5 1.5 0 0 0 4 16h12a1.5 1.5 0 0 0 1.5-1.5V7.63l-7.11 4.27a.75.75 0 0 1-.78 0L2.5 7.63Z" />
        </svg>
      ),
    },
    {
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
      external: false,
      icon: (
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      value: profile.linkedinLabel,
      href: profile.linkedin,
      external: true,
      icon: (
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M4.5 3A1.5 1.5 0 1 0 4.5 6 1.5 1.5 0 0 0 4.5 3ZM3.25 7.5h2.5v9.25h-2.5V7.5Zm5 0h2.4v1.26h.03c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.67 3 3.84v5.45h-2.5v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-2.5V7.5Z" />
        </svg>
      ),
    },
    {
      label: 'GitHub',
      value: profile.githubLabel,
      href: profile.github,
      external: true,
      icon: (
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M10 1.67a8.33 8.33 0 0 0-2.63 16.24c.42.08.57-.18.57-.4v-1.4c-2.31.5-2.8-1.12-2.8-1.12-.38-.96-.92-1.21-.92-1.21-.75-.52.06-.5.06-.5.83.06 1.27.85 1.27.85.74 1.27 1.94.9 2.41.69.07-.54.29-.9.52-1.11-1.84-.21-3.78-.92-3.78-4.1 0-.91.32-1.65.86-2.23-.09-.21-.37-1.06.08-2.2 0 0 .7-.23 2.29.85a7.98 7.98 0 0 1 4.18 0c1.59-1.08 2.29-.85 2.29-.85.45 1.14.17 1.99.08 2.2.54.58.86 1.32.86 2.23 0 3.19-1.94 3.89-3.79 4.1.3.26.57.77.57 1.55v2.3c0 .22.15.48.57.4A8.33 8.33 0 0 0 10 1.67Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Connect</span>
          <h2>Contact Details</h2>
        </div>

        <div className="contact-grid">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="contact-detail-card"
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
            >
              <div className="contact-icon">{item.icon}</div>
              <div className="contact-meta">
                <span className="contact-label">{item.label}</span>
                <span className="contact-value">{item.value}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ profile }: { profile: StudentProfile }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {new Date().getFullYear()} <strong>{profile.name}</strong> &bull;{' '}
          {profile.location}
        </p>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <div className="animated-bg" aria-hidden="true">
        <div className="bg-pattern" />
        <div className="bg-orb bg-orb-one" />
        <div className="bg-orb bg-orb-two" />
      </div>

      <div className="app-wrapper">
        <Navbar studentName={STUDENT_PROFILE.name} initials={STUDENT_PROFILE.initials} />
        <main>
          <Hero profile={STUDENT_PROFILE} />
          <AboutSection profile={STUDENT_PROFILE} />
          <SkillsSection skills={SKILLS_DATA} />
          <ProjectsSection projects={PROJECTS_DATA} />
          <HobbiesSection hobbies={HOBBIES_DATA} />
          <EducationSection
            education={EDUCATION_DATA}
            certifications={CERTIFICATIONS_DATA}
          />
          <ContactSection profile={STUDENT_PROFILE} />
        </main>
        <Footer profile={STUDENT_PROFILE} />
      </div>
    </div>
  );
}
