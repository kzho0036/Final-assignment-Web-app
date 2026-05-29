import { useEffect, useMemo, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import SectionTitle from '../components/atoms/SectionTitle';
import Tag from '../components/atoms/Tag';
import JobCard from '../components/molecules/JobCard';
import SearchBar from '../components/molecules/SearchBar';
import { fetchJobsPage } from '../services/jobsApi';
import { saveJobsToSession, stripHtmlTags } from '../utils/jobHelpers';

function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [selectedTag, setSelectedTag] = useState('All');
  const [hasMore, setHasMore] = useState(true);
  const [pageInfo, setPageInfo] = useState({ perPage: 100, from: 0, to: 0 });

  useEffect(() => {
    let cancelled = false;

    async function loadJobsPage() {
      setIsLoading(true);
      setError('');

      try {
        const { jobs: fetchedJobs, meta } = await fetchJobsPage(page);

        if (!cancelled) {
          setJobs(fetchedJobs);
          setHasMore(fetchedJobs.length >= (meta?.per_page ?? 100));
          setPageInfo({
            perPage: meta?.per_page ?? 100,
            from: meta?.from ?? 0,
            to: meta?.to ?? fetchedJobs.length,
          });
          saveJobsToSession(fetchedJobs);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadJobsPage();

    return () => {
      cancelled = true;
    };
  }, [page]);

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage === page) {
      return;
    }

    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const popularTags = useMemo(() => {
    const counts = new Map();

    jobs.forEach((job) => {
      job.tags?.forEach((tag) => {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      });
    });

    return ['All', ...[...counts.entries()]
      .sort((left, right) => right[1] - left[1])
      .slice(0, 8)
      .map(([tag]) => tag)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const searchTerm = searchValue.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch =
        searchTerm.length === 0 ||
        job.title.toLowerCase().includes(searchTerm) ||
        job.company_name.toLowerCase().includes(searchTerm) ||
        (job.location ?? '').toLowerCase().includes(searchTerm) ||
        stripHtmlTags(job.description).toLowerCase().includes(searchTerm);

      const matchesRemote = !remoteOnly || Boolean(job.remote);
      const matchesTag =
        selectedTag === 'All' || job.tags?.includes(selectedTag);

      return matchesSearch && matchesRemote && matchesTag;
    });
  }, [jobs, remoteOnly, searchValue, selectedTag]);

  return (
    <div className="route-page jobs-page">
      <section className="content-section">
        <div className="content-section-inner content-section-inner-wide">
          <SectionTitle
            title="Browse live jobs"
            intro="Use quick filters to narrow the list, then open any role for a cleaner preview before you leave the site."
          />

          <SearchBar
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            remoteOnly={remoteOnly}
            onRemoteToggle={setRemoteOnly}
          />

          <div className="tag-filter-wrap" aria-label="Popular job tags">
            {popularTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className="tag-filter-button"
                onClick={() => setSelectedTag(tag)}
                aria-pressed={selectedTag === tag}
              >
                <Tag active={selectedTag === tag}>{tag}</Tag>
              </button>
            ))}
          </div>

          <p className="results-summary">
            Page {page}
            {pageInfo.from > 0 && pageInfo.to > 0 ? ` · Jobs ${pageInfo.from}-${pageInfo.to}` : ''}
            {' · '}
            Showing {filteredJobs.length} job{filteredJobs.length === 1 ? '' : 's'}
            {selectedTag !== 'All' ? ` in ${selectedTag}` : ''}.
          </p>

          {isLoading ? (
            <div className="status-panel" role="status">
              Loading fresh roles...
            </div>
          ) : null}

          {error ? (
            <div className="status-panel status-panel-error" role="alert">
              {error}
            </div>
          ) : null}

          {!isLoading && !error ? (
            <div className="job-grid">
              {filteredJobs.map((job, index) => (
                <Motion.div
                  key={job.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
                >
                  <JobCard job={job} />
                </Motion.div>
              ))}
            </div>
          ) : null}

          {!isLoading && !error && filteredJobs.length === 0 ? (
            <div className="status-panel">
              No roles match your current search or filter.
            </div>
          ) : null}

          {!isLoading && !error ? (
            <nav className="pagination-nav" aria-label="Jobs pagination">
              <button
                className="pagination-button"
                type="button"
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
              >
                Previous
              </button>
              <span className="pagination-current" aria-current="page">
                Page {page}
              </span>
              <button
                className="pagination-button"
                type="button"
                onClick={() => handlePageChange(page + 1)}
                disabled={!hasMore}
              >
                Next
              </button>
            </nav>
          ) : null}

          {!isLoading && !error && !hasMore ? (
            <div className="section-footer-action">
              <p className="results-summary pagination-note">
                You have reached the end of the available pages.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default JobsPage;
