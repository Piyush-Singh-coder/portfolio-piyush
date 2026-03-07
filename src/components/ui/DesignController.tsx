import React from "react";
import { Palette } from "lucide-react";

interface DesignControllerProps {
  designMode: string;
  setDesignMode: React.Dispatch<React.SetStateAction<string>>;
}

const DesignController: React.FC<DesignControllerProps> = ({
  designMode,
  setDesignMode,
}) => {
  const modes = [
    { id: "normal", label: "Normal" },
    { id: "glassmorphism", label: "Glass" },
    { id: "claymorphism", label: "Clay" },
    { id: "skeumorphism", label: "Skeuomorphic" },
  ];

  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost m-1 gap-2 hover:bg-base-content/10 hover:backdrop-blur-md hover:shadow-sm transition-all duration-300"
      >
        <Palette size={20} />
        <span className="hidden sm:inline-block font-medium capitalize">
          {modes.find((m) => m.id === designMode)?.label || "Design"}
        </span>
        <svg
          width="12px"
          height="12px"
          className="h-2 w-2 fill-current opacity-60 inline-block"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2048 2048"
        >
          <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
        </svg>
      </div>
      <ul
        tabIndex={0}
        className="dropdown-content z-1 p-2 shadow-2xl bg-base-200/90 backdrop-blur-xl rounded-box w-52 border border-base-200"
      >
        <li className="menu-title px-4 py-2 opacity-60 text-xs font-bold uppercase tracking-wider">
          Select Design Style
        </li>
        {modes.map((mode) => (
          <li key={mode.id}>
            <button
              className={`flex justify-between w-full hover:bg-base-content/10 hover:backdrop-blur-md transition-all duration-300 rounded-lg p-3 ${designMode === mode.id ? "bg-primary/10 text-primary font-bold" : ""}`}
              onClick={() => {
                setDesignMode(mode.id);
                // Close dropdown
                const elem = document.activeElement as HTMLElement;
                if (elem) {
                  elem.blur();
                }
              }}
            >
              {mode.label}
              {designMode === mode.id && (
                <span className="badge badge-primary badge-sm">Active</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DesignController;
