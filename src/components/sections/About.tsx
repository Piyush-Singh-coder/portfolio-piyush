import React from "react";
import {
  Code2,
  Layout,
  Cpu,
  Server,
  Download,
  BookOpen,
  Brain,
  Database,
  Layers,
  Network,
  Link,
  Trophy,
  Award,
  Star,
  Medal,
} from "lucide-react";
import SkillBadge from "../ui/SkillBadge";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const About: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-20 bg-base-100 overflow-hidden" ref={ref}>
      <div
        className={`container mx-auto px-8 lg:px-24 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">About Me</h2>
          <p className="opacity-70 max-w-2xl mx-auto">
            Here is a brief introduction about my background and technical
            expertise.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
          <div
            className={`lg:w-1/2 flex flex-col justify-center space-y-6 h-full transition-all duration-1000 delay-300 transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <p className="text-md leading-relaxed opacity-80">
              I’m a{" "}
              <span className="font-bold">
                backend-focused software developer
              </span>{" "}
              experienced in building scalable web applications using Node.js/Express, FastAPI, and Spring Boot. I focus on designing reliable APIs, efficient backend systems, and clean architectures that support maintainable and high-performance applications. My main interest is backend development and system design, where scalability and code quality matter.
            </p>

            <p className="text-md leading-relaxed opacity-80">
              Recently, I’ve also been exploring{" "}
              <span className="font-bold">Generative AI</span> development,
              experimenting with RAG and LangChain to build context-aware AI applications. I’m currently seeking Software Engineer opportunities where I can contribute to building scalable and reliable products.
            </p>

            {/* Achievements Section */}
            <div className="mt-2 bg-base-200/50 backdrop-blur-sm p-6 rounded-2xl border border-base-200 shadow-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="text-secondary" /> Key Achievements
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base-content leading-tight">
                      Winner, HackVeda Hackathon
                    </h4>
                    <p className="text-sm opacity-70">
                      IBM X AWS, IILM University, Greater Noida (Jan 2026)
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-secondary/10 p-2 rounded-lg text-secondary shrink-0">
                    <Star size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base-content leading-tight">
                      98.44 Percentile
                    </h4>
                    <p className="text-sm opacity-70">
                      Naukri Campus Young Turks 2025
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-accent/10 p-2 rounded-lg text-accent shrink-0">
                    <Medal size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base-content leading-tight">
                      Finalist, GenAI Hackathon
                    </h4>
                    <p className="text-sm opacity-70">
                      AI Community Lucknow (Nov 2025)
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-info/10 p-2 rounded-lg text-info shrink-0">
                    <Medal size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base-content leading-tight">
                      Finalist, HackWithUp
                    </h4>
                    <p className="text-sm opacity-70">(Nov 2025)</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-success/10 p-2 rounded-lg text-success shrink-0">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base-content leading-tight">
                      Ranked Top 10
                    </h4>
                    <p className="text-sm opacity-70">
                      CodeRush Coding Competition
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <a href="/assets/Resume-Piyush.pdf" download>
                <button className="btn btn-secondary gap-2 hover:-translate-y-1 transition-transform shadow-md">
                  <Download size={18} /> Download Resume
                </button>
              </a>
            </div>
          </div>

          <div
            className={`lg:w-1/2 bg-base-200 p-8 rounded-2xl shadow-xl flex flex-col h-full transition-all duration-1000 delay-500 transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Code2 className="text-primary" /> Tech Stack
            </h3>

            <div className="space-y-6 grow">
              <div>
                <h4 className="font-bold mb-3 opacity-90">Languages</h4>
                <div className="flex flex-wrap gap-3">
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
                    name="Java"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
                    name="Python"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg"
                    name="C"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                    name="JavaScript"
                  />
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-3 opacity-90">Web Development</h4>
                <div className="flex flex-wrap gap-3">
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                    name="Node.js"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.simpleicons.org/fastapi/009688"
                    name="FastAPI"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg"
                    name="Spring Boot"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                    name="React.js"
                  />
                  <SkillBadge icon={Layout} name="Zustand" />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
                    name="MongoDB"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg"
                    name="MySQL"
                  />
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-3 opacity-90">
                  AI & Generative AI
                </h4>
                <div className="flex flex-wrap gap-3">
                  <SkillBadge icon={Brain} name="LLM Integration" />
                  <SkillBadge icon={Database} name="RAG" />
                  <SkillBadge icon={Database} name="Vector Databases" />
                  <SkillBadge icon={Layers} name="Embeddings" />
                  <SkillBadge icon={Link} name="Langchain" />
                  <SkillBadge icon={Network} name="Langraph" />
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
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
                    name="Git"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.simpleicons.org/postman/FF6C37"
                    name="Postman"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"
                    name="Docker"
                  />
                  <SkillBadge
                    imgSrc="https://cdn.simpleicons.org/supabase/3ECF8E"
                    name="Supabase"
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

export default About;
