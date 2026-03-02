import styles from './Legal.module.css'

export default function Privacy() {
  return (
    <>
      <section className="page-hero">
        <span className="label">Legal</span>
        <h1>Privacy Policy</h1>
        <p>Last updated: {new Date().getFullYear()}</p>
      </section>

      <section className={`section ${styles.legal}`}>
        <div className={`container ${styles.legalContent}`}>
          <div className={styles.body}>
            <h2>Overview</h2>
            <p>
              ScaleHaus Systems ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard information when you visit scalehaussystems.com or engage with our services.
            </p>

            <h2>Information We Collect</h2>
            <h3>Information You Provide</h3>
            <p>
              When you submit a contact form on our website, we collect the following data:
            </p>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number (if provided)</li>
              <li>Business name</li>
              <li>Industry type</li>
              <li>Number of business locations</li>
              <li>Any message content you submit</li>
            </ul>

            <h3>Automatically Collected Data</h3>
            <p>
              We may collect non-personally identifiable information automatically when you visit our website, including browser type, pages visited, time and date of visit, and referring URLs. This data is used to improve our website and understand general usage patterns.
            </p>

            <h3>Analytics</h3>
            <p>
              We may use third-party analytics tools (such as Google Analytics) to understand how visitors interact with our site. These tools may use cookies and collect data in an anonymized form. You may opt out of analytics tracking through your browser settings or available opt-out tools.
            </p>

            <h2>How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul>
              <li>Respond to your inquiries and schedule consultations</li>
              <li>Communicate about our services</li>
              <li>Improve our website and offerings</li>
              <li>Send relevant business communications (with your consent)</li>
            </ul>

            <h2>Data Sharing</h2>
            <p>
              We do not sell, rent, or trade your personal information to third parties. We may share your data with service providers that help us operate our business (e.g., email delivery, form processing) under strict confidentiality agreements.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy or as required by law.
            </p>

            <h2>Your Rights</h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal data at any time. To make such a request, contact us at:
            </p>
            <p><a href="mailto:contact@scalehaussystems.com">contact@scalehaussystems.com</a></p>

            <h2>Cookies</h2>
            <p>
              Our website may use cookies to enhance your browsing experience. You can control cookies through your browser settings. Disabling cookies may affect some website functionality.
            </p>

            <h2>Security</h2>
            <p>
              We implement reasonable security measures to protect your information. However, no internet transmission is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. Changes will be posted on this page with an updated date. We encourage you to review this policy regularly.
            </p>

            <h2>Contact</h2>
            <p>
              For questions about this Privacy Policy or to exercise your data rights, contact us at:
            </p>
            <p>
              <strong>ScaleHaus Systems</strong><br />
              <a href="mailto:contact@scalehaussystems.com">contact@scalehaussystems.com</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
