import { Link } from 'react-router-dom'
import styles from './About.module.css'

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

export default function About() {
  return (
    <>
      <section className="page-hero">
        <span className="label">About</span>
        <h1>Built for Operators Who Want Predictable Growth.</h1>
        <p>We believe growth should be engineered, not guessed.</p>
      </section>

      {/* Mission */}
      <section className={`section ${styles.mission}`}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div>
              <span className="label">Our Mission</span>
              <h2>Revenue Should Be a System, Not a Surprise.</h2>
              <p>
                ScaleHaus Systems was founded to help modern business operators implement structured revenue systems that drive long-term consistency.
              </p>
              <p style={{ marginTop: 16 }}>
                We saw too many talented operators building great businesses but struggling with unpredictable revenue — not because they weren't working hard, but because the right systems weren't in place.
              </p>
              <p style={{ marginTop: 16 }}>
                Our approach is infrastructure-first. We build the foundation that makes growth predictable: automated follow-up, retention systems, and clear performance visibility.
              </p>
            </div>
            <div className={styles.missionValues}>
              {[
                { value: 'Clarity', desc: 'We make complex systems simple to understand and easy to act on.' },
                { value: 'Performance', desc: 'Every system we install is measured against real business outcomes.' },
                { value: 'Reliability', desc: 'Automation that works consistently — without constant oversight.' },
                { value: "Modern Execution", desc: "Built with current tools and practices for modern operations." },
              ].map((v) => (
                <div className={styles.valueCard} key={v.value}>
                  <span className={styles.valueBar} />
                  <div>
                    <h4 className={styles.valueTitle}>{v.value}</h4>
                    <p className={styles.valueDesc}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className={`section ${styles.founder}`}>
        <div className="container">
          <div className={styles.founderCard}>
            <div className={styles.founderLeft}>
              <div className={styles.founderAvatar}>SH</div>
            </div>
            <div className={styles.founderRight}>
              <span className="label">The Company</span>
              <h2>Why ScaleHaus</h2>
              <p>
                ScaleHaus Systems was built around a simple observation: most local and multi-location businesses have excellent products and dedicated teams — but are missing the revenue infrastructure that turns consistent effort into consistent results.
              </p>
              <p style={{ marginTop: 16 }}>
                We do not run campaigns that end. We install systems that run. The difference is that our clients' revenue does not depend on the next promotion — it depends on infrastructure that works around the clock.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <div className={styles.ctaInner}>
            <span className="label">Work With Us</span>
            <h2>Ready to Build Predictable Revenue?</h2>
            <p>Schedule a strategy session and let's assess your current systems and where growth is being left on the table.</p>
            <Link to="/contact" className="btn btn-gold">Book a Strategy Session <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
