
"use client";

import { useMemo, useState } from "react";
import { Search, ArrowDownLeft, ArrowUpRight } from "lucide-react";

import GlassCard from "../ui/GlassCard";
import SectionHeader from "../ui/SectionHeader";
import { mockTransactions, formatKES } from "@/data/mockData";

type Filter = "All" | "Collection" | "Withdrawal";

export default function Transactions() {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");

  // Filter mock transactions according to the selected category
  // and search term.
  const filtered = useMemo(() => {
    return mockTransactions.filter((tx) => {
      const matchesType =
        filter === "All" || tx.type === filter;

      const query = search.toLowerCase();

      const matchesSearch = [
        tx.reference,
        tx.customer,
        tx.phone,
        tx.id,
      ].some((value) => value.toLowerCase().includes(query));

      return matchesType && matchesSearch;
    });
  }, [filter, search]);

  return (
    <div className="page-animation">
      <SectionHeader
        title="Transactions Ledger"
        description="All Paybill collections and B2C withdrawals."
      />

      <GlassCard>
        <div className="flex flex-col sm:flex-row gap-3 justify-between mb-6">

          <div className="flex gap-2 flex-wrap">
            {(["All", "Collection", "Withdrawal"] as Filter[]).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  filter === item
                    ? "bg-primary text-[var(--primary-text)]"
                    : "bg-primary-soft text-muted"
                }`}
              >
                {item === "Collection" ? "Collections" :
                 item === "Withdrawal" ? "Withdrawals" : item}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions..."
              className="glass-input pl-9"
            />
          </div>
        </div>

        {/* Desktop transaction table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-muted border-b border-[var(--border)]">
                <th className="py-4">Transaction</th>
                <th>Reference</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className="border-b border-[var(--border)] last:border-0 text-xs">
                  <td className="py-4 font-bold">{tx.customer}</td>
                  <td className="text-muted">{tx.reference}</td>
                  <td>{tx.type}</td>
                  <td className="font-bold">
                    KES {formatKES(tx.amount)}
                  </td>
                  <td>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      tx.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : tx.status === "Pending"
                          ? "bg-amber-500/10 text-amber-500"
                          : "bg-rose-500/10 text-rose-500"
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="text-muted whitespace-nowrap">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile transaction list */}
        <div className="md:hidden space-y-3">
          {filtered.map((tx) => (
            <div key={tx.id} className="border-b border-[var(--border)] pb-3 last:border-0">
              <div className="flex justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  {tx.type === "Collection"
                    ? <ArrowDownLeft size={17} className="text-emerald-500 shrink-0" />
                    : <ArrowUpRight size={17} className="text-blue-500 shrink-0" />
                  }

                  <div className="min-w-0">
                    <p className="font-bold text-xs truncate">{tx.customer}</p>
                    <p className="text-[10px] text-muted mt-1">{tx.reference}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-bold text-xs">
                    KES {formatKES(tx.amount)}
                  </p>
                  <p className="text-[10px] text-muted mt-1">{tx.status}</p>
                </div>
              </div>

              <p className="text-[10px] text-muted mt-2">{tx.date}</p>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center text-muted text-sm">
            No transactions found.
          </div>
        )}

        <p className="text-[10px] text-muted mt-5">
          Showing {filtered.length} transactions.
        </p>
      </GlassCard>
    </div>
  );
}
