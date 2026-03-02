import { Link } from 'react-router-dom'
import styles from './Services.module.css'

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <span className="label">Services</span>
        <h1>What We Build</h1>
        <p>End-to-end revenue infrastructure designed to capture, convert, and retain customers — automatically.</p>
      </section>

      {/* Core Service */}
      <section className={`section ${styles.core}`}>
        <div className="container">
          <div className={styles.coreGrid}>
            <div className={styles.coreLeft}>
              <span className="label">Core Offering</span>
              <h2>ScaleHaus Revenue Engine</h2>
              <p>
                The Revenue Engine is our flagship engagement — a complete infrastructure install that addresses lead capture, follow-up, retention, and performance reporting in a single structured deployment.
              </p>
              <p style={{ marginTop: 16 }}>
                Most installs are completed within 7–14 business days and are designed to operate consistently with minimal ongoing management from your team.
              </p>
              <Link to="/contact" className={`btn btn-gold ${styles.coreBtn}`} style={{ marginTop: 32 }}>
                Book a Strategy Call <ArrowRight />
              </Link>
            </div>
            <div className={styles.coreRight}>
              <div className={styles.coreCard}>
                <p className={styles.coreCardLabel}>Everything included</p>
                {[
                  ['Custom Lead Capture System', 'High-converting landing pages and opt-in flows built for your specific offer.'],
                  ['Automated SMS + Email Sequences', 'Multi-step follow-up sequences that run automatically from initial contact.'],
                  ['Retargeting Framework Setup', 'Structured retargeting logic to re-engage warm audiences.'],
                  ['Review & Reputation Automation', 'Post-visit review request flows that build your online presence consistently.'],
                  ['Monthly Performance Reporting', 'Clear dashboards that surface the metrics that matter.'],
                  ['Optimization Roadmap', 'A quarterly improvement plan based on performance data.'],
                ].map(([title, desc]) => (
                  <div className={styles.coreItem} key={title}>
                    <span className={styles.coreCheck}><CheckIcon /></span>
                    <div>
                      <p className={styles.coreItemTitle}>{title}</p>
                      <p className={styles.coreItemDesc}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optimization */}
      <section className={`section ${styles.optimization}`}>
        <div className="container">
          <div className={styles.optGrid}>
            <div>
              <span className="label">Ongoing Service</span>
              <h2>Optimization & Growth</h2>
              <p>
                After the initial install, we provide ongoing performance improvement, automation refinement, and reporting to ensure your systems keep improving as your business grows.
              </p>
              <ul className={styles.optList}>
                {[
                  'Monthly reporting review sessions',
                  'A/B testing and sequence refinement',
                  'New automation workflows as needed',
                  'Seasonal campaign setup',
                  'Data-driven optimization priorities',
                ].map((item) => (
                  <li key={item}>
                    <span style={{ color: 'var(--gold)' }}><CheckIcon /></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.optVisual}>
              <div className={styles.metricCard}>
                <p className={styles.metricLabel}>Monthly Performance Review</p>
                <div className={styles.metricRows}>
                  {[
                    ['Lead Capture Rate', '↑'],
                    ['Email Open Rate', '↑'],
                    ['Repeat Visit Rate', '↑'],
                    ['Revenue Consistency', '↑'],
                  ].map(([label, trend]) => (
                    <div className={styles.metricRow} key={label}>
                      <span>{label}</span>
                      <span className={styles.metricTrend}>{trend}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className={`section ${styles.addons}`}>
        <div className="container">
          <div className={styles.addonsHeader}>
            <span className="label">Expand Your System</span>
            <h2>Optional Add-Ons</h2>
            <p>Layer additional capabilities onto your Revenue Engine based on business needs.</p>
          </div>
          <div className="grid-3">
            {[
              {
                title: 'Paid Media Management',
                body: 'Structured ad campaigns that feed into your automated follow-up infrastructure. Google, Meta, and beyond.',
                tag: 'Optional',
              },
              {
                title: 'Advanced Automation Workflows',
                body: 'Complex multi-branch sequences, conditional logic, and deeper CRM integration for higher-volume operations.',
                tag: 'Optional',
              },
              {
                title: 'Conversion-Focused Landing Pages',
                body: 'Additional campaign-specific landing pages with testing frameworks to continuously improve performance.',
                tag: 'Optional',
              },
            ].map((addon) => (
              <div className={`card-dark ${styles.addonCard}`} key={addon.title}>
                <span className={styles.addonTag}>{addon.tag}</span>
                <h3>{addon.title}</h3>
                <p>{addon.body}</p>
              </div>
            ))}
          </div>
          <div className={styles.addonsCta}>
            <Link to="/contact" className="btn btn-gold">Book a Strategy Call <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
