import React from "react";

interface ThemeControllerProps {
  theme: string;
  setTheme: (theme: string) => void;
}

const ThemeController: React.FC<ThemeControllerProps> = ({
  theme,
  setTheme,
}) => {
  const themes = [
    "light",
    "valentine",
    "halloween",
    "forest",
    "black",
    "luxury",
    "dracula",
    "lofi",
    "night",
    "coffee",
    "fantasy",
    "sunset",
  ];

  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost m-1 hover:bg-base-content/10 hover:backdrop-blur-md hover:shadow-sm transition-all duration-300"
      >
        Theme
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
        className="dropdown-content z-1 p-2 shadow-2xl bg-base-200/90 backdrop-blur-xl rounded-box w-52 h-96 overflow-y-auto border border-base-200"
      >
        {themes.map((t) => (
          <li key={t}>
            <input
              type="radio"
              name="theme-dropdown"
              className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
              aria-label={t.charAt(0).toUpperCase() + t.slice(1)}
              value={t}
              checked={theme === t}
              onChange={() => setTheme(t)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ThemeController;
