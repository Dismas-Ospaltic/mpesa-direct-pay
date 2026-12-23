
"use client";

import { Moon, Sun } from "lucide-react";

type Props = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

export default function ThemeToggle({
  theme,
  toggleTheme,
}: Props) {
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title="Toggle theme"
      className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:text-primary transition"
    >
      {theme === "dark" ? (
        <Sun size={18} />
      ) : (
        <Moon size={18} />
      )}
    </button>
  );
}
