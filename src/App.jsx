
import { useEffect, useState } from "react";
import "./index.css";

/* =========================================
   PROJECT DATA
========================================= */

const projects = [
  {
    number: "01",
    title: "RAKSHA Voice",
    category: "DISASTER SAFETY · VOICE AI · HACKODISHA 6.0",
    description:
      "A mobile-friendly proposed disaster-safety prototype with Kendrapara shelter information, simulated alerts, Gnani.ai voice interaction, family check-ins, and cached information.",
    tags: ["Disaster Safety", "Voice AI", "React", "Gnani.ai"],
    status: "HackOdisha 6.0 · Concept prototype",
    link: "https://github.com/priyanshusingh-codes/raksha-voice",
    demoLink: "https://raksha-voice-eksy7j90m-army-ants1.vercel.app/",
    videoLink: "https://youtu.be/eLNh_p1Dlug",
    featured: true,
  },
  {
    number: "02",
    title: "AICTE Application Validation Desk",
    category: "AI · DOCUMENT VALIDATION · SIH",
    description:
      "An AI-assisted application validation concept for document authentication and regulatory compliance verification in AICTE approval workflows.",
    tags: ["AI", "Document Validation", "Compliance"],
    status: "Private project",
    link: null,
    featured: true,
  },
  {
    number: "03",
    title: "Rail ETA Forecasting",
    category: "RAILWAY PREDICTION · SIH 2026",
    description:
      "A railway ETA forecasting project exploring delay prediction and congestion-aware railway information.",
    tags: ["Forecasting", "Railways", "SIH 2026"],
    status: "Public repository",
    link: "https://github.com/priyanshusingh-codes/rail_eta_forecasting",
    featured: true,
  },
  {
    number: "04",
    title: "RailPredict ML",
    category: "MACHINE LEARNING · PYTHON",
    description:
      "A machine-learning project for railway delay prediction, model training, evaluation, and API development.",
    tags: ["Python", "Machine Learning", "FastAPI"],
    status: "Public repository",
    link: "https://github.com/priyanshusingh-codes/railpredict-ml",
    featured: true,
  },
  {
    number: "05",
    title: "DSA-Journey",
    category: "DATA STRUCTURES & ALGORITHMS",
    description:
      "A learning repository for data structures, algorithms, C++ implementations, and problem-solving practice.",
    tags: ["C++", "DSA", "Algorithms"],
    status: "Learning in progress",
    link: "https://github.com/priyanshusingh-codes/DSA-Journey",
  },
  {
    number: "06",
    title: "C-Journey",
    category: "PROGRAMMING FUNDAMENTALS",
    description:
      "A repository documenting C programming concepts, exercises, and programming fundamentals.",
    tags: ["C", "Programming", "Practice"],
    status: "Learning in progress",
    link: "https://github.com/priyanshusingh-codes/C-Journey",
  },
  {
    number: "07",
    title: "Salesman Salary Calculator",
    category: "C · BEGINNER PROJECT",
    description:
      "A C programming project that calculates a salesman's salary using the specified salary and commission logic.",
    tags: ["C", "Calculations", "Programming"],
    status: "Public repository",
    link: "https://github.com/priyanshusingh-codes/salesman-salary-c",
  },
  {
    number: "08",
    title: "c_lang",
    category: "OPEN-SOURCE COLLABORATION",
    description:
      "A repository for exploring C programming examples and contributing to collaborative programming practice.",
    tags: ["C", "GitHub", "Collaboration"],
    status: "Repository",
    link: "https://github.com/priyanshusingh-codes/c_lang",
  },
  {
    number: "09",
    title: "C-Projects",
    category: "C PROGRAMMING",
    description:
      "C programming practice and project work for strengthening foundational programming skills.",
    tags: ["C", "Practice", "GitHub"],
    status: "Repository",
    link: "https://github.com/priyanshusingh-codes/C-Projects",
  },
  {
    number: "10",
    title: "Git Journey",
    category: "DEVELOPER WORKFLOW",
    description:
      "A learning repository for Git, GitHub, version control, and development workflows.",
    tags: ["Git", "GitHub", "Version Control"],
    status: "Learning in progress",
    link: "https://github.com/priyanshusingh-codes/git-journey",
  },
];

/* =========================================
   SKILLS DATA
========================================= */

const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Python"],
  },
  {
    title: "Computer Science",
    skills: [
      "Data Structures",
      "Algorithms",
      "Problem Solving",
    ],
  },
  {
    title: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Railway ETA Forecasting",
      "FastAPI",
    ],
  },
];

/* =========================================
   EDUCATION DATA
========================================= */

