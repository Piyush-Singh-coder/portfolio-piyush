import React from "react";
import {
  Code2,
  Layout,
  Terminal,
  Database,
  Cpu,
  Server,
  Download,
  Github,
  Coffee,
  BookOpen,
  Box,
  Wrench,
  Cloud,
  CloudAlertIcon,
} from "lucide-react";
import SkillBadge from "../ui/SkillBadge";

const About: React.FC = () => (
  <section id="about" className="py-20 bg-base-100">
    <div className="container mx-auto px-8 lg:px-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-primary">About Me</h2>
        <p className="opacity-70 max-w-2xl mx-auto">
          Here is a brief introduction about my background and technical
          expertise.
        </p>
      </div>
      <div className="flex flex-col lg:flex-row gap-12 items-stretch">
        <div className="lg:w-1/2 flex flex-col justify-center space-y-6 h-full">
          <p className="text-lg leading-relaxed opacity-80">
            I’m a{" "}
            <span className="font-bold">
              {" "}
              backend-focused full-stack developer
            </span>{" "}
            experienced in building scalable web applications using
            Node.js/Express, Django, and Spring Boot. I’m currently specializing
            in Java-based enterprise development, with a strong focus on clean
            architecture and performance. I enjoy solving complex backend
            problems and turning them into smooth, reliable user experiences.
          </p>
          <p className="text-lg leading-relaxed opacity-80">
            <span className="font-bold">Generative AI (GenAI)</span> –
            Experimenting with RAG (Retrieval-Augmented Generation) and
            LangChain to build context-aware AI applications. I’m looking for
            Software Engineer opportunities where I can leverage my experience
            to create reliable and scalable products.
          </p>
          <p className="text-lg leading-relaxed opacity-80">
            When I'm not coding, you can find me exploring new design trends,
            contributing to open-source, or gaming.
          </p>
          <div className="pt-4">
            <a href="/assets/resume.pdf" download>
            <button className="btn btn-secondary gap-2">
              
                <Download size={18} /> Download Resume
              </button>
            </a>
          </div>
        </div>

        <div className="lg:w-1/2 bg-base-200 p-8 rounded-2xl shadow-xl flex flex-col h-full">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Code2 className="text-primary" /> Tech Stack
          </h3>

          <div className="space-y-6 grow">
            <div>
              <h4 className="font-bold mb-3 opacity-90">Languages</h4>
              <div className="flex flex-wrap gap-3">
                <SkillBadge icon={Coffee} name="Java" />
                <SkillBadge icon={Code2} name="Python" />
                <SkillBadge icon={Terminal} name="C" />
                <SkillBadge icon={Code2} name="JavaScript" />
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-3 opacity-90">Web Development</h4>
              <div className="flex flex-wrap gap-3">
                <SkillBadge icon={Server} name="Node.js" />
                <SkillBadge icon={Server} name="FastAPI" />
                <SkillBadge icon={Server} name="Spring Boot" />
                <SkillBadge icon={Layout} name="React.js" />
                <SkillBadge icon={Layout} name="Zustand" />
                <SkillBadge icon={Database} name="MongoDB" />
                <SkillBadge icon={Database} name="MySQL" />
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-3 opacity-90">CS Fundamentals</h4>
              <div className="flex flex-wrap gap-3">
                <SkillBadge icon={BookOpen} name="DSA" />
                <SkillBadge icon={BookOpen} name="OOPs" />
                <SkillBadge icon={Server} name="DBMS" />
                <SkillBadge icon={Cpu} name="OS" />
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-3 opacity-90">Tools & Platforms</h4>
              <div className="flex flex-wrap gap-3">
                <SkillBadge icon={Github} name="Github" />
                <SkillBadge icon={Wrench} name="Postman" />
                <SkillBadge icon={Cloud} name="Hostinger" />
                <SkillBadge icon={Box} name="Docker" />
                <SkillBadge icon={CloudAlertIcon} name="Vercel" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
