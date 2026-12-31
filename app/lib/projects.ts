import path from "node:path";
import {
  getAllEntries,
  getEntryBySlug,
  getPinnedEntries,
  type ContentEntry,
  type ContentMeta,
} from "./content";

const projectsDirectory = path.join(process.cwd(), "content/projects");

export type ProjectMeta = ContentMeta;
export type Project = ContentEntry;

export function getAllProjects(): ProjectMeta[] {
  return getAllEntries(projectsDirectory);
}

export function getPinnedProjects(): ProjectMeta[] {
  return getPinnedEntries(projectsDirectory);
}

export function getProjectBySlug(slug: string): Project | null {
  return getEntryBySlug(projectsDirectory, slug);
}