const education = [
  {
    number: "01",
    level: "UNDERGRADUATE · EXPECTED 2028",
    qualification: "Bachelor of Technology",
    subject: "Information Technology",
    institution: "Netaji Subhash Engineering College",
    location: "Kolkata, West Bengal",
    affiliation: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
  },
  {
    number: "02",
    level: "HIGHER SECONDARY",
    qualification: "Intermediate of Science",
    subject: "Mathematics",
    institution: "Munshi Singh Mahavidyalaya",
    location: "Motihari, Bihar",
    affiliation: "Bihar University",
  },
  {
    number: "03",
    level: "SECONDARY EDUCATION",
    qualification: "Matriculation",
    subject: "Class 10",
    institution: "Boys High School",
    location: "Motihari, Bihar",
    affiliation: "",
  },
  {
    number: "04",
    level: "PRIMARY & MIDDLE SCHOOL",
    qualification: "Nursery to Class 8",
    subject: "Primary and middle school education",
    institution: "Emmanuel School",
    location: "Motihari, Bihar",
    affiliation: "",
  },
];

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({ project }) {
  return (
    <article
      className={`project-card ${
        project.featured ? "featured-project" : ""
      }`}
    >
      <div className="project-top">
        <span className="project-number">
          {project.number}
        </span>
        <span className="project-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <span className="project-category">
        {project.category}
      </span>

      <h3>{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="tag-list">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      <div className="project-footer">
        <span>{project.status}</span>

        <div className="project-links">
          {project.demoLink && (
            <a href={project.demoLink} target="_blank" rel="noreferrer">
              Live demo ↗
            </a>
          )}

          {project.videoLink && (
            <a href={project.videoLink} target="_blank" rel="noreferrer">
              Demo video ↗
            </a>
          )}

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} repository`}
            >
              {project.demoLink ? "Source ↗" : "View repository ↗"}
            </a>
          ) : (
            <span className="private-label">
              Not publicly accessible
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/* =========================================
   EDUCATION CARD
========================================= */

function EducationCard({ item }) {
  return (
    <article className="education-card">
      <div className="timeline-marker" />

      <div className="education-content">
        <span className="project-category">
          {item.level}
        </span>

        <h3>{item.qualification}</h3>

        <p className="education-subject">
          {item.subject}
        </p>

        <p className="muted">
          {item.institution}
          <br />
          {item.location}
        </p>

        {item.affiliation && (
          <p className="muted education-affiliation">
            {item.affiliation}
          </p>
        )}
      </div>

      <span className="education-badge">
        {item.number}
      </span>
    </article>
  );
}

/* =========================================
   MAIN APP
========================================= */

function App() {
  /* Initialise theme */

  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("portfolio-theme");

      if (savedTheme === "light" || savedTheme === "dark") {
        return savedTheme;
      }
    } catch {
      // Use the system preference if local storage is unavailable.
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  /* Apply and remember theme */

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme switching still works without local storage.
    }
  }, [theme]);

  /* Toggle day/night mode */

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <>
      {/* NAVIGATION */}

      <header className="navbar">
        <a className="brand" href="#home" aria-label="Home">
          PS<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#cv">CV</a>
          <a className="nav-contact" href="#contact">
            Contact ↗
          </a>
        </nav>

        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${
            theme === "dark" ? "day" : "night"
          } mode`}
          title={`Switch to ${
            theme === "dark" ? "day" : "night"
          } mode`}
        >
          <span aria-hidden="true">
            {theme === "dark" ? "☀️" : "🌙"}
          </span>

          <span className="theme-toggle-label">
            {theme === "dark" ? "Day mode" : "Night mode"}
          </span>
        </button>
      </header>

      <main>
        {/* HERO */}

        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              IT UNDERGRADUATE · AI/ML ENTHUSIAST
            </div>

            <p className="hero-intro">Hi, I'm</p>

            <h1>
              Priyanshu
              <br />
              <span>Singh.</span>
            </h1>

            <p className="hero-description">
              An Information Technology undergraduate interested
              in machine learning, software development, and
              building technology that solves real-world problems.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#projects"
              >
                Explore my work ↗
              </a>

              <a
                className="button button-secondary"
                href="/cv.pdf"
                download="Priyanshu_Singh_CV.pdf"
              >
                ↓ Download CV
              </a>

              <a
                className="button button-secondary"
                href="https://github.com/priyanshusingh-codes"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/priyanshu-singh-510952305/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>

            <div className="hero-meta">
              <span>KOLKATA, INDIA</span>
              <span>B.TECH IT · EXPECTED 2028</span>
            </div>
          </div>

          {/* HERO VISUAL */}

          <div className="hero-visual">
            <div className="visual-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="profile-card">
              <span className="card-label">
                DEVELOPER PROFILE
              </span>

              <div className="monogram">
                PS<span>.</span>
              </div>

              <h2>Learn. Build. Improve.</h2>

              <p>
                Turning ideas into working software.
              </p>

              <div className="profile-divider" />

              <div className="profile-row">
                <span>Primary interest</span>
                <strong>AI / ML</strong>
              </div>

              <div className="profile-row">
                <span>Programming</span>
                <strong>C · C++ · Python</strong>
              </div>

              <div className="profile-row">
                <span>Current focus</span>
                <strong>Building projects</strong>
              </div>
            </div>

            <div className="floating-chip chip-top">
              {"{ }"} CODE
            </div>

            <div className="floating-chip chip-bottom">
              AI × ENGINEERING
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section className="about-section" id="about">
          <div className="container about-grid">
            <SectionHeading
              eyebrow="01 / ABOUT ME"
              title="Curiosity, backed by code."
            />

            <div className="about-content">
              <p className="about-lead">
                I'm pursuing a Bachelor of Technology in
                Information Technology at Netaji Subhash
                Engineering College, Kolkata.
              </p>

              <p>
                My educational journey began at Emmanuel School
                in Motihari, continued through Boys High School
                and Munshi Singh Mahavidyalaya, and brought me
                to engineering in Kolkata.
              </p>

              <p>
                I'm developing my programming fundamentals while
                exploring machine learning, algorithms, and
                practical software engineering. My repositories
                document my progress and projects.
              </p>

              <a className="text-link" href="#education">
                Explore my education ↗
              </a>
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section
          className="projects-section container"
          id="projects"
        >
          <SectionHeading
            eyebrow="02 / SELECTED WORK"
            title="Projects & repositories."
            description="Explore my project work, machine-learning experiments, programming practice, and development journey."
          />

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.number}
                project={project}
              />
            ))}
          </div>

          <div className="projects-more">
            <a
              className="button button-secondary"
              href="https://github.com/priyanshusingh-codes"
              target="_blank"
              rel="noreferrer"
            >
              Explore all repositories ↗
            </a>
          </div>
        </section>

        {/* SKILLS */}

        <section className="skills-section" id="skills">
          <div className="container">
            <SectionHeading
              eyebrow="03 / TECHNICAL TOOLKIT"
              title="My learning toolkit."
              description="Programming languages, computer science fundamentals, and technologies I explore through practice."
            />

            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article
                  className="skill-card"
                  key={group.title}
                >
                  <span className="skill-index">
                    0{index + 1}
                  </span>

                  <h3>{group.title}</h3>

                  <div className="tag-list">
                    {group.skills.map((skill) => (
                      <span className="tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <p className="skills-note">
              This reflects my current learning and project
              interests, not a claim of professional proficiency
                in every technology.
            </p>
          </div>
        </section>

        {/* EDUCATION */}

        <section
          className="education-section container"
          id="education"
        >
          <SectionHeading
            eyebrow="04 / EDUCATION"
            title="My academic journey."
            description="From my early schooling in Motihari to pursuing engineering in Kolkata."
          />

          <div className="education-timeline">
            {education.map((item) => (
              <EducationCard key={item.number} item={item} />
            ))}
          </div>
        </section>

        {/* CV DOWNLOAD */}

        <section className="cv-section container" id="cv">
          <div className="cv-card">
            <div className="cv-content">
              <span className="eyebrow">
                05 / MY RESUME
              </span>

              <h2>Want to know more about me?</h2>

              <p>
                Download my CV to explore my education,
                technical skills, projects, and experience
                in one place.
              </p>

              <span className="cv-file-note">
                PDF document · Priyanshu Singh
              </span>
            </div>

            <a
              className="button button-primary"
              href="/cv.pdf"
              download="Priyanshu_Singh_CV.pdf"
            >
              <span aria-hidden="true">↓</span>
              Download my CV
            </a>
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <span className="eyebrow">
              06 / GET IN TOUCH
            </span>

            <h2>
              Let's build
              <br />
              <span>something meaningful.</span>
            </h2>

            <p>
              Interested in AI/ML internships, software
              development, or open-source collaboration?
              Let's connect.
            </p>

            <a
              className="button button-primary"
              href="mailto:mepriyanshu6@gmail.com"
            >
              Email me ↗
            </a>

            <div className="social-links">
              <a
                href="https://github.com/priyanshusingh-codes"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/priyanshu-singh-510952305/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="mailto:mepriyanshu6@gmail.com">
                Email ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer container">
        <a className="brand" href="#home">
          PS<span>.</span>
        </a>

        <p>Designed and built by Priyanshu Singh.</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
