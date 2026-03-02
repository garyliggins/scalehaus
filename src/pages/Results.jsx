import { Link } from 'react-router-dom'
import styles from './Results.module.css'

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const outcomes = [
  { metric: 'Repeat Customer Rate', description: 'Automated retention flows keep past customers engaged and returning.' },
  { metric: 'Weekly Revenue Consistency', description: 'Structured systems reduce revenue volatility and unpredictable peaks and valleys.' },
  { metric: 'Lead Response Rate', description: "Instant automated follow-up captures more of the demand you're already generating." },
  { metric: 'Operational Visibility', description: 'Clear dashboards make performance transparent so decisions are data-driven.' },
]

export default function Results() {
  return (
    <>
      <section className="page-hero">
        <span className="label">Results</span>
        <h1>Case Studies & Outcomes</h1>
        <p>Measurable revenue impact through automated systems, not guesswork.</p>
      </section>

      {/* Outcomes */}
      <section className={`section ${styles.outcomes}`}>
        <div className="container">
          <div className={styles.outcomesHeader}>
            <span className="label">What We Target</span>
            <h2>Outcomes We Install For</h2>
            <p>Every engagement is built around measurable business outcomes — not activity metrics.</p>
          </div>
          <div className={styles.outcomesGrid}>
            {outcomes.map((o) => (
              <div className={styles.outcomeCard} key={o.metric}>
                <div className={styles.outcomeBar} />
                <h3>{o.metric}</h3>
                <p>{o.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Placeholder */}
      <section className={`section ${styles.caseStudies}`}>
        <div className="container">
          <div className={styles.csHeader}>
            <span className="label">Case Studies</span>
            <h2>Client Results</h2>
          </div>

          {/* Template cards */}
          {[1, 2].map((n) => (
            <div className={styles.csCard} key={n}>
              <div className={styles.csPlaceholder}>
                <div className={styles.csBadge}>Coming Soon</div>
                <div className={styles.csTemplate}>
                  <div className={styles.csRow}>
                    <span className={styles.csLabel}>Client Industry</span>
                    <span className={styles.csValue}>———</span>
                  </div>
                  <div className={styles.csRow}>
                    <span className={styles.csLabel}>The Challenge</span>
                    <span className={styles.csValue}>———</span>
                  </div>
                  <div className={styles.csRow}>
                    <span className={styles.csLabel}>What We Installed</span>
                    <span className={styles.csValue}>———</span>
                  </div>
                  <div className={styles.csRow}>
                    <span className={styles.csLabel}>Timeline</span>
                    <span className={styles.csValue}>———</span>
                  </div>
                  <div className={styles.csRow}>
                    <span className={styles.csLabel}>Results</span>
                    <span className={styles.csValue}>———</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className={styles.csCta}>
            <p>We're onboarding early clients now. Book a call to discuss your situation.</p>
            <Link to="/contact" className="btn btn-gold">Book a Strategy Call <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
