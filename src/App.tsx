import React, { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ui/ScrollToTop";

const App: React.FC = () => {
  const [theme, setTheme] = useState("halloween");
  const [designMode, setDesignMode] = useState("normal"); // normal | glassmorphism | claymorphism | skeumorphism

  useEffect(() => {
    // Set Theme Attribute on HTML tag
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    // Set Design Attribute on HTML tag
    document.documentElement.setAttribute("data-design", designMode);
  }, [designMode]);

  return (
    <div className="min-h-screen font-sans selection:bg-primary selection:text-primary-content transition-colors duration-300">
      <Navbar
        theme={theme}
        setTheme={setTheme}
        designMode={designMode}
        setDesignMode={setDesignMode}
      />
      <main>
        <Hero />
        <Stats />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default App;
