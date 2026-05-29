const API_URL = 'https://www.arbeitnow.com/api/job-board-api';

export async function fetchJobsPage(page = 1) {
  const response = await fetch(`${API_URL}?page=${page}`);

  if (!response.ok) {
    throw new Error('Unable to load jobs right now. Please try again later.');
  }

  const payload = await response.json();

  return {
    jobs: Array.isArray(payload.data) ? payload.data : [],
    meta: payload.meta ?? {},
  };
}
