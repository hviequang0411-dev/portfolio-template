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

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

async function fetchWithTimeout<T>(url: string, options: RequestInit = {}, timeoutMs = 2000): Promise<T> {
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
    const res = await fetchWithTimeout<{ status: string; database: string }>(`${API_BASE_URL}/health`, {}, 1800);
    const latencyMs = Math.round(performance.now() - started);
    return {
      connected: res.status === 'UP',
      database: res.database || 'MySQL 8.0',
      latencyMs,
    };
  } catch {
    return {
      connected: false,
      database: 'MySQL 8.0 (Offline Fallback)',
    };
  }
}

export async function getProjects(): Promise<{ data: Project[]; source: DataSource }> {
  try {
    const data = await fetchWithTimeout<Project[]>(`${API_BASE_URL}/projects`);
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
    const data = await fetchWithTimeout<Skill[]>(`${API_BASE_URL}/skills`);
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
      fetchWithTimeout<Experience[]>(`${API_BASE_URL}/experiences`),
      fetchWithTimeout<EducationItem[]>(`${API_BASE_URL}/educations`),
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
    const data = await fetchWithTimeout<Certification[]>(`${API_BASE_URL}/certifications`);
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
    const data = await fetchWithTimeout<TimelineItem[]>(`${API_BASE_URL}/timeline`);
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
    const data = await fetchWithTimeout<ResumeData>(`${API_BASE_URL}/resume`);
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
    await fetchWithTimeout<{ status: string }>(`${API_BASE_URL}/contact`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }, 3000);
    return { ok: true, source: 'mysql' };
  } catch {
    return { ok: true, source: 'fallback' };
  }
}
