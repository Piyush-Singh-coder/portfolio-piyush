import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { ref, isVisible } = useScrollReveal();

  return (
    <footer
      className="bg-base-300 text-base-content font-sans overflow-hidden"
      ref={ref}
    >
      <div
        className={`container mx-auto px-4 py-16 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter">Piyush dev</h3>
            <p className="opacity-70 max-w-xs">
              Building digital experiences that matter. Focused on performance,
              accessibility, and modern design.
            </p>
            <p className="opacity-50 text-sm">
              &copy; {currentYear} Piyush Singh. All rights reserved.
            </p>
          </div>

          {/* Links Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold uppercase tracking-wider opacity-50">
              Quick Links
            </h3>
            <div className="flex flex-col space-y-2">
              <a
                href="#about"
                className="link link-hover hover:text-primary transition-colors"
              >
                About
              </a>
              <a
                href="#projects"
                className="link link-hover hover:text-primary transition-colors"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="link link-hover hover:text-primary transition-colors"
              >
                Experience
              </a>
              <a
                href="#contact"
                className="link link-hover hover:text-primary transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Socials Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold uppercase tracking-wider opacity-50">
              Connect
            </h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/Piyush-Singh-coder"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost hover:bg-base-100 hover:text-primary transition-all"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/piyush-singh-0927a2330"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-ghost hover:bg-base-100 hover:text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:piyushsingh30503@gmail.com"
                className="btn btn-circle btn-ghost hover:bg-base-100 hover:text-primary transition-all"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
            <p className="text-sm opacity-70">
              Open for collaborations and new opportunities.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
