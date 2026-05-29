import { Link, useLocation, useParams } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import Tag from '../components/atoms/Tag';
import { findJobBySlug, formatPostedDate } from '../utils/jobHelpers';

function JobDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const job = location.state?.job ?? findJobBySlug(slug);

  if (!job) {
    return (
      <div className="route-page">
        <section className="content-section">
          <div className="content-section-inner">
            <div className="status-panel status-panel-error">
              This job could not be found in the current session. Please return to
              the jobs page and open it again.
            </div>
            <Link className="button-link" to="/jobs">
              Back to jobs
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="route-page detail-page">
      <section className="content-section">
        <div className="content-section-inner">
          <Link className="text-link text-link-strong" to="/jobs">
            ← Back to jobs
          </Link>
          <Motion.article
            className="detail-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <header className="detail-header">
              <div>
                <p className="job-company">{job.company_name}</p>
                <h1 className="detail-title">{job.title}</h1>
              </div>
              <div className="detail-actions">
                <a
                  className="button-link"
                  href={job.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Apply on source site
                </a>
              </div>
            </header>

            <dl className="detail-meta-grid">
              <div className="detail-meta-item">
                <dt>Location</dt>
                <dd>{job.location || 'Not listed'}</dd>
              </div>
              <div className="detail-meta-item">
                <dt>Posted</dt>
                <dd>{formatPostedDate(job.created_at)}</dd>
              </div>
              <div className="detail-meta-item">
                <dt>Remote</dt>
                <dd>{job.remote ? 'Yes' : 'No'}</dd>
              </div>
              <div className="detail-meta-item">
                <dt>Job types</dt>
                <dd>{job.job_types?.join(', ') || 'Not listed'}</dd>
              </div>
            </dl>

            <div className="detail-tag-row">
              {(job.tags ?? []).map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            <section className="detail-description" aria-labelledby="job-description-heading">
              <h2 id="job-description-heading">Job description</h2>
              <div dangerouslySetInnerHTML={{ __html: job.description }} />
            </section>
          </Motion.article>
        </div>
      </section>
    </div>
  );
}

export default JobDetailPage;
