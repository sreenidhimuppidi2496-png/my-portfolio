import './Projects.css'

const projects = [
  {
    number: '01',
    title: 'CO2 Emission Prediction',
    description:
      'A machine learning application that predicts vehicle CO2 emissions using Multiple Linear Regression.',
    technologies: ['Python', 'Machine Learning', 'Streamlit'],
    githubUrl:
      'https://github.com/sreenidhimuppidi2496-png/CO2-Emission-Prediction',
  },
  {
    number: '02',
    title: 'Research Matching Bot',
    description: 'A research matching bot application.',
    technologies: [
      'Python',
      'Streamlit',
      'ChromaDB',
      'Sentence Transformers',
      'Google Gemini API',
    ],
    githubUrl:
      'https://github.com/sreenidhimuppidi2496-png/ReasearchMatchingBot',
  },
  {
    number: '03',
    title: 'Language Translator',
    description:
      'A language translation application that allows users to translate text between different languages.',
    technologies: ['Python', 'Streamlit'],
    githubUrl:
      'https://github.com/sreenidhimuppidi2496-png/CodeAlpha_LanguageTranslator',
  },
  {
    number: '04',
    title: 'Smart FAQ Chatbot',
    description:
      'An intelligent FAQ chatbot that finds relevant answers to user questions using text similarity techniques.',
    technologies: ['Python', 'Streamlit', 'Machine Learning', 'Scikit-learn'],
    githubUrl:
      'https://github.com/sreenidhimuppidi2496-png/CodeAlpha_FAQChatbot',
  },
  {
    number: '05',
    title: 'AccessSOS',
    description: 'An accessibility-first emergency assistance system.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/sreenidhimuppidi2496-png/AccessSOS',
  },
]

const githubIcon = (
  <svg
    className="project-github-icon"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-heading">My Projects</h2>
          <div className="section-divider" aria-hidden="true" />
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-card-body">
                <div className="project-card-top">
                  <span className="project-icon-badge" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z"
                      />
                    </svg>
                  </span>
                  <span className="project-number">{project.number}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {project.technologies.length > 0 && (
                  <ul className="project-tags" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="project-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="project-card-footer">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-btn"
                    aria-label={`View ${project.title} code on GitHub`}
                    title={`Open ${project.title} repository`}
                  >
                    {githubIcon}
                    <span>View Code</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="project-github-btn project-github-btn-disabled"
                    disabled
                    aria-label={`${project.title} repository link unavailable`}
                    title="Repository URL not added yet"
                  >
                    {githubIcon}
                    <span>View Code</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
