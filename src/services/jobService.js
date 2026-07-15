import { jobs } from '../data/jobs';

export function getAllJobs() {
  return jobs;
}

export function getFeaturedJobs() {
  return jobs.filter((job) => job.featured).slice(0, 6);
}

export function getLatestJobs() {
  return [...jobs].sort((a, b) => a.postedDate.localeCompare(b.postedDate)).slice(0, 6);
}

export function getJobById(id) {
  return jobs.find((job) => job.id === Number(id)) ?? null;
}
