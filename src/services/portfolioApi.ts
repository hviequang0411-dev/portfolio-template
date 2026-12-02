import type { Project, Skill, Experience, EducationItem, Certification, TimelineItem } from '../types';
import {
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
  FALLBACK_EXPERIENCES,
  FALLBACK_EDUCATIONS,
  FALLBACK_CERTIFICATIONS,
  FALLBACK_TIMELINE,
} from '../data/portfolioFallbackData';

export type DataSource = 'mysql' | 'fallback';

const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api').trim();
export const API_ENDPOINT = RAW_API_BASE.replace(/\/+$/, '');
export const IS_REMOTE_API =
  !API_ENDPOINT.includes('localhost') && !API_ENDPOINT.includes('127.0.0.1');

// Free cloud VMs (e.g. Render Free) may need up to ~30s on cold start; keep local dev fast.
const DEFAULT_TIMEOUT_MS = IS_REMOTE_API ? 35000 : 2500;
const HEALTH_TIMEOUT_MS = IS_REMOTE_API ? 35000 : 2000;

async function fetchWithTimeout<T>(
  url: string,
  options: RequestInit = {},
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function checkDatabaseHealth(): Promise<{ connected: boolean; database: string; latencyMs?: number }> {
  const started = performance.now();
  try {
    const res = await fetchWithTimeout<{ status: string; database: string }>(
      `${API_ENDPOINT}/health`,
      {},
      HEALTH_TIMEOUT_MS
    );
    const latencyMs = Math.round(performance.now() - started);
    return {
      connected: res.status === 'UP',
      database: res.database || 'MySQL 8.0',
      latencyMs,
    };
  } catch {
    return {
      connected: false,
      database: IS_REMOTE_API ? 'MySQL 8.0 Cloud (Waking / Offline)' : 'MySQL 8.0 (Offline Fallback)',
    };
  }
}

export async function getProjects(): Promise<{ data: Project[]; source: DataSource }> {
  try {
    const data = await fetchWithTimeout<Project[]>(`${API_ENDPOINT}/projects`);
    if (Array.isArray(data) && data.length > 0) {
      return { data, source: 'mysql' };
    }
    return { data: FALLBACK_PROJECTS, source: 'fallback' };
  } catch {
    return { data: FALLBACK_PROJECTS, source: 'fallback' };
  }
}

export async function getSkills(): Promise<{ data: Skill[]; source: DataSource }> {
  try {
    const data = await fetchWithTimeout<Skill[]>(`${API_ENDPOINT}/skills`);
    if (Array.isArray(data) && data.length > 0) {
      return { data, source: 'mysql' };
    }
    return { data: FALLBACK_SKILLS, source: 'fallback' };
  } catch {
    return { data: FALLBACK_SKILLS, source: 'fallback' };
  }
}

export async function getExperiences(): Promise<{
  experiences: Experience[];
  educations: EducationItem[];
  source: DataSource;
}> {
  try {
    const [experiences, educations] = await Promise.all([
      fetchWithTimeout<Experience[]>(`${API_ENDPOINT}/experiences`),
      fetchWithTimeout<EducationItem[]>(`${API_ENDPOINT}/educations`),
    ]);
    if (Array.isArray(experiences) && experiences.length > 0) {
      return {
        experiences,
        educations: Array.isArray(educations) && educations.length > 0 ? educations : FALLBACK_EDUCATIONS,
        source: 'mysql',
      };
    }
    return { experiences: FALLBACK_EXPERIENCES, educations: FALLBACK_EDUCATIONS, source: 'fallback' };
  } catch {
    return { experiences: FALLBACK_EXPERIENCES, educations: FALLBACK_EDUCATIONS, source: 'fallback' };
  }
}

export async function getCertifications(): Promise<{ data: Certification[]; source: DataSource }> {
  try {
    const data = await fetchWithTimeout<Certification[]>(`${API_ENDPOINT}/certifications`);
    if (Array.isArray(data) && data.length > 0) {
      return { data, source: 'mysql' };
    }
    return { data: FALLBACK_CERTIFICATIONS, source: 'fallback' };
  } catch {
    return { data: FALLBACK_CERTIFICATIONS, source: 'fallback' };
  }
}

export async function getTimeline(): Promise<{ data: TimelineItem[]; source: DataSource }> {
  try {
    const data = await fetchWithTimeout<TimelineItem[]>(`${API_ENDPOINT}/timeline`);
    if (Array.isArray(data) && data.length > 0) {
      return { data, source: 'mysql' };
    }
    return { data: FALLBACK_TIMELINE, source: 'fallback' };
  } catch {
    return { data: FALLBACK_TIMELINE, source: 'fallback' };
  }
}

export interface ResumeData {
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  educations: EducationItem[];
  certifications: Certification[];
}

export async function getResumeData(): Promise<{ data: ResumeData; source: DataSource }> {
  const fallback: ResumeData = {
    projects: FALLBACK_PROJECTS,
    skills: FALLBACK_SKILLS,
    experiences: FALLBACK_EXPERIENCES,
    educations: FALLBACK_EDUCATIONS,
    certifications: FALLBACK_CERTIFICATIONS,
  };
  try {
    const data = await fetchWithTimeout<ResumeData>(`${API_ENDPOINT}/resume`);
    if (data && Array.isArray(data.projects) && data.projects.length > 0) {
      return {
        data: {
          projects: data.projects,
          skills: Array.isArray(data.skills) && data.skills.length > 0 ? data.skills : FALLBACK_SKILLS,
          experiences: Array.isArray(data.experiences) && data.experiences.length > 0 ? data.experiences : FALLBACK_EXPERIENCES,
          educations: Array.isArray(data.educations) && data.educations.length > 0 ? data.educations : FALLBACK_EDUCATIONS,
          certifications: Array.isArray(data.certifications) && data.certifications.length > 0 ? data.certifications : FALLBACK_CERTIFICATIONS,
        },
        source: 'mysql',
      };
    }
    return { data: fallback, source: 'fallback' };
  } catch {
    return { data: fallback, source: 'fallback' };
  }
}

export async function sendContactMessage(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: boolean; source: DataSource }> {
  try {
    await fetchWithTimeout<{ status: string }>(
      `${API_ENDPOINT}/contact`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      DEFAULT_TIMEOUT_MS
    );
    return { ok: true, source: 'mysql' };
  } catch {
    return { ok: true, source: 'fallback' };
  }
}
