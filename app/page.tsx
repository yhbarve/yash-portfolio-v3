import Header from "./components/Header";
import RotatingText from "./components/RotatingText";
import Section from "./components/Section";
import { EducationData } from "./data/EducationData";
import { ConnectData } from "./data/ConnectData";
import { StatusData } from "./data/StatusData";
import { WorkData } from "./data/WorkData";
import { ProjectData } from "./data/ProjectData";
import { formatPostMonthYear, getPinnedPosts } from "./lib/posts";

export default function Home() {
  const writings = getPinnedPosts().map((post) => ({
    title: post.title,
    description: post.summary,
    link: `/blog/${post.slug}`,
    right: formatPostMonthYear(post.date),
  }));

  return (
    <div
      data-site-content
      className="max-w-screen-md mx-auto px-2 pt-8 sm:pt-16 pb-4 pb-8 w-full"
    >
      <Header left="Yash Barve" right={<RotatingText items={StatusData} />} />
      <Section title="Work" items={WorkData} />
      <Section title="Projects" items={ProjectData} />
      <Section
        title="Writings"
        items={writings}
        href="/blog"
      />
      <Section title="Education" items={EducationData} />
      <Section title="Connect" items={ConnectData} />
    </div>
  );
}
