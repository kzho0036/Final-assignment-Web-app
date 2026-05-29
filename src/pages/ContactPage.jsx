import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import SectionTitle from '../components/atoms/SectionTitle';

function ContactPage() {
  return (
    <div className="route-page contact-page">
      <section className="content-section">
        <div className="content-section-inner">
          <SectionTitle
            title="Contact"
            intro="Use this page for project contact details. For applications, hiring questions, and official role information, the original listing is still the right place to go."
          />

          <Motion.div
            className="contact-layout"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <section className="contact-primary">
              <div className="contact-copy">
                <h3 className="contact-heading">About this project</h3>
                <p className="contact-copy-text">
                  JobScope is a student web app built around the Arbeitnow feed.
                  If you want to ask about the interface, code, or assignment
                  work, use the contact details here.
                </p>

                <div className="contact-actions">
                  <Link className="button-link button-link-compact" to="/jobs">
                    Browse jobs
                  </Link>
                  <Link className="text-link" to="/about">
                    Read about JobScope
                  </Link>
                </div>
              </div>

              <address className="contact-panel">
                <p className="contact-panel-label">Project contact</p>
                <p className="contact-panel-name">Alan</p>
                <a className="contact-panel-email" href="mailto:kzho0036@student.monash.edu">
                  kzho0036@student.monash.edu
                </a>
              </address>
            </section>

            <section className="contact-secondary">
              <div className="contact-rule">
                <h3 className="contact-heading">Use JobScope for</h3>
                <ul className="contact-checklist">
                  <li>Scanning roles before opening extra tabs</li>
                  <li>Checking a cleaner preview of the listing</li>
                  <li>Filtering remote openings and browsing faster</li>
                </ul>
              </div>

              <div className="contact-rule">
                <h3 className="contact-heading">Use the source listing for</h3>
                <ul className="contact-checklist">
                  <li>Applications and hiring contacts</li>
                  <li>Official requirements, salary notes, and location terms</li>
                  <li>Anything that may have changed after the feed was published</li>
                </ul>
              </div>
            </section>
          </Motion.div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
