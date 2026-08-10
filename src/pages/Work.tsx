import { useState } from 'react'
import { projects } from '../data/content'
import './Work.css'

export function WorkPage() {
  const [view, setView] = useState<'grid' | 'slider'>('grid')

  return (
    <div className="container page-enter work-page">
      <header className="work-hero">
        <div>
          <p className="section-kicker">Portfolio</p>
          <h1 className="section-title">Selected Work</h1>
          <p className="section-copy">
            Explore production projects across mobile applications. Switch between grid and slider
            views for the browsing style you prefer.
          </p>
        </div>
        <div className="view-toggle" role="group" aria-label="Project layout">
          <button
            type="button"
            className={view === 'grid' ? 'active' : undefined}
            onClick={() => setView('grid')}
          >
            Grid
          </button>
          <button
            type="button"
            className={view === 'slider' ? 'active' : undefined}
            onClick={() => setView('slider')}
          >
            Slider
          </button>
        </div>
      </header>

      <div className={view === 'grid' ? 'project-grid' : 'project-slider'}>
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className="project-top">
              <div className="project-badges">
                <span className="chip chip-accent">{project.status}</span>
                <span className="chip">{project.category}</span>
              </div>
              <span className="project-period">{project.period}</span>
            </div>
            <h2>{project.title}</h2>
            <p className="project-role">{project.role}</p>
            <p>{project.description}</p>
            <p className="project-impact">{project.impact}</p>
            <div className="tech-row">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            {project.links.length > 0 ? (
              <div className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  )
}
