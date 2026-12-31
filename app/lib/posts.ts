import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/posts");

export const POST_CATEGORIES = [
  "Technical",
  "Philosophical",
  "Explore",
] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  pin: boolean;
  category: PostCategory;
};

export type Post = PostMeta & {
  content: string;
};

type PostFrontmatter = {
  title: string;
  date: string;
  summary: string;
  published?: boolean;
  pin?: boolean;
  category?: string;
};

function isPostCategory(value: string): value is PostCategory {
  return (POST_CATEGORIES as readonly string[]).includes(value);
}

function getPostFiles() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"));
}

function parsePost(filename: string): Post | null {
  const slug = filename.replace(/\.md$/, "");
  const fullPath = path.join(postsDirectory, filename);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as PostFrontmatter;

  if (!frontmatter.title || !frontmatter.date || !frontmatter.summary) {
    return null;
  }

  if (frontmatter.published === false) {
    return null;
  }

  if (!frontmatter.category || !isPostCategory(frontmatter.category)) {
    return null;
  }

  return {
    slug,
    title: frontmatter.title,
    date: frontmatter.date,
    summary: frontmatter.summary,
    pin: frontmatter.pin === true,
    category: frontmatter.category,
    content: content.trim(),
  };
}

export function getAllPosts(): PostMeta[] {
  return getPostFiles()
    .map(parsePost)
    .filter((post): post is Post => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(({ slug, title, date, summary, pin, category }) => ({
      slug,
      title,
      date,
      summary,
      pin,
      category,
    }));
}

export function getPostsByCategory(category: PostCategory): PostMeta[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function getPinnedPosts(): PostMeta[] {
  return getAllPosts().filter((post) => post.pin);
}

export function getPostBySlug(slug: string): Post | null {
  const filename = `${slug}.md`;
  const fullPath = path.join(postsDirectory, filename);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return parsePost(filename);
}

export function formatPostDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatPostMonthYear(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
