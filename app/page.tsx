import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { CapabilityMatrix } from "@/components/home/CapabilityMatrix";
import { Skills } from "@/components/home/Skills";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { AboutPreview } from "@/components/home/AboutPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <CapabilityMatrix />
      <Skills />
      <ExperiencePreview />
      <AboutPreview />
    </>
  );
}
