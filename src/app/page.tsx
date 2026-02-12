import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { Timeline } from "@/components/timeline";
import { Ecosystem } from "@/components/ecosystem";
import { ProjectExpansion } from "@/components/project-expansion";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-black">
      <Hero />
      <Manifesto />
      <ProjectExpansion />
      <Timeline />
      <Ecosystem />
    </main>
  );
}
