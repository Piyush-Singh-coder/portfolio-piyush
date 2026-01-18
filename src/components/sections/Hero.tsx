import React from "react";

const Hero: React.FC = () => (
  <div className="hero min-h-[90vh] bg-base-200" id="home">
    <div className="hero-content text-center">
      <div className="max-w-2xl">
        <div className="avatar mb-8">
          <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img
              src="/assets/boy_bg.jpg"
              alt="Avatar"
            />
          </div>
        </div>
        <h1 className="text-5xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
          Hello, I'm Piyush.
        </h1>
        <p className="py-6 text-xl lg:text-2xl opacity-90">
          An Aspiring{" "}
          <span className="font-bold text-primary">Software Engineer</span>{" "}
          focused on building reliable, scalable <span className="font-bold text-neutral-content">backend</span>{" "} and clean user experiences.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-outline">
            Let's Connect
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default Hero;
