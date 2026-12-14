import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationTimeline } from "@/components/EducationTimeline";
import { TechStack } from "@/components/TechStack";
import { Footer } from "@/components/Footer";
import { PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection projects={PROJECTS} />
        <EducationTimeline />
        <TechStack />
      </main>
      <Footer />
    </div>
  );
}
