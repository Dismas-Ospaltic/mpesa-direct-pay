
export type DemoAccount = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
};

export type BusinessProfile = {
  id: string;
  accountId: string;
  businessName: string;
  paybillNumber: string;
  accountPrefix: string;
  category: string;
  settlementPhone: string;
  createdAt: string;
};

export type DemoSession = {
  accountId: string;
  authenticated: boolean;
  createdAt: string;
};
