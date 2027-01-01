import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Markdown from "@/app/components/Markdown";
import Header from "@/app/components/Header";
import {
  formatPostDate,
  getAllPosts,
  getPostBySlug,
} from "@/app/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
  };
}

async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <Header
      href="/blog"
      hrefText="Writings"
      left={post.title}
      right={<div className="date">{formatPostDate(post.date)}</div>}
    >
      <div className="mt-8" data-theme-lock>
        <Markdown content={post.content} />
      </div>
    </Header>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article
      data-site-content
      className="mx-auto w-full max-w-screen-sm px-2 py-8 sm:py-16"
    >
      <Suspense
        fallback={<Header href="/blog" hrefText="Writings" left="" />}
      >
        <BlogPost params={params} />
      </Suspense>
    </article>
  );
}
