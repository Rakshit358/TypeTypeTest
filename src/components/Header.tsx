import React from "react";
import MoonIcon from "../assets/moon";
import { SunIcon } from "../assets/sun";

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className={`flex justify-between items-center w-full mb-8 p-4 ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}>
      <h1 className={`font-bold text-xl  ${darkMode ? "text-gray-200" : "text-gray-800"}`}>Typing Test</h1>

      <button
        onClick={toggleDarkMode}
        className={`px-3 py-1 border rounded transition-colors ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600 hover:bg-gray-600"
            : "bg-gray-200 text-gray-900 border-gray-300 hover:bg-gray-300"
        }`}
      >
        {darkMode ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
};

export default Header;
