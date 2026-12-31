import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Row from "@/app/components/Row";
import { getAllProjects } from "@/app/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Yash Barve",
};

export default function ProjectsIndexPage() {
  const items = getAllProjects();

  return (
    <div className="mx-auto w-full max-w-screen-sm px-4 py-8 sm:py-16">
      <Header back left="Projects">
        <div className="mt-8 flex flex-col gap-1">
          {items.map((entry) => (
            <Row
              key={entry.slug}
              item={{
                title: entry.title,
                description: entry.summary,
                link: `/projects/${entry.slug}`,
                right: entry.right,
              }}
            />
          ))}
        </div>
      </Header>
    </div>
  );
}
