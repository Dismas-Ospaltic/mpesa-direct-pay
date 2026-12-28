// services/authServices.ts
import api from "@/lib/axios"

import {
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  ForgotPasswordResponse,
  ForgotPasswordRequest,
  ResetPasswordResponse,
  ResetPasswordRequest,
  SignUpRequest,
  SignupResponse,
  AccountResponse,
  AccountData,
} from "@/types/auth"


// ======================================================
// LOGIN USER
// ======================================================
// Sends login request to backend
//
// Backend:
// - validates credentials
// - creates access token
// - creates refresh token
// - stores cookies
//
// IMPORTANT:
// Frontend DOES NOT manually store cookies.
//
// Browser automatically stores:
// - HttpOnly access cookie
// - HttpOnly refresh cookie
// ======================================================

export async function loginUser(

  loginData: LoginRequest

): Promise<LoginResponse> {

  // SEND LOGIN REQUEST
  const response = await api.post<LoginResponse>(

    "/api/auth/login",

    loginData
  )

  // RETURN TYPED RESPONSE
  return response.data
}


//==========================================
//crete admin 
//==========================================


export async function createUser(

  adminData: SignUpRequest

): Promise<SignupResponse> {

  // SEND LOGIN REQUEST
  const response = await api.post<SignupResponse>(

    "/api/auth/register",

    adminData
  )

  // RETURN TYPED RESPONSE
  return response.data
}



export async function userProfile(

): Promise<AccountResponse> {

  // SEND profile REQUEST
  const response = await api.get<AccountResponse>(

    "/api/auth/me"
  )

  // RETURN TYPED RESPONSE
  return response.data
}



// ======================================================
// GET PROFILE
// ======================================================

// export async function getProfile() {

//   const response = await api.get(

//     "/api/admin/profile"

//   )

//   return response.data
// }


export async function userLogout(

): Promise<LogoutResponse> {

  // SEND logout REQUEST
  const response = await api.post<LogoutResponse>(

    "/api/auth/logout"
  )

  // RETURN TYPED RESPONSE
  return response.data
}


//=====================
//send email for forgot password
//=====================

export async function userForgotPassword(
    forgtPasswordData: ForgotPasswordRequest
): Promise<ForgotPasswordResponse> {

  // SEND forgot password REQUEST
  const response = await api.post<ForgotPasswordResponse>(

    "/api/auth/forgot-password",
    forgtPasswordData
  )

  // RETURN TYPED RESPONSE
  return response.data
}



export async function userResetPassword(
    resetPasswordData: ResetPasswordRequest
): Promise<ResetPasswordResponse> {

  // SEND reset password REQUEST
  const response = await api.post<ResetPasswordResponse>(

    "/api/auth/reset-password",
    resetPasswordData
  )

  // RETURN TYPED RESPONSE
  return response.data
}


// export async function userResetPassword(
//     resetPasswordData: ResetPasswordRequest
// ): Promise<ResetPasswordResponse> {

//   // SEND reset password REQUEST
//   const response = await api.post<ResetPasswordResponse>(

//     "/api/admin/auth/reset-password",
//     resetPasswordData
//   )

//   // RETURN TYPED RESPONSE
//   return response.data
// }





