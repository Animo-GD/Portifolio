const closedSourceProjects = [
  {
    name: "News Feed",
    description:
      "Production news ingestion and delivery pipeline with stable feed serving.",
    link: "http://news.20.112.237.54.sslip.io/"
  },
  {
    name: "Video Feeds",
    description:
      "Clip generation and video processing workflow served as an API-backed product.",
    link: "http://video-clip.20.112.237.54.sslip.io/"
  },
  {
    name: "Traffic Orch",
    description:
      "Traffic orchestration system for service dispatching and request routing.",
    link: "http://traffic.20.112.237.54.sslip.io/"
  }
];

const openSourceProjects = [
  {
    name: "Local RAG System",
    description:
      "Local retrieval-augmented generation stack for knowledge-grounded answers.",
    link: "https://github.com/Animo-GD/Local-RAG-Application"
  },
  {
    name: "Full Stack Chief AI",
    description:
      "Full-stack AI application architecture with integrated backend and frontend.",
    link: "https://github.com/Animo-GD/Chief-AI"
  },
  {
    name: "Venom Shop Management System",
    description:
      "Shop operations platform with workflow-focused management features.",
    link: "https://github.com/Animo-GD/Venom-Shop-Management"
  }
];

const contactDetails = [
  {
    label: "Email",
    value: "moaazanwarsoliman@gmail.com",
    href: "mailto:moaazanwarsoliman@gmail.com"
  },
  { label: "Phone", value: "+20 101 439 7578", href: "tel:+201014397578" },
  { label: "Phone", value: "+20 111 682 3857", href: "tel:+201116823857" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/moaazsolomon",
    href: "https://linkedin.com/in/moaazsolomon"
  },
  {
    label: "GitHub",
    value: "github.com/Animo-GD",
    href: "https://github.com/Animo-GD"
  },
  { label: "Location", value: "Cairo, Egypt" }
];

const stats = [
  { label: "Closed-Source Systems", value: "3" },
  { label: "Open-Source Projects", value: "3" },
  { label: "Current Role", value: "AI Engineer" }
];

function ProjectCard({ project, badge }) {
  return (
    <article className="project-card">
      <div className="project-head">
        <span className="badge">{badge}</span>
        <span className="project-dot" aria-hidden="true" />
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <a href={project.link} target="_blank" rel="noreferrer">
        Visit
      </a>
    </article>
  );
}

export default function App() {
  return (
    <div className="page-shell">
      <div className="ambient ambient-1" aria-hidden="true" />
      <div className="ambient ambient-2" aria-hidden="true" />

      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">AI Engineer Portfolio</p>
          <h1>Moaaz Anwar Soliman</h1>
          <p>
            Building practical AI systems across traffic orchestration, media
            pipelines, and full-stack product delivery.
          </p>

          <div className="quick-contact">
            <a href="mailto:moaazanwarsoliman@gmail.com">
              moaazanwarsoliman@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/moaazsolomon"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/moaazsolomon
            </a>
          </div>

          <div className="hero-actions">
            <a href="#projects">View Projects</a>
            <a href="/Moaaz_AI_CV.pdf" target="_blank" rel="noreferrer">
              Download CV
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img src="/profile.png" alt="Moaaz profile" />
        </div>
      </header>

      <section className="stats-strip">
        {stats.map((item) => (
          <article className="stat" key={item.label}>
            <p>{item.value}</p>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <main id="projects">
        <section className="section">
          <div className="section-heading">
            <h2>Closed-Source Projects</h2>
            <p>Live production systems and private builds.</p>
          </div>
          <div className="grid">
            {closedSourceProjects.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                badge="Private Product"
              />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2>Open-Source Projects</h2>
            <p>Public repositories and collaborative builds.</p>
          </div>
          <div className="grid">
            {openSourceProjects.map((project) => (
              <ProjectCard key={project.name} project={project} badge="GitHub" />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2>Contact</h2>
            <p>Direct channels for collaboration and opportunities.</p>
          </div>
          <div className="contact-grid">
            {contactDetails.map((item) => (
              <article className="contact-item" key={`${item.label}-${item.value}`}>
                <span>{item.label}</span>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.value}
                  </a>
                ) : (
                  <p>{item.value}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          Open to AI engineering opportunities and collaborations. <a href="mailto:moaazanwarsoliman@gmail.com">moaazanwarsoliman@gmail.com</a>
        </p>
        <small>{new Date().getFullYear()} Moaaz</small>
      </footer>
    </div>
  );
}
