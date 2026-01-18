import React from "react";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  desc: string;
  tags: string[];
  img: string;
  demo?: string;
  github?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  desc,
  tags,
  img,
  demo,
  github,
}) => (
  <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300">
    <figure className="aspect-video w-full overflow-hidden relative group bg-base-200">
      <img
        src={img}
        alt={title}
        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-primary gap-2"
          >
            View Demo <ExternalLink size={14} />
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-secondary gap-2"
          >
            GitHub <Github size={14} />
          </a>
        )}
      </div>
    </figure>
    <div className="card-body">
      <h2 className="card-title justify-between">
        {title}
        {/* Featured badge removed as per request */}
      </h2>
      <div className="h-px w-full bg-base-300 my-2"></div>
      <p className="text-sm opacity-80 mb-4">{desc}</p>
      <div className="card-actions justify-start mt-auto">
        {tags.map((tag, i) => (
          <div key={i} className="badge badge-outline">
            {tag}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ProjectCard;
