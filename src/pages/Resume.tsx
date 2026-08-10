import { useState } from 'react'
import {
  achievements,
  awards,
  education,
  experience,
  languages,
  profile,
  skillGroups,
} from '../data/content'
import './Resume.css'

const tabs = ['Experience', 'Education', 'Skills', 'About'] as const

export function ResumePage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Experience')

  return (
    <div className="container page-enter resume-page">
      <header className="resume-hero">
        <div>
          <p className="section-kicker">Resume</p>
          <h1 className="section-title">Experience & background</h1>
          <p className="section-copy">
            {profile.role} focused on React Native delivery, release ownership, and AI-assisted
            product engineering.
          </p>
        </div>
        <a className="btn btn-accent" href={profile.resumeUrl} download>
          Download PDF
        </a>
      </header>

      <div className="resume-tabs" role="tablist" aria-label="Resume sections">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            className={tab === item ? 'active' : undefined}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === 'Experience' ? (
        <section className="timeline">
          <h2>My Experience</h2>
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="timeline-item">
              <div className="timeline-meta">
                <span>{job.period}</span>
              </div>
              <div className="timeline-body">
                <h3>{job.title}</h3>
                <p className="company">{job.company}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {tab === 'Education' ? (
        <section className="edu-grid">
          {education.map((item) => (
            <article key={`${item.degree}-${item.period}`}>
              <span>{item.period}</span>
              <h3>{item.degree}</h3>
              <p>{item.school}</p>
            </article>
          ))}
          <article>
            <span>Recognition</span>
            <h3>Awards</h3>
            <ul>
              {awards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </article>
        </section>
      ) : null}

      {tab === 'Skills' ? (
        <section className="resume-skills">
          {skillGroups.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-chips">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
          <article>
            <h3>Languages</h3>
            <ul>
              {languages.map((lang) => (
                <li key={lang.name}>
                  <strong>{lang.name}</strong> — {lang.level}
                </li>
              ))}
            </ul>
          </article>
        </section>
      ) : null}

      {tab === 'About' ? (
        <section className="about-panel">
          <h2>About me</h2>
          <p>{profile.summary}</p>
          <ul>
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
