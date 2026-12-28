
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







////////////////

//types/auth.ts
export interface SignUpRequest {
   fullName: string,
   email: string,
  phone: string,
  password: string,
}









// ======================================================
// LOGIN REQUEST
// ======================================================
// Used when sending login credentials
// ======================================================

export interface LoginRequest {

  email: string

  password: string
}



// ======================================================
// LOGIN DATA
// ======================================================
// This represents:
// data: { ... }
// ======================================================



// ======================================================
// LOGIN RESPONSE
// ======================================================
// Full API response
// ======================================================

export interface LoginResponse {

  success: boolean

  message: string

  data:  null

  code: number
}




export interface SignupResponse {

  success: boolean

  message: string

  data: null

  code: number
}



// ======================================================
// ACCOUNT RESPONSE
// ======================================================

export interface AccountResponse {
  success: boolean;
  message: string;
  data: AccountData;
  code: number;
}

// ======================================================
// ACCOUNT DATA
// ======================================================

export interface AccountData {
  user: AccountUser;
  businesses: Business[];
}

// ======================================================
// USER
// ======================================================

export interface AccountUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
}

// ======================================================
// BUSINESS
// ======================================================

export interface Business {
  id: string;
  businessName: string;
  accountNumber: string;
  city: string;
  address: string;
  description: string;
  status: "active" | "suspended";
  createdAt: string;
  wallet: BusinessWallet;
}

// ======================================================
// BUSINESS WALLET
// ======================================================

export interface BusinessWallet {
  id: string;
  balance: number;
  currency: string;
}







//======================
//logout response
//======================

export interface LogoutResponse {

  success: boolean

  message: string

  data: null

  code: number
}





//======================
//forgot password response
//======================

export interface ForgotPasswordResponse {

  success: boolean

  message: string

  data: null

  code: number
}


export interface ForgotPasswordRequest {

  email: string

}



//==================
//Reset password response
//===================
export interface ResetPasswordResponse {

  success: boolean

  message: string

  data: null

  code: number
}



export interface ResetPasswordRequest {
      email: string
    newPassword: string
    code?: string 
   token?: string
}



