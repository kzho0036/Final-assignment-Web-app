export function stripHtmlTags(html = '') {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function shortenText(text = '', maxLength = 180) {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trim()}...`;
}

export function formatPostedDate(dateString) {
  const normalizedDate =
    typeof dateString === 'number' ? dateString * 1000 : dateString;
  const date = new Date(normalizedDate);

  if (Number.isNaN(date.getTime())) {
    return 'Date not available';
  }

  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function saveJobsToSession(jobs) {
  sessionStorage.setItem('arbeitnow-jobs', JSON.stringify(jobs));
}

export function readJobsFromSession() {
  const stored = sessionStorage.getItem('arbeitnow-jobs');

  if (!stored) {
    return [];
  }

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function findJobBySlug(slug) {
  return readJobsFromSession().find((job) => job.slug === slug);
}
