import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoScale}>ScaleHaus</span>
              <span className={styles.logoSystems}>Systems</span>
            </Link>
            <p className={styles.tagline}>Revenue Infrastructure for Growing Businesses.</p>
            <a href="mailto:contact@scalehaussystems.com" className={styles.email}>
              contact@scalehaussystems.com
            </a>
          </div>

          {/* Links */}
          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <span className={styles.linkGroupTitle}>Company</span>
              <Link to="/about">About</Link>
              <Link to="/results">Results</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className={styles.linkGroup}>
              <span className={styles.linkGroupTitle}>Services</span>
              <Link to="/services">What We Build</Link>
              <Link to="/industries">Industries</Link>
              <Link to="/contact">Strategy Call</Link>
            </div>
            <div className={styles.linkGroup}>
              <span className={styles.linkGroupTitle}>Legal</span>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>

        <hr className="divider" />

        <div className={styles.bottom}>
          <p>© {year} ScaleHaus Systems. All rights reserved.</p>
          <p className={styles.bottomRight}>Automation · Retention · Growth Systems · Reporting</p>
        </div>
      </div>
    </footer>
  )
}
