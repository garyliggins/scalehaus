import { Link } from 'react-router-dom'
import styles from './Home.module.css'

/* ── Icon primitives ── */
const Icon = ({ d }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const CheckIcon = () => <Icon d="M20 6L9 17l-5-5" />
const ArrowRight = () => <Icon d="M5 12h14M12 5l7 7-7 7" />

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden />
        <div className={`container ${styles.heroContent}`}>
          <span className="label animate-fade-up">Revenue Infrastructure</span>
          <h1 className={`${styles.heroHeadline} animate-fade-up-delay-1`}>
            Revenue Infrastructure<br />
            for Growing Businesses.
          </h1>
          <p className={`${styles.heroSub} animate-fade-up-delay-2`}>
            We install automated revenue and retention systems that help modern operators increase revenue predictably.
          </p>
          <div className={`${styles.heroCtas} animate-fade-up-delay-3`}>
            <Link to="/contact" className="btn btn-gold">
              Book a Strategy Call <ArrowRight />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get a Free Growth Audit
            </Link>
          </div>
          <p className={`${styles.heroTrust} animate-fade-up-delay-4`}>
            Automation&nbsp; &bull; &nbsp;Retention&nbsp; &bull; &nbsp;Growth Systems&nbsp; &bull; &nbsp;Reporting
          </p>
        </div>
        <div className={styles.heroLine} aria-hidden />
      </section>

      {/* ── PROBLEM ── */}
      <section className={`section ${styles.problem}`}>
        <div className="container">
          <div className={styles.problemGrid}>
            <div className={styles.problemLeft}>
              <span className="label">The Problem</span>
              <h2>Growth Shouldn't Feel Random.</h2>
            </div>
            <div className={styles.problemRight}>
              <p>
                Most local businesses rely on inconsistent marketing and manual follow-ups. Revenue fluctuates. Leads fall through the cracks. Repeat customers are not nurtured.
              </p>
              <p style={{ marginTop: 16 }}>
                When systems are missing, growth becomes unpredictable.
              </p>
              <ul className={styles.problemList}>
                {[
                  'Inconsistent marketing = inconsistent revenue',
                  'No structured follow-up process',
                  'No retention automation',
                  'No clear visibility into performance',
                ].map((item) => (
                  <li key={item}>
                    <span className={styles.xIcon}>✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section className={`section ${styles.solution}`}>
        <div className="container">
          <div className={styles.solutionHeader}>
            <span className="label">The Solution</span>
            <h2>We Install the Systems That Scale Revenue.</h2>
            <p className={styles.solutionIntro}>
              ScaleHaus Systems builds automated infrastructure that captures demand, converts customers, and drives repeat business — without adding operational chaos.
            </p>
          </div>
          <div className="grid-4">
            {[
              {
                num: '01',
                title: 'Capture Demand',
                body: 'High-converting landing pages, lead capture systems, and structured funnels.',
              },
              {
                num: '02',
                title: 'Convert Consistently',
                body: 'Automated SMS and email follow-up sequences that ensure no opportunity is lost.',
              },
              {
                num: '03',
                title: 'Retain Customers',
                body: 'VIP campaigns, reactivation flows, and lifecycle messaging that increase repeat revenue.',
              },
              {
                num: '04',
                title: 'Measure Performance',
                body: 'Clear reporting dashboards that show what works and where to optimize.',
              },
            ].map((card) => (
              <div className={`card-dark ${styles.solutionCard}`} key={card.num}>
                <span className={styles.cardNum}>{card.num}</span>
                <h4>{card.title}</h4>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className={styles.solutionCta}>
            <Link to="/contact" className="btn btn-gold">Book a Strategy Call <ArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ── REVENUE ENGINE ── */}
      <section className={`section ${styles.engine}`}>
        <div className="container">
          <div className={styles.engineGrid}>
            <div className={styles.engineLeft}>
              <span className="label">Core System</span>
              <h2>The ScaleHaus Revenue Engine</h2>
              <p>
                The ScaleHaus Revenue Engine is a structured install designed to increase revenue consistency and retention.
              </p>
              <Link to="/contact" className={`btn btn-gold ${styles.engineBtn}`}>
                Start with a Strategy Call <ArrowRight />
              </Link>
            </div>
            <div className={styles.engineRight}>
              <div className={styles.engineCard}>
                <p className={styles.engineCardLabel}>Included in every engagement</p>
                {[
                  'Custom lead capture system',
                  'Automated SMS + email sequences',
                  'Retargeting framework setup',
                  'Review and reputation automation',
                  'Monthly performance reporting',
                  'Optimization roadmap',
                ].map((item) => (
                  <div className={styles.engineItem} key={item}>
                    <span className={styles.engineCheck}><CheckIcon /></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className={`section ${styles.howItWorks}`}>
        <div className="container">
          <div className={styles.hiwHeader}>
            <span className="label">Process</span>
            <h2>Simple. Structured. Scalable.</h2>
          </div>
          <div className={styles.steps}>
            {[
              {
                step: 'Step 1',
                title: 'Audit',
                body: 'We evaluate your current marketing, systems, and revenue flow.',
              },
              {
                step: 'Step 2',
                title: 'Install',
                body: 'We build and deploy your automated revenue infrastructure.',
              },
              {
                step: 'Step 3',
                title: 'Optimize',
                body: 'We monitor, refine, and improve performance monthly.',
              },
            ].map((s, i) => (
              <div className={styles.stepCard} key={s.step}>
                <div className={styles.stepNumber}>{`0${i + 1}`}</div>
                <div>
                  <p className={styles.stepLabel}>{s.step}</p>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className={`section ${styles.industries}`}>
        <div className="container">
          <div className={styles.indHeader}>
            <div>
              <span className="label">Who We Serve</span>
              <h2>Built for Modern Operators.</h2>
            </div>
            <Link to="/industries" className="btn btn-outline">Explore Industries</Link>
          </div>
          <div className="grid-2">
            {[
              {
                title: 'Restaurants & Restaurant Groups',
                body: 'Increase repeat visits and streamline promotional campaigns.',
              },
              {
                title: 'Lounges & Venues',
                body: 'Automate event promotion and VIP growth.',
              },
              {
                title: 'Local Services',
                body: 'Drive retention and repeat appointments.',
              },
              {
                title: 'Multi-Location Operators',
                body: 'Standardize growth systems across locations.',
              },
            ].map((ind) => (
              <div className={`card-dark ${styles.indCard}`} key={ind.title}>
                <span className={styles.indIcon}>▸</span>
                <div>
                  <h4>{ind.title}</h4>
                  <p>{ind.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS ── */}
      <section className={`section ${styles.results}`}>
        <div className="container">
          <div className={styles.resultsInner}>
            <div>
              <span className="label">Outcomes</span>
              <h2>Results We Target.</h2>
            </div>
            <div className={styles.resultsList}>
              {[
                'Increased repeat customer rate',
                'More consistent weekly revenue',
                'Higher response and conversion rates',
                'Clear operational visibility',
              ].map((r) => (
                <div className={styles.resultItem} key={r}>
                  <span className="gold">—</span> {r}
                </div>
              ))}
              <p className={styles.casesNote}>Case studies coming soon.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`section ${styles.faq}`}>
        <div className="container">
          <div className={styles.faqHeader}>
            <span className="label">FAQ</span>
            <h2>Common Questions.</h2>
          </div>
          <div className={styles.faqGrid}>
            {[
              {
                q: 'How quickly can we launch?',
                a: 'Most installs are completed within 7–14 days depending on complexity.',
              },
              {
                q: 'Do you run ads?',
                a: 'We build the infrastructure first. Ad management can be layered in as needed.',
              },
              {
                q: 'Do I need new software?',
                a: 'In most cases, we integrate with your existing tools or recommend streamlined upgrades.',
              },
              {
                q: 'Is this only for restaurants?',
                a: 'No. We work with structured local and multi-location operators across industries.',
              },
              {
                q: 'Is there a contract?',
                a: 'Engagement structure is discussed during the strategy session.',
              },
              {
                q: 'What makes ScaleHaus different?',
                a: 'We focus on infrastructure, not campaigns. We install systems that run consistently, not one-off promotions.',
              },
            ].map((faq) => (
              <div className={styles.faqItem} key={faq.q}>
                <h4 className={styles.faqQ}>{faq.q}</h4>
                <p className={styles.faqA}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <div className={styles.ctaInner}>
            <span className="label">Get Started</span>
            <h2>Ready to Install Your Revenue Infrastructure?</h2>
            <p>Book a strategy session and we'll evaluate your current systems and show you exactly where growth is being left on the table.</p>
            <div className={styles.ctaBtns}>
              <Link to="/contact" className="btn btn-gold">Book a Strategy Call <ArrowRight /></Link>
              <Link to="/services" className="btn btn-outline">View Services</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
