
import { ArrowUpRight, ArrowDownLeft, ArrowRight } from "lucide-react";

import GlassCard from "../ui/GlassCard";
import { mockTransactions, formatKES } from "@/data/mockData";

type Props = {
  onViewAll: () => void;
};

export default function RecentTransactions({
  onViewAll,
}: Props) {
  return (
    <GlassCard>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h3 className="font-bold text-sm">
            Recent Activity
          </h3>

          <p className="text-xs text-muted mt-1">
            Your latest wallet transactions
          </p>
        </div>

        <button
          onClick={onViewAll}
          className="text-primary text-xs font-bold flex items-center gap-1"
        >
          View all <ArrowRight size={14} />
        </button>
      </div>

      <div className="space-y-1">
        {mockTransactions.slice(0, 5).map((transaction) => {
          const collection = transaction.type === "Collection";

          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-3 py-3 border-b border-[var(--border)] last:border-0"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${
                  collection
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "bg-blue-500/10 text-blue-500"
                }`}>
                  {collection
                    ? <ArrowDownLeft size={18} />
                    : <ArrowUpRight size={18} />
                  }
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">
                    {transaction.customer}
                  </p>

                  <p className="text-[10px] text-muted mt-1">
                    {transaction.reference} · {transaction.date}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className={`text-xs font-extrabold ${
                  collection ? "text-emerald-500" : "text-blue-500"
                }`}>
                  {collection ? "+" : "-"}KES {formatKES(transaction.amount)}
                </p>

                <p className={`text-[9px] mt-1 ${
                  transaction.status === "Completed"
                    ? "text-emerald-500"
                    : transaction.status === "Pending"
                      ? "text-amber-500"
                      : "text-rose-500"
                }`}>
                  {transaction.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
