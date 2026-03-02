import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Contact.module.css'

// ── Replace YOUR_FORM_ID with your actual Formspree form ID ──
// Sign up at formspree.io, create a form, and paste the ID here.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

export default function Contact() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    industry: '',
    locations: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | submitting | error

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        navigate('/thank-you')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="page-hero">
        <span className="label">Contact</span>
        <h1>Let's Build Your Revenue Infrastructure.</h1>
        <p>Tell us about your business and we'll be in touch within one business day.</p>
      </section>

      <section className={`section ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.contactGrid}>
            {/* Form */}
            <div className={styles.formWrap}>
              <form onSubmit={handleSubmit} noValidate className={styles.form}>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className="form-group">
                    <label htmlFor="phone">Phone (optional)</label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="business">Business Name</label>
                    <input
                      id="business"
                      type="text"
                      name="business"
                      placeholder="Your business name"
                      value={formData.business}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className="form-group">
                    <label htmlFor="industry">Industry</label>
                    <select
                      id="industry"
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                    >
                      <option value="">Select your industry</option>
                      <option>Restaurant / Restaurant Group</option>
                      <option>Lounge / Venue</option>
                      <option>Local Services</option>
                      <option>Multi-Location Operator</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="locations">Number of Locations</label>
                    <select
                      id="locations"
                      name="locations"
                      value={formData.locations}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option>1</option>
                      <option>2–3</option>
                      <option>4–10</option>
                      <option>10+</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your current situation and what you're looking to improve..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                  />
                </div>

                {status === 'error' && (
                  <p className={styles.errorMsg}>
                    Something went wrong. Please try again or email us directly at contact@scalehaussystems.com
                  </p>
                )}

                <button
                  type="submit"
                  className={`btn btn-gold ${styles.submitBtn}`}
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
                  {status !== 'submitting' && <ArrowRight />}
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <span className="label">Prefer to Talk?</span>
                <h3>Book a Strategy Call</h3>
                <p>Skip the form and schedule a 30-minute strategy call directly on our calendar.</p>
                {/* Calendly link — replace with your actual Calendly URL */}
                <a
                  href="https://calendly.com/scalehaussystems"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                  style={{ marginTop: 8, width: '100%', justifyContent: 'center' }}
                >
                  Book on Calendly <ArrowRight />
                </a>
              </div>

              <div className={styles.sideInfo}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Email</span>
                  <a href="mailto:contact@scalehaussystems.com" className={styles.infoVal}>
                    contact@scalehaussystems.com
                  </a>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Response Time</span>
                  <span className={styles.infoVal}>Within 1 business day</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>First Step</span>
                  <span className={styles.infoVal}>Free 30-min strategy session</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
