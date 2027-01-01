import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Section from "@/app/components/Section";
import {
  POST_CATEGORIES,
  formatPostMonthYear,
  getPostsByCategory,
} from "@/app/lib/posts";

export const metadata: Metadata = {
  title: "Writings",
  description: "Writing by Yash Barve",
};

export default function BlogPage() {
  return (
    <div
      data-site-content
      className="mx-auto w-full max-w-screen-md px-2 pt-8 sm:pt-16 sm:pb-8 pb-4"
    >
      <Header href="/" hrefText="Home" left="Writings">
        {POST_CATEGORIES.map((category) => (
          <Section
            key={category}
            title={category}
            items={getPostsByCategory(category).map((post) => ({
              title: post.title,
              description: post.summary,
              link: `/blog/${post.slug}`,
              right: formatPostMonthYear(post.date),
            }))}
          />
        ))}
      </Header>
    </div>
  );
}
