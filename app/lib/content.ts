import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ContentMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  right?: string;
  pin: boolean;
};

export type ContentEntry = ContentMeta & {
  content: string;
};

type ContentFrontmatter = {
  title?: string;
  summary?: string;
  date?: string;
  right?: string;
  published?: boolean;
  pin?: boolean;
};

function getMarkdownFiles(directory: string) {
  if (!fs.existsSync(directory)) {
    return [];
  }

  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"));
}

function parseEntry(
  directory: string,
  filename: string,
): ContentEntry | null {
  const slug = filename.replace(/\.md$/, "");
  const fullPath = path.join(directory, filename);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as ContentFrontmatter;

  if (!frontmatter.title || !frontmatter.date || !frontmatter.summary) {
    return null;
  }

  if (frontmatter.published === false) {
    return null;
  }

  return {
    slug,
    title: frontmatter.title,
    summary: frontmatter.summary,
    date: frontmatter.date,
    right: frontmatter.right,
    pin: frontmatter.pin === true,
    content: content.trim(),
  };
}

function loadEntries(directory: string): ContentEntry[] {
  return getMarkdownFiles(directory)
    .map((filename) => parseEntry(directory, filename))
    .filter((entry): entry is ContentEntry => entry !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllEntries(directory: string): ContentMeta[] {
  return loadEntries(directory).map(
    ({ slug, title, summary, date, right, pin }) => ({
      slug,
      title,
      summary,
      date,
      right,
      pin,
    }),
  );
}

export function getPinnedEntries(directory: string): ContentMeta[] {
  return getAllEntries(directory).filter((entry) => entry.pin);
}

export function getPinnedEntriesFull(directory: string): ContentEntry[] {
  return loadEntries(directory).filter((entry) => entry.pin);
}

export function getEntryBySlug(
  directory: string,
  slug: string,
): ContentEntry | null {
  const filename = `${slug}.md`;
  const fullPath = path.join(directory, filename);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return parseEntry(directory, filename);
}
