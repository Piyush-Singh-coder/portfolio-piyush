import React from "react";
import { Briefcase, Code2, GraduationCap } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const Experience: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="experience"
      className="py-20 bg-base-100 overflow-hidden"
      ref={ref}
    >
      <div className="container mx-auto px-4">
        <h2
          className={`text-4xl font-bold mb-12 text-center text-primary transition-all duration-1000 transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
          }`}
        >
          Experience & Education
        </h2>

        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
          <li
            className={`transition-all duration-1000 delay-200 transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="timeline-middle">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-content shadow-lg">
                <Briefcase size={20} />
              </div>
            </div>
            <div className="timeline-start md:text-end mb-10 md:mr-4 ml-4">
              <time className="font-mono italic opacity-70">
                Dec 2025 - Feb 2026
              </time>
              <div className="text-lg font-black mt-1">
                Web Developer Intern
              </div>
              <div className="text-primary font-semibold mb-2">
                Squareit Solutions
              </div>
              <p className="opacity-80">
                Collaborated with senior developers to build responsive web
                interfaces using React and modern web technologies, optimized
                legacy code to improve page load performance by over 25%,
                migrated and deployed multiple production websites across
                platforms (Vercel, GoDaddy, Hostinger), managed domain transfers
                between providers, and delivered high-conversion landing pages
                for local businesses.
              </p>
            </div>
            <hr className="bg-primary" />
          </li>
          <li
            className={`transition-all duration-1000 delay-400 transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <hr className="bg-primary" />
            <div className="timeline-middle">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-secondary-content shadow-lg">
                <Code2 size={20} />
              </div>
            </div>
            <div className="timeline-end mb-10 md:ml-4 ml-4">
              <time className="font-mono italic opacity-70">
                Aug 2025 - Oct 2025
              </time>
              <div className="text-lg font-black mt-1">
                Infosys Virtual Internship
              </div>
              <div className="text-secondary font-semibold mb-2">
                Infosys Springboard
              </div>
              <p className="opacity-80">
                Learned meachine learning and data science. Built an AI-powered
                real estate valuation system using Python and supervised machine
                learning, achieving an R² of 0.99 through robust data
                preprocessing, feature engineering, and optimized ensemble
                models, and delivered it as an interactive Streamlit app with
                market analysis, price trend visualizations, and a rule-based
                chatbot for intuitive, end-to-end user insights.
              </p>
            </div>
            <hr className="bg-primary" />
          </li>
          <li
            className={`transition-all duration-1000 delay-600 transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <hr className="bg-primary" />
            <div className="timeline-middle">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-content shadow-lg">
                <GraduationCap size={20} />
              </div>
            </div>
            <div className="timeline-start md:text-end mb-10 md:mr-4 ml-4">
              <time className="font-mono italic opacity-70">2023 - 2027</time>
              <div className="text-lg font-black mt-1">
                B.Tech Computer Science
              </div>
              <p className="opacity-80">
                Pursuing B.Tech Computer Science from Babu Banarasi Das Northern
                India Institute of Technology.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;
