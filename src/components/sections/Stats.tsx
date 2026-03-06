import React from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const Stats: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  const stats = [
    { label: "Projects Built", value: "6+" },
    { label: "Internships", value: "2" },
    { label: "Technologies", value: "15+" },
  ];

  return (
    <div
      className="relative z-20 -mt-16 sm:-mt-24 px-4 w-full flex justify-center"
      ref={ref}
    >
      <div
        className={`bg-base-100 rounded-3xl shadow-xl border border-base-300 w-full max-w-5xl p-8 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-base-300 text-center">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center pt-4 md:pt-0"
            >
              <span className="text-4xl lg:text-5xl font-black text-primary mb-2">
                {stat.value}
              </span>
              <span className="text-sm font-semibold tracking-wider uppercase opacity-70">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
