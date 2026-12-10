import HomeHeader from "./components/HomeHeader";
import WorkSection from "./components/WorkSection";
import ProjectsSection from "./components/ProjectsSection";

export default function Home() {
  return (
    <div className="max-w-screen-sm mx-auto px-4 py-8 sm:py-16 w-full">
      <HomeHeader />
      <WorkSection />
      <ProjectsSection />
    </div>
  );
}
