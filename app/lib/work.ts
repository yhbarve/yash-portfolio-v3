import path from "node:path";
import {
  getAllEntries,
  getPinnedEntriesFull,
  type ContentEntry,
  type ContentMeta,
} from "./content";

const workDirectory = path.join(process.cwd(), "content/work");

export type WorkMeta = ContentMeta;
export type Work = ContentEntry;

export function getAllWork(): WorkMeta[] {
  return getAllEntries(workDirectory);
}

export function getPinnedWork(): Work[] {
  return getPinnedEntriesFull(workDirectory);
}
