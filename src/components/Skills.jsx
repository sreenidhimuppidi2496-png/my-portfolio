import './Skills.css'

const skills = [
  {
    name: 'Java',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 10h11v4a5 5 0 01-5 5H10a5 5 0 01-5-5v-4zm11 1h2a2 2 0 010 4h-2M8 6c0-1.2 1-1.5 1-2.5M12 6c0-1.2 1-1.5 1-2.5M4 21h14"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3c-3 0-3.5 1.3-3.5 3v2h5v1H7c-2 0-3.5 1.3-3.5 3.5S4.8 16 7 16h1.5v-2.2c0-1.8 1.5-3.3 3.3-3.3h3.7c1.4 0 2.5-1.1 2.5-2.5V6c0-1.7-1.2-3-3.5-3H12zm0 18c3 0 3.5-1.3 3.5-3v-2h-5v-1H17c2 0 3.5-1.3 3.5-3.5S19.2 8 17 8h-1.5v2.2c0 1.8-1.5 3.3-3.3 3.3H8.5C7.1 13.5 6 14.6 6 16v2c0 1.7 1.2 3 3.5 3H12z"
        />
        <circle cx="10.2" cy="5.7" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="13.8" cy="18.3" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'C',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon
          strokeLinecap="round"
          strokeLinejoin="round"
          points="12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 9.2a4.2 4.2 0 100 5.6"
        />
      </svg>
    ),
  },
  {
    name: 'HTML',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.5 8h7l-.3 3H9l.3 3.5L12 15.5l2.7-1 .2-2"
        />
      </svg>
    ),
  },
  {
    name: 'CSS',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.5 8h7l-.5 3.5H9.5m5.5 0l-.4 3.5-2.6 1-2.6-1-.1-1.5"
        />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 10.5v5a2 2 0 01-3.2 1.6M16.5 11.5a1.8 1.8 0 00-3 .3c-.4 1 .2 1.8 1.4 2.2 1.3.4 2 1.1 1.7 2.2a2 2 0 01-3.5.7"
        />
      </svg>
    ),
  },
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.5 10c1-3 3.2-4.5 6-4.5 3.5 0 4.2 2.5 5.8 3 1.1.3 2-.1 2.7-1.1-1 3-3.2 4.5-6 4.5-3.5 0-4.2-2.5-5.8-3-1.1-.3-2 .1-2.7 1.1zM3 16c1-3 3.2-4.5 6-4.5 3.5 0 4.2 2.5 5.8 3 1.1.3 2-.1 2.7-1.1-1 3-3.2 4.5-6 4.5-3.5 0-4.2-2.5-5.8-3-1.1-.3-2 .1-2.7 1.1z"
        />
      </svg>
    ),
  },
  {
    name: 'MySQL',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
        />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3c3.5 3.5 5.5 7 5.5 10.5A5.5 5.5 0 0112 19a5.5 5.5 0 01-5.5-5.5C6.5 10 8.5 6.5 12 3z"
        />
        <path strokeLinecap="round" d="M12 9v12" />
      </svg>
    ),
  },
  {
    name: 'Git',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="6.5" cy="6.5" r="2" />
        <circle cx="6.5" cy="17.5" r="2" />
        <circle cx="17.5" cy="8.5" r="2" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.5 8.5v7M8.5 17.5h3a4 4 0 004-4v-3"
        />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
]

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Stack</span>
          <h2 className="section-heading">Skills &amp; Technologies</h2>
          <div className="section-divider" aria-hidden="true" />
        </div>

        <ul className="skills-grid" aria-label="Skills and technologies">
          {skills.map((skill) => (
            <li key={skill.name} className="skill-card">
              <span className="skill-icon-badge" aria-hidden="true">
                {skill.icon}
              </span>
              <span className="skill-name">{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Skills
