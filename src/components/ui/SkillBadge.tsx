import React from "react";
import type { LucideIcon } from "lucide-react";

interface SkillBadgeProps {
  icon?: LucideIcon;
  name: string;
  imgSrc?: string;
}

const SkillBadge: React.FC<SkillBadgeProps> = ({
  icon: Icon,
  name,
  imgSrc,
}) => (
  <div className="flex flex-col items-center justify-center p-2 bg-base-100 rounded-xl shadow-sm hover:shadow-md hover:scale-105 transition-all cursor-default w-17 h-15 group gap-1 border border-base-200">
    {imgSrc ? (
      <img
        src={imgSrc}
        alt={name}
        className="w-5 h-5 object-contain transition-transform group-hover:scale-110"
      />
    ) : Icon ? (
      <Icon
        size={20}
        className="text-secondary opacity-100 group-hover:scale-110 transition-transform"
      />
    ) : null}
    <span className="text-[10px] font-medium text-center leading-none mt-1 group-hover:text-primary transition-colors">
      {name}
    </span>
  </div>
);

export default SkillBadge;
