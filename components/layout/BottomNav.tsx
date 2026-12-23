
"use client";

import {
  Home,
  Smartphone,
  ArrowDownToLine,
  Receipt,
  Building2,
} from "lucide-react";

type Page =
  | "dashboard"
  | "stk"
  | "withdraw"
  | "transactions"
  | "business";

type Props = {
  activePage: Page;
  setActivePage: (page: Page) => void;
};

const items = [
  { id: "dashboard", label: "Home", icon: Home },
  { id: "stk", label: "STK", icon: Smartphone },
  { id: "withdraw", label: "Withdraw", icon: ArrowDownToLine },
  { id: "transactions", label: "Ledger", icon: Receipt },
  { id: "business", label: "Business", icon: Building2 },
] as const;

export default function BottomNav({
  activePage,
  setActivePage,
}: Props) {
  return (
    <nav className="glass-nav fixed bottom-4 left-3 right-3 z-40 rounded-2xl p-2 md:hidden">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                flex flex-col items-center justify-center gap-1
                rounded-xl px-2 py-2 min-w-0 flex-1
                transition
                ${active
                  ? "bg-primary-soft text-primary"
                  : "text-muted"
                }
              `}
            >
              <Icon size={19} />
              <span className="text-[9px] font-semibold">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
