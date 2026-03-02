import styles from './Legal.module.css'

export default function Terms() {
  return (
    <>
      <section className="page-hero">
        <span className="label">Legal</span>
        <h1>Terms of Service</h1>
        <p>Last updated: {new Date().getFullYear()}</p>
      </section>

      <section className={`section ${styles.legal}`}>
        <div className={`container ${styles.legalContent}`}>
          <div className={styles.body}>
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing scalehaussystems.com or engaging with ScaleHaus Systems ("Company," "we," "our," or "us"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.
            </p>

            <h2>Services</h2>
            <p>
              ScaleHaus Systems provides revenue infrastructure consulting, automated system implementation, and ongoing performance optimization for local and multi-location businesses. Specific terms, deliverables, and timelines are outlined in individual engagement agreements.
            </p>

            <h2>No Guarantee of Results</h2>
            <p>
              While we work to implement effective revenue systems, ScaleHaus Systems does not guarantee specific business outcomes, revenue increases, or performance results. Business performance depends on many factors outside our control including market conditions, competition, and operational decisions made by the client.
            </p>

            <h2>Client Responsibilities</h2>
            <p>Clients are responsible for:</p>
            <ul>
              <li>Providing accurate and complete business information</li>
              <li>Timely feedback and approvals during implementation</li>
              <li>Access to required tools and platforms</li>
              <li>Compliance with all applicable laws and regulations in their industry</li>
            </ul>

            <h2>Intellectual Property</h2>
            <p>
              All content on scalehaussystems.com — including text, design, graphics, and branding — is the property of ScaleHaus Systems and may not be reproduced without written permission.
            </p>
            <p>
              Custom systems and configurations built specifically for a client are owned by that client upon full payment and project completion, except for any proprietary frameworks or methodologies developed by ScaleHaus Systems.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, ScaleHaus Systems shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services or website, including loss of revenue, profits, or business opportunities.
            </p>
            <p>
              Our total liability for any claim arising from our services shall not exceed the total fees paid by the client in the three (3) months preceding the claim.
            </p>

            <h2>Third-Party Tools</h2>
            <p>
              Our services may involve integration with third-party platforms and tools. ScaleHaus Systems is not responsible for the performance, availability, or terms of service of any third-party platforms.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms of Service are governed by and construed in accordance with applicable United States law. Any disputes shall be resolved through good-faith negotiation or, if necessary, binding arbitration.
            </p>

            <h2>Modifications</h2>
            <p>
              ScaleHaus Systems reserves the right to modify these Terms of Service at any time. Changes will be posted on this page with an updated date. Continued use of our website or services after such changes constitutes acceptance of the updated terms.
            </p>

            <h2>Contact</h2>
            <p>For questions about these Terms, contact us at:</p>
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
