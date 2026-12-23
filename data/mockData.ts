
export type Transaction = {
  id: string;
  reference: string;
  customer: string;
  phone: string;
  amount: number;
  type: "Collection" | "Withdrawal";
  status: "Completed" | "Pending" | "Failed";
  date: string;
};

export const mockBusiness = {
  name: "Jentsync Technologies",
  owner: "Dismas Wanyala",
  email: "jentsynctechnologies@gmail.com",
  phone: "0712345678",
  paybill: "4329025",
  accountPrefix: "JENT-",
  category: "SaaS & Digital Services",
  settlementPhone: "0712345678",
  apiStatus: "Demo Mode",
};

export const mockStats = {
  balance: 245680,
  collected: 482500,
  withdrawn: 236820,
  transactions: 128,
};

export const mockTransactions: Transaction[] = [
  {
    id: "TXN-001",
    reference: "JENT-001",
    customer: "Brian Mwangi",
    phone: "0712****89",
    amount: 12500,
    type: "Collection",
    status: "Completed",
    date: "23 Dec 2026, 10:42 AM",
  },
  {
    id: "TXN-002",
    reference: "JENT-002",
    customer: "Grace Wanjiku",
    phone: "0722****45",
    amount: 5000,
    type: "Collection",
    status: "Completed",
    date: "23 Dec 2026, 09:30 AM",
  },
  {
    id: "TXN-003",
    reference: "WD-001",
    customer: "Settlement",
    phone: "0712****78",
    amount: 15000,
    type: "Withdrawal",
    status: "Completed",
    date: "22 Dec 2026, 04:15 PM",
  },
  {
    id: "TXN-004",
    reference: "JENT-003",
    customer: "Peter Otieno",
    phone: "0701****32",
    amount: 8500,
    type: "Collection",
    status: "Pending",
    date: "22 Dec 2026, 02:10 PM",
  },
  {
    id: "TXN-005",
    reference: "WD-002",
    customer: "Business Settlement",
    phone: "0722****45",
    amount: 25000,
    type: "Withdrawal",
    status: "Completed",
    date: "21 Dec 2026, 11:00 AM",
  },
  {
    id: "TXN-006",
    reference: "JENT-004",
    customer: "Mary Achieng",
    phone: "0798****12",
    amount: 3200,
    type: "Collection",
    status: "Failed",
    date: "21 Dec 2026, 09:15 AM",
  },
];

export const formatKES = (amount: number) =>
  new Intl.NumberFormat("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
