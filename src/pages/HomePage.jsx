import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import SectionTitle from '../components/atoms/SectionTitle';
import JobCard from '../components/molecules/JobCard';
import { fetchJobsPage } from '../services/jobsApi';

function HomePage() {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadFeaturedJobs() {
      setIsLoading(true);
      setError('');

      try {
        const { jobs } = await fetchJobsPage(1);

        if (!cancelled) {
          setFeaturedJobs(jobs.slice(0, 3));
        }
      } catch (loadError) {
        if (!cancelled) {
          setFeaturedJobs([]);
          setError(loadError.message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadFeaturedJobs();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="route-page">
      <section className="hero-section">
        <Motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="hero-kicker">Live roles from Arbeitnow</p>
          <h1>Find roles worth opening, not a wall of clutter.</h1>
          <p className="hero-text">
            Browse current openings and check the essentials before opening the
            full listing.
          </p>
          <div className="hero-actions">
            <Link className="button-link button-link-large" to="/jobs">
              Explore jobs
            </Link>
          </div>
        </Motion.div>

        <Motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Desk setup with laptop and coffee"
          />
        </Motion.div>
      </section>

      <section className="content-section content-section-features">
        <div className="content-section-inner content-section-inner-wide">
          <SectionTitle
            title="Search without the noise"
            intro="Quick filters and readable cards, no banners or clutter."
          />
          <div className="feature-grid feature-grid-duo">
            <Motion.article
              className="feature-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3>Fast filtering</h3>
              <p>Keyword, remote, or category in seconds.</p>
            </Motion.article>
            <Motion.article
              className="feature-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3>Clear next step</h3>
              <p>Preview here, then apply at the source.</p>
            </Motion.article>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="content-section-inner content-section-inner-wide">
          <SectionTitle
            title="Fresh roles to start with"
            intro="A few live openings from the current feed so you can start browsing right away."
          />

          {isLoading ? (
            <div className="status-panel" role="status">
              Loading featured roles...
            </div>
          ) : null}

          {error ? (
            <div className="status-panel status-panel-error" role="alert">
              {error}
            </div>
          ) : null}

          {!isLoading && !error && featuredJobs.length > 0 ? (
            <>
              <div className="job-grid">
                {featuredJobs.map((job, index) => (
                  <Motion.div
                    key={job.slug}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    viewport={{ once: true, amount: 0.18 }}
                  >
                    <JobCard job={job} />
                  </Motion.div>
                ))}
              </div>
              <div className="section-footer-action">
                <Link className="button-link" to="/jobs">
                  See all jobs
                </Link>
              </div>
            </>
          ) : null}

          {!isLoading && !error && featuredJobs.length === 0 ? (
            <div className="status-panel">
              No featured roles are available right now.
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
