// // services/businessesService.ts
// import api from "@/lib/axios"

// import {
//   CreateBusinessRequest,
//   CreateBusinessResponse,
//   UpdateBusinessRequest,
//   UpdateBusinessResponse,
// } from "@/types/businesses"


// // ======================================================
// // LOGIN USER
// // ======================================================
// // Sends login request to backend
// //
// // Backend:
// // - validates credentials
// // - creates access token
// // - creates refresh token
// // - stores cookies
// //
// // IMPORTANT:
// // Frontend DOES NOT manually store cookies.
// //
// // Browser automatically stores:
// // - HttpOnly access cookie
// // - HttpOnly refresh cookie
// // ======================================================

// export async function CreateBusiness(

//   businessData: CreateBusinessRequest

// ): Promise<CreateBusinessResponse> {

//   // SEND CREATE BUSINESS REQUEST
//   const response = await api.post<CreateBusinessResponse>(

//     "/api/businesses",

//     businessData
//   )

//   // RETURN TYPED RESPONSE
//   return response.data
// }


// //==========================================
// //update business Details
// //==========================================

// export async function updateBusiness(

//   businessId: string,
//   businessData: UpdateBusinessRequest

// ): Promise<UpdateBusinessResponse> {

//   // SEND UPDATE BUSINESS REQUEST
//   const response = await api.patch<UpdateBusinessResponse>(

//     `/api/businesses/${businessId}`,

//     businessData
//   )

//   // RETURN TYPED RESPONSE
//   return response.data
// }


import api from "@/lib/axios";

import type {
  CreateBusinessRequest,
  CreateBusinessResponse,
  UpdateBusinessRequest,
  UpdateBusinessResponse,
} from "@/types/businesses";

// ======================================================
// CREATE BUSINESS
// ======================================================

export async function createBusiness(
  businessData: CreateBusinessRequest
): Promise<CreateBusinessResponse> {
  const response = await api.post<CreateBusinessResponse>(
    "/api/businesses",
    businessData
  );

  return response.data;
}

// ======================================================
// UPDATE BUSINESS
// ======================================================

export async function updateBusiness(
  businessId: string,
  businessData: UpdateBusinessRequest
): Promise<UpdateBusinessResponse> {
  const response = await api.patch<UpdateBusinessResponse>(
    `/api/businesses/${businessId}`,
    businessData
  );

  return response.data;
}


