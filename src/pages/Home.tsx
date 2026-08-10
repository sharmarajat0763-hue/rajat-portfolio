import { Link } from 'react-router-dom'
import portraitPhoto from '../assets/IMG_7092_Original.jpg'
import { profile, projects, stats } from '../data/content'
import './Home.css'

export function HomePage() {
  return (
    <div className="container page-enter home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="section-kicker">{profile.role}</p>
          <h1>
            Hello I&apos;m <span>{profile.name}</span>
          </h1>
          <p className="hero-summary">{profile.summary}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <Link to="/work" className="btn btn-accent">
              View Work
            </Link>
            <a className="btn btn-ghost" href={profile.resumeUrl} download>
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orb orb-a" aria-hidden="true" />
          <div className="orb orb-b" aria-hidden="true" />
          <figure className="portrait-frame">
            <img
              src={portraitPhoto}
              alt={`${profile.name} at the Taj Mahal`}
            />
            <figcaption>
              <p>{profile.specialty}</p>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="stats-grid" aria-label="Highlights">
        {stats.map((stat) => (
          <article key={stat.label} className="stat-item">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </section>

      <section className="featured">
        <div className="featured-head">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 className="section-title">Apps I&apos;ve shipped</h2>
            <p className="section-copy">
              Production React Native products across meal planning, finance, accessibility,
              hospitality, and logistics — with live links where available.
            </p>
          </div>
          <Link to="/work" className="btn btn-ghost">
            All projects
          </Link>
        </div>

        <div className="featured-grid">
          {projects.slice(0, 3).map((project) => (
            <article key={project.title} className="featured-card">
              <div className="featured-meta">
                <span className="chip chip-accent">{project.status}</span>
                <span className="chip">{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-row">
                {project.tech.slice(0, 4).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              {project.links[0] ? (
                <a href={project.links[0].href} target="_blank" rel="noreferrer">
                  {project.links[0].label} →
                </a>
              ) : (
                <Link to="/work">View details →</Link>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
