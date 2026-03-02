import { Link } from 'react-router-dom'
import styles from './ThankYou.module.css'

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

export default function ThankYou() {
  return (
    <section className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.checkmark}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <span className="label">Message Received</span>
        <h1>Thank You.</h1>
        <p>
          We've received your message. Our team will reach out within one business day to discuss your revenue infrastructure.
        </p>
        <div className={styles.actions}>
          <a
            href="https://calendly.com/scalehaussystems"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            Book Your Strategy Call Now <ArrowRight />
          </a>
          <Link to="/" className="btn btn-outline">Return Home</Link>
        </div>
      </div>
    </section>
  )
}
