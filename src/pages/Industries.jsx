import { Link } from 'react-router-dom'
import styles from './Industries.module.css'

const industries = [
  {
    title: 'Restaurants & Groups',
    desc: 'Independent restaurants and multi-location groups need consistent repeat business. We install systems that bring guests back and automate promotional campaigns so your team can focus on hospitality.',
    items: [
      'Repeat visit automation',
      'Promotion sequencing',
      'Multi-location reporting',
      'Birthday and anniversary campaigns',
      'Guest reactivation flows',
    ],
  },
  {
    title: 'Lounges & Venues',
    desc: 'Event-driven businesses require precise timing and audience targeting. We build the infrastructure to grow your VIP list, automate event promotion, and keep your venue top-of-mind between events.',
    items: [
      'Event promotion automation',
      'VIP list growth systems',
      'Retargeting frameworks',
      'Post-event follow-up sequences',
      'Loyalty and tier messaging',
    ],
  },
  {
    title: 'Local Services',
    desc: 'Service businesses live and die by repeat appointments. We install follow-up systems that keep your calendar full, capture reviews, and reactivate past clients automatically.',
    items: [
      'Appointment follow-up automation',
      'Review capture flows',
      'Customer reactivation campaigns',
      'Referral request sequences',
      'Service upsell messaging',
    ],
  },
  {
    title: 'Multi-Location Operators',
    desc: 'Scaling across locations requires operational standardization. We deploy consistent revenue systems across your footprint with centralized reporting so you can see — and optimize — everything in one place.',
    items: [
      'Centralized reporting dashboards',
      'Standardized campaigns across locations',
      'Scalable automation workflows',
      'Location-level performance visibility',
      'Unified brand messaging',
    ],
  },
]

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

export default function Industries() {
  return (
    <>
      <section className="page-hero">
        <span className="label">Industries</span>
        <h1>Industries We Serve</h1>
        <p>Built for modern operators running local and multi-location businesses who want predictable, automated revenue growth.</p>
      </section>

      <section className={`section ${styles.main}`}>
        <div className="container">
          <div className={styles.grid}>
            {industries.map((ind, i) => (
              <div className={styles.card} key={ind.title}>
                <div className={styles.cardTop}>
                  <span className={styles.cardNum}>{String(i + 1).padStart(2, '0')}</span>
                  <h2 className={styles.cardTitle}>{ind.title}</h2>
                  <p className={styles.cardDesc}>{ind.desc}</p>
                </div>
                <div className={styles.cardItems}>
                  {ind.items.map((item) => (
                    <div className={styles.cardItem} key={item}>
                      <span className={styles.itemCheck}><CheckIcon /></span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cta}>
            <h2>Don't see your industry?</h2>
            <p>We work with any structured local or multi-location business. Schedule a call and we'll assess your specific situation.</p>
            <Link to="/contact" className="btn btn-gold">Schedule a Strategy Call <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
