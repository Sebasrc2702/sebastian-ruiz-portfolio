import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStack } from "@/components/TechStack";
import { Footer } from "@/components/Footer";
import { PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08080A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection projects={PROJECTS} />
        <TechStack />
      </main>
      <Footer />
    </div>
  );
}
