
import {
  TrendingUp,
  ArrowUpRight,
  Wallet,
  ReceiptText,
} from "lucide-react";

import GlassCard from "../ui/GlassCard";
import { formatKES } from "@/data/mockData";

type Props = {
  collected: number;
  withdrawn: number;
  transactions: number;
};

export default function StatsCards({
  collected,
  withdrawn,
  transactions,
}: Props) {
  const stats = [
    {
      label: "Total Collected",
      value: `KES ${formatKES(collected)}`,
      icon: TrendingUp,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      trend: "+12.8%",
    },
    {
      label: "Total Withdrawn",
      value: `KES ${formatKES(withdrawn)}`,
      icon: ArrowUpRight,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      trend: "Settled",
    },
    {
      label: "Transactions",
      value: transactions.toLocaleString("en-KE"),
      icon: ReceiptText,
      color: "text-violet-500",
      bg: "bg-violet-500/10",
      trend: "All time",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <GlassCard key={item.label} className="!p-5">
            <div className="flex items-start justify-between">
              <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center`}>
                <Icon size={19} />
              </div>

              <span className="text-[10px] text-muted font-semibold">
                {item.trend}
              </span>
            </div>

            <p className="text-xs text-muted mt-5">
              {item.label}
            </p>

            <h3 className="text-xl font-extrabold mt-1 tracking-tight">
              {item.value}
            </h3>
          </GlassCard>
        );
      })}
    </div>
  );
}
