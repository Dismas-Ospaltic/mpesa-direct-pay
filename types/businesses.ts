// ////////////////

// //types/businesses.ts
// export interface CreateBusinessRequest {
//   businessName: string,
//   city?: string,
//   address?: string,
//   description?: string
// }

// // ======================================================
// // CREATE BUSINESS RESPONSE
// // ======================================================
// // Full API response
// // ======================================================

// export interface CreateBusinessResponse {

//   success: boolean

//   message: string

//   data:  null

//   code: number
// }






// export interface UpdateBusinessRequest {
//   businessName?: string,
//   city?: string,
//   address?: string,
//   description?: string
// }




// export interface UpdateBusinessResponse {

//   success: boolean

//   message: string

//   data: null

//   code: number
// }


import type { Business } from "@/types/auth";

// ======================================================
// CREATE BUSINESS REQUEST
// ======================================================

export interface CreateBusinessRequest {
  businessName: string;
  city?: string;
  address?: string;
  description?: string;
}

// ======================================================
// CREATE BUSINESS RESPONSE
// ======================================================

export interface CreateBusinessResponse {
  success: boolean;
  message: string;
  data: Business;
  code: number;
}

// ======================================================
// UPDATE BUSINESS REQUEST
// ======================================================

export interface UpdateBusinessRequest {
  businessName?: string;
  city?: string;
  address?: string;
  description?: string;
}

// ======================================================
// UPDATE BUSINESS RESPONSE
// ======================================================

export interface UpdateBusinessResponse {
  success: boolean;
  message: string;
  data: Business;
  code: number;
}
