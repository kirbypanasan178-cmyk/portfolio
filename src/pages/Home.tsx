// Home.tsx — page layout composing everything

import { About } from "../sections/About";
import { Education } from "../sections/Education";
import { Experience } from "../sections/Experience";
import { Hero } from "../sections/Hero";
import { Navbar } from "../sections/Navbar";
import { Projects } from "../sections/Projects";
import { TechStack } from "../sections/TechStack";

export const Home = () => {
  return (
    <div id="top" className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      <main className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8">
        <Hero />

        <TechStack />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <About />
          </div>
          <div className="flex flex-col gap-5">
            <Experience />
            <Education />
          </div>
        </div>

        <Projects />
      </main>
    </div>
  );
};