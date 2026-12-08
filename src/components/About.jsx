import './About.css'

const interests = [
  'Software Development',
  'Data Science',
  'Problem Solving',
  'Learning New Technologies',
]

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get to know me</span>
          <h2 className="section-heading">About Me</h2>
          <div className="section-divider" aria-hidden="true" />
        </div>

        <div className="about-grid">
          <div className="about-bio-card">
            <h3 className="about-bio-title">Background</h3>
            <p className="about-intro">
              I&apos;m Sreenidhi Muppidi, a Computer Science and Engineering
              student at Vardhaman College of Engineering. I&apos;m passionate
              about programming, software development and exploring Data
              Science. I enjoy learning new technologies, solving problems and
              developing practical applications.
            </p>

            <div className="about-highlights">
              <div className="about-highlight-item">
                <span className="about-highlight-label">Current Focus</span>
                <span className="about-highlight-value">
                  Software Development &amp; Data Science
                </span>
              </div>
              <div className="about-highlight-item">
                <span className="about-highlight-label">Education</span>
                <span className="about-highlight-value">
                  B.Tech CSE Undergraduate
                </span>
              </div>
            </div>
          </div>

          <div className="about-details-column">
            <div className="about-card">
              <div className="about-card-header">
                <span className="about-icon-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
                    />
                  </svg>
                </span>
                <h3 className="about-card-title">Education</h3>
              </div>

              <ul className="about-education-list">
                <li>
                  <span className="about-label">Degree:</span> B.Tech &ndash;
                  Computer Science and Engineering
                </li>
                <li>
                  <span className="about-label">College:</span> Vardhaman
                  College of Engineering
                </li>
              </ul>
            </div>

            <div className="about-card">
              <div className="about-card-header">
                <span className="about-icon-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                    />
                  </svg>
                </span>
                <h3 className="about-card-title">Interests</h3>
              </div>

              <ul className="about-interests-list">
                {interests.map((interest) => (
                  <li key={interest} className="about-interest-item">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
