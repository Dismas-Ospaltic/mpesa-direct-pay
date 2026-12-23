
"use client";

import { Bell, Menu, Search } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

type Props = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  openSidebar: () => void;
  accountName: string;
};

export default function Topbar({
  theme,
  toggleTheme,
  openSidebar,
  accountName,
}: Props) {
  return (
    <header className="flex items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <button
          onClick={openSidebar}
          className="md:hidden w-10 h-10 glass rounded-xl flex items-center justify-center"
          aria-label="Open navigation"
        >
          <Menu size={19} />
        </button>

        <div>
          <p className="text-xs text-muted">
            Wednesday, 23 December 2026
          </p>

          <h1 className="text-xl font-extrabold tracking-tight">
            M-Pesa Direct Pay
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="hidden sm:flex w-10 h-10 glass rounded-xl items-center justify-center text-muted">
          <Search size={18} />
        </button>

        <button className="relative w-10 h-10 glass rounded-xl flex items-center justify-center text-muted">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full" />
        </button>

        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

        {/* <div className="hidden sm:flex w-10 h-10 rounded-xl bg-primary-soft text-primary items-center justify-center font-bold text-xs">
          JW
        </div> */}

        <div
  title={accountName}
  className="hidden sm:flex w-10 h-10 rounded-xl bg-primary-soft text-primary items-center justify-center font-bold text-xs"
>
  {accountName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()}
</div>
      </div>
    </header>
  );
}
