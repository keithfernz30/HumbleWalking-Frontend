import { Moon, Sun } from "lucide-react";
import useDarkMode from "../hooks/useDarkMode"; // Adjust path as needed

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-lg bg-background border border-border hover:bg-accent transition-colors duration-200 shadow-sm"
      aria-label="Toggle dark mode"
    >
      {darkMode ? (
        <Sun className="h-5 w-5 text-foreground" />
      ) : (
        <Moon className="h-5 w-5 text-foreground" />
      )}
    </button>
  );
};

export default DarkModeToggle;
