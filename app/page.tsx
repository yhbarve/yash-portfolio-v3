import Header from "./components/Header";
import RotatingText from "./components/RotatingText";
import Section from "./components/Section";
import { EducationData } from "./data/EducationData";
import { ConnectData } from "./data/ConnectData";
import { StatusData } from "./data/StatusData";
import { formatPostMonthYear, getPinnedPosts } from "./lib/posts";
import { getPinnedProjects } from "./lib/projects";
import { getPinnedWork } from "./lib/work";

export default function Home() {
  const work = getPinnedWork().map((entry) => ({
    title: entry.title,
    description: entry.summary,
    right: entry.right,
    content: entry.content,
  }));

  const projects = getPinnedProjects().map((entry) => ({
    title: entry.title,
    description: entry.summary,
    link: `/projects/${entry.slug}`,
    right: entry.right,
  }));

  const writings = getPinnedPosts().map((post) => ({
    title: post.title,
    link: `/blog/${post.slug}`,
    right: formatPostMonthYear(post.date),
  }));

  return (
    <div className="max-w-screen-sm mx-auto px-4 py-8 sm:py-16 w-full">
      <Header left="Yash Barve" right={<RotatingText items={StatusData} />} />
      <Section title="Work" items={work} />
      <Section
        title="Projects"
        hoverTitle="See All"
        href="/projects"
        items={projects}
      />
      <Section title="Education" items={EducationData} />
      <Section
        title="Writings"
        hoverTitle="See All"
        href="/blog"
        items={writings}
      />
      <Section title="Connect" items={ConnectData} />
    </div>
  );
}
