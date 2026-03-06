import React from "react";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  desc: string;
  tags: string[];
  img: string;
  demo?: string;
  github?: string;
  badgeNumber?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  desc,
  tags,
  img,
  demo,
  github,
  badgeNumber,
}) => (
  <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 hover:-translate-y-2 group/card">
    <figure className="aspect-video w-full overflow-hidden relative group bg-base-200">
      {badgeNumber && (
        <div className="absolute top-4 right-4 z-10 bg-base-100/90 backdrop-blur-sm text-base-content px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-base-300/50">
          {badgeNumber}
        </div>
      )}
      <img
        src={img}
        alt={title}
        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
      />
      {/* Desktop only: hover overlay */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex items-center justify-center gap-3">
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            View Demo <ExternalLink size={14} />
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
          >
            GitHub <Github size={14} />
          </a>
        )}
      </div>
    </figure>

    {/* Mobile only: permanent button row under image */}
    {(demo || github) && (
      <div className="flex md:hidden items-center justify-center gap-2 py-3 px-4 border-b border-base-300">
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-primary flex-1 gap-1"
          >
            Demo <ExternalLink size={13} />
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-secondary flex-1 gap-1"
          >
            GitHub <Github size={13} />
          </a>
        )}
      </div>
    )}

    <div className="card-body">
      <h2 className="card-title group-hover/card:text-primary transition-colors">
        {title}
      </h2>
      <div className="h-px w-full bg-base-300 my-2 transition-colors group-hover/card:bg-primary/20"></div>
      <p className="text-sm opacity-80 mb-4">{desc}</p>
      <div className="card-actions justify-start mt-auto">
        {tags.map((tag, i) => (
          <div
            key={i}
            className="badge badge-outline text-xs opacity-80 group-hover/card:opacity-100 transition-opacity"
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ProjectCard;
