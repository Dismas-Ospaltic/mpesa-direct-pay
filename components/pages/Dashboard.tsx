

// import BalanceCard from "../dashboard/BalanceCard";
// import StatsCards from "../dashboard/StatsCards";
// import QuickActions from "../dashboard/QuickActions";
// import PaymentInstructions from "../dashboard/PaymentInstructions";
// import RecentTransactions from "../dashboard/RecentTransactions";
// import SectionHeader from "../ui/SectionHeader";

// import { mockStats } from "@/data/mockData";
// import { BusinessProfile } from "@/types/auth";

// type Page =
//   | "dashboard"
//   | "stk"
//   | "withdraw"
//   | "transactions"
//   | "business";

// type Props = {
//   onNavigate: (page: Page) => void;
//   business: BusinessProfile;
// };

// export default function Dashboard({
//   onNavigate,
//   business,
// }: Props) {
//   return (
//     <div className="page-animation space-y-7">

//       {/* Welcome message uses the saved business name */}
//       <div>
//         <h2 className="text-xl font-extrabold">
//           Welcome back, {business.businessName}
//         </h2>

//         <p className="text-xs text-muted mt-1">
//           Here's an overview of your business payments.
//         </p>
//       </div>

//       <BalanceCard
//         balance={mockStats.balance}
//         paybill={business.paybillNumber}
//         onSTK={() => onNavigate("stk")}
//         onWithdraw={() => onNavigate("withdraw")}
//       />

//       <StatsCards
//         collected={mockStats.collected}
//         withdrawn={mockStats.withdrawn}
//         transactions={mockStats.transactions}
//       />

//       <section>
//         <SectionHeader
//           title="Quick Actions"
//           description="Manage your payment operations."
//         />

//         <QuickActions onNavigate={onNavigate} />
//       </section>

//       <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
//         <div className="xl:col-span-3">
//           <RecentTransactions
//             onViewAll={() => onNavigate("transactions")}
//           />
//         </div>

//         <div className="xl:col-span-2">
//           <PaymentInstructions
//             paybill={business.paybillNumber}
//             prefix={business.accountPrefix}
//           />
//         </div>
//       </div>

//     </div>
//   );
// }




import {
  Wallet,
  Hash,
  ArrowDownToLine,
  ArrowUpFromLine,
  Activity,
  Building2,
} from "lucide-react";

import GlassCard from "../ui/GlassCard";
import SectionHeader from "../ui/SectionHeader";
import QuickActions from "../dashboard/QuickActions";
import RecentTransactions from "../dashboard/RecentTransactions";

import type { Business } from "@/types/auth";

type Page =
  | "dashboard"
  | "stk"
  | "withdraw"
  | "transactions"
  | "business";

type Props = {
  onNavigate: (page: Page) => void;
  business: Business;
};

export default function Dashboard({
  onNavigate,
  business,
}: Props) {
  const balance = Number(business.wallet?.balance || 0);
  const currency = business.wallet?.currency || "KES";

  return (
    <div className="page-animation space-y-7">
      {/* Selected business welcome */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted mb-2">
          <Building2 size={15} />
          <span>{business.businessName}</span>
        </div>

        <h2 className="text-xl font-extrabold">
          Business Dashboard
        </h2>

        <p className="text-xs text-muted mt-1">
          Overview of your business wallet and payment operations.
        </p>
      </div>

      {/* Wallet balance */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted">
                Available Wallet Balance
              </p>

              <h2 className="text-2xl font-extrabold mt-2">
                {currency}{" "}
                {balance.toLocaleString("en-KE", {
                  minimumFractionDigits: 2,
                })}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
              <Wallet size={23} />
            </div>
          </div>

          <p className="text-[10px] text-muted mt-4">
            Balance for {business.businessName}
          </p>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-xs text-muted">
                Business Account Number
              </p>

              <h2 className="text-lg font-extrabold mt-2 break-all">
                {business.accountNumber}
              </h2>
            </div>

            <div className="w-12 h-12 shrink-0 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
              <Hash size={23} />
            </div>
          </div>

          <p className="text-[10px] text-muted mt-4">
            Your unique business payment account.
          </p>
        </GlassCard>
      </div>

      {/* Business status */}
      <GlassCard>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Activity size={20} className="text-primary" />

            <div>
              <h3 className="text-sm font-bold">
                Business Status
              </h3>

              <p className="text-xs text-muted">
                Current status of this business account.
              </p>
            </div>
          </div>

          <span
            className={`text-[10px] font-bold rounded-full px-3 py-1 ${
              business.status === "active"
                ? "bg-emerald-500/10 text-emerald-500"
                : "bg-rose-500/10 text-rose-500"
            }`}
          >
            {business.status.toUpperCase()}
          </span>
        </div>
      </GlassCard>

      {/* Quick actions */}
      <section>
        <SectionHeader
          title="Quick Actions"
          description="Manage payment operations for this business."
        />

        <QuickActions onNavigate={onNavigate} />
      </section>

      {/* Transactions */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <SectionHeader
            title="Recent Transactions"
            description="Recent activity for your business."
          />
        </div>

        <RecentTransactions
          onViewAll={() => onNavigate("transactions")}
        />
      </section>
    </div>
  );
}
