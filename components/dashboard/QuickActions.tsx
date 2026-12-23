
import {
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
  onNavigate: (page: Page) => void;
};

const actions = [
  {
    title: "STK Push",
    description: "Request customer payment",
    icon: Smartphone,
    page: "stk",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Withdraw",
    description: "Send money via B2C",
    icon: ArrowDownToLine,
    page: "withdraw",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Transactions",
    description: "View payment history",
    icon: Receipt,
    page: "transactions",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    title: "Business",
    description: "Manage Paybill settings",
    icon: Building2,
    page: "business",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
] as const;

export default function QuickActions({
  onNavigate,
}: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {actions.map((action) => {
        const Icon = action.icon;

        return (
          <button
            key={action.title}
            onClick={() => onNavigate(action.page)}
            className="glass rounded-2xl p-4 text-left hover:-translate-y-1 transition-all duration-200"
          >
            <div className={`w-11 h-11 rounded-xl ${action.bg} ${action.color} flex items-center justify-center mb-4`}>
              <Icon size={21} />
            </div>

            <h3 className="text-sm font-bold">
              {action.title}
            </h3>

            <p className="text-[10px] text-muted mt-1">
              {action.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}
