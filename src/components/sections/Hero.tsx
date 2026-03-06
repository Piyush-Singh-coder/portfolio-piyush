import React from "react";
import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useTypingEffect } from "../../hooks/useTypingEffect";

const Hero: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const typingText = useTypingEffect([
    "Software Engineer",
    "Full-Stack Developer",
    "Problem Solver",
  ]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 bg-base-200 relative overflow-hidden"
      ref={ref}
    >
      {/* Background glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

      <div
        className={`max-w-5xl mx-auto px-8 lg:px-12 z-10 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 tracking-tight">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                Piyush Singh
              </span>
            </h1>
            <p className="text-2xl lg:text-3xl font-medium mb-6 h-10">
              <span className="text-neutral-content">{typingText}</span>
              <span className="animate-pulse">|</span>
            </p>
            <p className="text-lg opacity-80 mb-8 max-w-xl mx-auto lg:mx-0">
              I build reliable, scalable backends and seamless web applications,
              turning complex problems into clean, efficient solutions.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a href="#projects" className="btn btn-primary gap-2">
                View My Work <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="btn btn-outline gap-2 bg-base-100/50 backdrop-blur-sm"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Avatar / Image */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end relative">
            <div className="relative w-64 h-64 lg:w-96 lg:h-96 transform hover:scale-105 transition-transform duration-500">
              {/* Outer glowing ring */}
              <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-[spin_10s_linear_infinite]"></div>

              {/* Floating avatar container */}
              <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-base-100 shadow-2xl animate-[bounce_3s_ease-in-out_infinite]">
                <div className="w-full h-full bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <img
                    src="assets/portfolio-logo.png"
                    alt="Piyush Singh"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
