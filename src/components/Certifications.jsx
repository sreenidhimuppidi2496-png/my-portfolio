import './Certifications.css'

const credentials = [
  {
    type: 'Certification',
    title: 'NPTEL Java Programming',
    detail: 'Java Programming',
    organization: 'NPTEL',
    orgLabel: 'Issued by',
  },
  {
    type: 'Achievement',
    title: 'CodeAlpha Internship',
    detail: 'Internship Completion',
    organization: 'CodeAlpha',
    orgLabel: 'Organization',
  },
  {
    type: 'Achievement',
    title: 'CodeAlpha Letter of Recommendation',
    detail: 'Letter of Recommendation',
    organization: 'CodeAlpha',
    orgLabel: 'Organization',
  },
]

function Certifications() {
  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-heading">Certifications &amp; Achievements</h2>
          <div className="section-divider" aria-hidden="true" />
        </div>

        <div className="certifications-grid">
          {credentials.map((item) => (
            <article key={item.title} className="certification-card">
              <div className="certification-card-body">
                <div className="certification-card-top">
                  <span className="certification-icon-badge" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
                      />
                    </svg>
                  </span>
                  <span className="certification-badge">{item.type}</span>
                </div>

                <h3 className="certification-title">{item.title}</h3>
                <p className="certification-detail">{item.detail}</p>
                <p className="certification-org">
                  <span className="certification-org-label">
                    {item.orgLabel}:
                  </span>{' '}
                  {item.organization}
                </p>
              </div>

              <div className="certification-placeholder">
                <span>Certificate image or link placeholder</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
