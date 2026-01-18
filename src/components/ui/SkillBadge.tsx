import React from "react";
import type { LucideIcon } from "lucide-react";

interface SkillBadgeProps {
  icon: LucideIcon;
  name: string;
}

const SkillBadge: React.FC<SkillBadgeProps> = ({ icon: Icon, name }) => (
  <div className="flex flex-col items-center justify-center p-2 bg-base-100 rounded-xl shadow-sm hover:shadow-md hover:scale-105 transition-all cursor-default w-17 h-15 gap-1 border border-base-200">
    <Icon size={20} className="text-secondary opacity-100" />
    <span className="text-[10px] font-medium text-center leading-none">
      {name}
    </span>
  </div>
);

export default SkillBadge;
