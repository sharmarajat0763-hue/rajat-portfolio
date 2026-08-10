import { skillGroups, stats } from '../data/content'
import './Skills.css'

export function SkillsPage() {
  return (
    <div className="container page-enter skills-page">
      <header className="skills-hero">
        <p className="section-kicker">Capabilities</p>
        <h1 className="section-title">Skills & Stack</h1>
        <p className="section-copy">
          A practical mobile toolkit used to design, build, ship, and scale React Native products
          across iOS and Android.
        </p>
      </header>

      <div className="skills-stats">
        {stats.slice(0, 3).map((stat) => (
          <article key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>

      <div className="skill-groups">
        {skillGroups.map((group) => (
          <section key={group.title} className="skill-group">
            <h2>{group.title}</h2>
            <div className="skill-chips">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
