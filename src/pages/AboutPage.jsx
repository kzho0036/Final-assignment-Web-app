import { motion as Motion } from 'framer-motion';
import SectionTitle from '../components/atoms/SectionTitle';

function AboutPage() {
  return (
    <div className="route-page">
      <section className="content-section">
        <div className="content-section-inner">
          <SectionTitle
            title="About JobScope"
            intro="JobScope gives the Arbeitnow feed a cleaner reading layer, so you can scan roles first and open the source listing only when one feels worth a closer look."
          />

          <Motion.div
            className="about-overview"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="about-lead">
              The focus is quick judgement: cleaner text, less clutter, and an
              easier way to narrow a long list of roles.
            </p>

            <dl className="about-facts">
              <div className="about-fact-row">
                <dt>Data source</dt>
                <dd>Live job listings from the Arbeitnow API.</dd>
              </div>
              <div className="about-fact-row">
                <dt>Best use</dt>
                <dd>Shortlisting roles before opening the full external post.</dd>
              </div>
              <div className="about-fact-row">
                <dt>Built around</dt>
                <dd>Search, remote filtering, readable cards, and a cleaner detail view.</dd>
              </div>
            </dl>
          </Motion.div>
        </div>
      </section>

      <section className="content-section content-section-alt">
        <div className="content-section-inner">
          <Motion.div
            className="about-columns"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <section className="about-column">
              <h3 className="about-subheading">How most people use it</h3>
              <ol className="about-step-list">
                <li>
                  <span className="about-step-title">Start with the jobs page.</span>
                  Search by role, company, or city, then cut the list down with the
                  remote filter or popular tags.
                </li>
                <li>
                  <span className="about-step-title">Open a cleaner preview.</span>
                  Check the essentials first instead of jumping straight into a long
                  external listing.
                </li>
                <li>
                  <span className="about-step-title">Leave only when needed.</span>
                  If the role still looks right, open the original post and continue
                  with the company from there.
                </li>
              </ol>
            </section>

            <section className="about-column">
              <h3 className="about-subheading">What stays simple on purpose</h3>
              <ul className="about-plain-list">
                <li>No account setup, saved lists, or extra forms.</li>
                <li>No rewritten application process, the source listing stays final.</li>
                <li>No overloaded homepage, the focus stays on current openings.</li>
                <li>No cluttered cards, each listing keeps the key details visible.</li>
              </ul>
            </section>
          </Motion.div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
