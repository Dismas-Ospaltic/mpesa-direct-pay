
"use client";

import {
  Wallet,
  LayoutDashboard,
  Smartphone,
  ArrowDownToLine,
  Receipt,
  Building2,
  LogOut,
  X,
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
  open: boolean;
  close: () => void;
  onSignOut: () => void;
};

const navigation = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "stk", label: "STK Push", icon: Smartphone },
  { id: "withdraw", label: "Withdrawals", icon: ArrowDownToLine },
  { id: "transactions", label: "Transactions", icon: Receipt },
  { id: "business", label: "Business Profile", icon: Building2 },
] as const;

export default function Sidebar({
  activePage,
  setActivePage,
  open,
  close,
  onSignOut,
}: Props) {
  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={close}
        />
      )}

      <aside
        className={`
          desktop-sidebar glass-nav
          fixed z-50 top-5 bottom-5 left-5
          w-[245px] rounded-[28px] p-5
          flex flex-col
          transition-transform duration-300
          md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-[120%]"}
        `}
      >
        {/* Brand */}
        <div className="flex items-center justify-between mb-10 px-1">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[var(--primary)] text-[var(--primary-text)] flex items-center justify-center">
              <Wallet size={23} />
            </div>

            <div>
              <h1 className="font-extrabold text-sm tracking-tight">
                M-Pesa Direct
              </h1>
              <p className="text-[10px] text-muted font-medium">
                PAYMENTS PLATFORM
              </p>
            </div>
          </div>

          <button
            onClick={close}
            className="md:hidden text-muted"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-[10px] font-bold text-muted tracking-widest mb-3 px-3">
          WORKSPACE
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  close();
                }}
                className={`nav-link w-full ${
                  active ? "active" : ""
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="rounded-2xl p-4 bg-primary-soft border border-[var(--border)]">
            <div className="flex items-center gap-2 text-primary mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--success)]" />
              <span className="text-xs font-bold">Demo Environment</span>
            </div>

            <p className="text-[10px] text-muted leading-relaxed">
              You're currently viewing mock payment data.
            </p>
          </div>

          {/* <button className="nav-link w-full hover:text-rose-500">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button> */}

          <button
  onClick={onSignOut}
  className="nav-link w-full hover:text-rose-500"
>
  <LogOut size={18} />
  <span>Sign Out</span>
</button>
        </div>
      </aside>
    </>
  );
}
