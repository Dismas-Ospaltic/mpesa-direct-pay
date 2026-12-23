
// import BalanceCard from "../dashboard/BalanceCard";
// import StatsCards from "../dashboard/StatsCards";
// import QuickActions from "../dashboard/QuickActions";
// import PaymentInstructions from "../dashboard/PaymentInstructions";
// import RecentTransactions from "../dashboard/RecentTransactions";
// import SectionHeader from "../ui/SectionHeader";

// import {
//   mockBusiness,
//   mockStats,
// } from "@/data/mockData";

// type Page =
//   | "dashboard"
//   | "stk"
//   | "withdraw"
//   | "transactions"
//   | "business";

// type Props = {
//   onNavigate: (page: Page) => void;
// };

// export default function Dashboard({ onNavigate }: Props) {
//   return (
//     <div className="page-animation space-y-7">

//       {/* Main wallet balance */}
//       <BalanceCard
//         balance={mockStats.balance}
//         paybill={mockBusiness.paybill}
//         onSTK={() => onNavigate("stk")}
//         onWithdraw={() => onNavigate("withdraw")}
//       />

//       {/* Wallet statistics */}
//       <StatsCards
//         collected={mockStats.collected}
//         withdrawn={mockStats.withdrawn}
//         transactions={mockStats.transactions}
//       />

//       {/* Quick navigation */}
//       <section>
//         <SectionHeader
//           title="Quick Actions"
//           description="Manage your payment operations."
//         />

//         <QuickActions onNavigate={onNavigate} />
//       </section>

//       {/* Recent activity and payment instructions */}
//       <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
//         <div className="xl:col-span-3">
//           <RecentTransactions
//             onViewAll={() => onNavigate("transactions")}
//           />
//         </div>

//         <div className="xl:col-span-2">
//           <PaymentInstructions
//             paybill={mockBusiness.paybill}
//             prefix={mockBusiness.accountPrefix}
//           />
//         </div>
//       </div>

//     </div>
//   );
// }


import BalanceCard from "../dashboard/BalanceCard";
import StatsCards from "../dashboard/StatsCards";
import QuickActions from "../dashboard/QuickActions";
import PaymentInstructions from "../dashboard/PaymentInstructions";
import RecentTransactions from "../dashboard/RecentTransactions";
import SectionHeader from "../ui/SectionHeader";

import { mockStats } from "@/data/mockData";
import { BusinessProfile } from "@/types/auth";

type Page =
  | "dashboard"
  | "stk"
  | "withdraw"
  | "transactions"
  | "business";

type Props = {
  onNavigate: (page: Page) => void;
  business: BusinessProfile;
};

export default function Dashboard({
  onNavigate,
  business,
}: Props) {
  return (
    <div className="page-animation space-y-7">

      {/* Welcome message uses the saved business name */}
      <div>
        <h2 className="text-xl font-extrabold">
          Welcome back, {business.businessName}
        </h2>

        <p className="text-xs text-muted mt-1">
          Here's an overview of your business payments.
        </p>
      </div>

      <BalanceCard
        balance={mockStats.balance}
        paybill={business.paybillNumber}
        onSTK={() => onNavigate("stk")}
        onWithdraw={() => onNavigate("withdraw")}
      />

      <StatsCards
        collected={mockStats.collected}
        withdrawn={mockStats.withdrawn}
        transactions={mockStats.transactions}
      />

      <section>
        <SectionHeader
          title="Quick Actions"
          description="Manage your payment operations."
        />

        <QuickActions onNavigate={onNavigate} />
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        <div className="xl:col-span-3">
          <RecentTransactions
            onViewAll={() => onNavigate("transactions")}
          />
        </div>

        <div className="xl:col-span-2">
          <PaymentInstructions
            paybill={business.paybillNumber}
            prefix={business.accountPrefix}
          />
        </div>
      </div>

    </div>
  );
}
