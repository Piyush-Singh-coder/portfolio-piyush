import React, { useState, useEffect } from "react";
import ThemeController from "../ui/ThemeController";
import DesignController from "../ui/DesignController";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  designMode: string;
  setDesignMode: React.Dispatch<React.SetStateAction<string>>;
}

const Navbar: React.FC<NavbarProps> = ({
  theme,
  setTheme,
  designMode,
  setDesignMode,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length > 0) {
          // Keep the first intersecting one or refine logic
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px", // Trigger when section is mostly in view
      },
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-base-100/90 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <a
              href="#"
              className="text-2xl font-black tracking-tight text-primary transition-all duration-300 hover:scale-105 hover:opacity-80"
            >
              Piyush.dev
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            <ul className="flex items-center gap-2 bg-base-200/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-base-300/50">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-base-content/10 hover:backdrop-blur-md hover:shadow-sm ${
                      activeSection === link.href.substring(1)
                        ? "text-primary bg-base-300/50 shadow-sm"
                        : "text-base-content/80 hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Theme, Design & Mobile Toggle */}
          <div className="flex items-center gap-2 lg:gap-4">
            <DesignController
              designMode={designMode}
              setDesignMode={setDesignMode}
            />
            <ThemeController theme={theme} setTheme={setTheme} />
            <button
              className="btn btn-circle btn-ghost md:hidden relative z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full Screen Menu Overlay */}
      <div
        className={`fixed inset-0 bg-base-100/95 backdrop-blur-xl z-40 md:hidden transition-all duration-300 ease-in-out transform flex flex-col items-center justify-center ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 w-full p-4">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-3xl font-bold block px-6 py-3 rounded-2xl transition-all duration-300 transform hover:bg-base-content/10 hover:backdrop-blur-md ${
                isMobileMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              } ${
                activeSection === link.href.substring(1)
                  ? "text-primary bg-base-content/5"
                  : "text-base-content hover:text-primary"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
