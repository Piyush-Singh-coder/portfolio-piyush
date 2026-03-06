import React from "react";
import ProjectCard from "../ui/ProjectCard";
import projectData from "../../data/projects.json";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const Projects: React.FC = () => {
  const projects = projectData;
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="projects"
      className="py-20 bg-base-200 overflow-hidden"
      ref={ref}
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
          }`}
        >
          <h2 className="text-4xl font-bold mb-4 text-primary">Projects</h2>
          <p className="opacity-70 max-w-2xl mx-auto ">
            Here are a few projects I've worked on recently. They highlight my
            ability to build robust, scalable, and user-friendly applications.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className={`transition-all duration-700 transform ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <ProjectCard {...p} badgeNumber={`0${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
