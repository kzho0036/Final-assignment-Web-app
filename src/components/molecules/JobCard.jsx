import { Link } from 'react-router-dom';
import Tag from '../atoms/Tag';
import { formatPostedDate, shortenText, stripHtmlTags } from '../../utils/jobHelpers';

function JobCard({ job }) {
  const summary = shortenText(stripHtmlTags(job.description), 180);
  const visibleTags = (job.tags ?? [])
    .filter((tag) => !(job.remote && tag.toLowerCase() === 'remote'))
    .slice(0, 4);

  return (
    <article className="job-card">
      <div className="job-card-top">
        <p className="job-company">{job.company_name}</p>
        {job.remote ? <Tag>Remote</Tag> : null}
      </div>
      <h3 className="job-title">{job.title}</h3>
      <p className="job-meta">
        <span>{job.location || 'Location not listed'}</span>
        <span>{formatPostedDate(job.created_at)}</span>
      </p>
      <div className="job-card-body">
        <p className="job-summary">{summary}</p>
        <div className="job-tag-row" aria-label="Job tags">
          {visibleTags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
      <div className="job-card-actions">
        <Link className="button-link button-link-compact" to={`/jobs/${job.slug}`} state={{ job }}>
          View details
        </Link>
        <a
          className="button-secondary button-secondary-compact"
          href={job.url}
          target="_blank"
          rel="noreferrer"
        >
          Original post
        </a>
      </div>
    </article>
  );
}

export default JobCard;
