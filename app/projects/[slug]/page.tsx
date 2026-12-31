import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Markdown from "@/app/components/Markdown";
import Header from "@/app/components/Header";
import { getAllProjects, getProjectBySlug } from "@/app/lib/projects";

export function generateStaticParams() {
  return getAllProjects().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getProjectBySlug(slug);

  if (!entry) {
    return { title: "Project not found" };
  }

  return {
    title: entry.title,
    description: entry.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getProjectBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-screen-sm px-4 py-8 sm:py-16">
      <Header
        back
        left={entry.title}
        right={
          <div className="date">{entry.right ?? entry.summary}</div>
        }
      >
        <div className="mt-8">
          <Markdown content={entry.content} />
        </div>
      </Header>
    </article>
  );
}
