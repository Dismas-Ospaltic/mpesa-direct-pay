import axios from "axios"



// ======================================================
// API BASE URL
// ======================================================

// Automatically select the backend URL based on the environment.
const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_API_URL_PRODUCTION
    : process.env.NEXT_PUBLIC_API_URL_DEVELOPMENT;

// Ensure a backend URL is configured.
if (!API_BASE_URL) {
  throw new Error(
    `API URL is missing for NODE_ENV=${process.env.NODE_ENV}`
  );
}


// ======================================================
// CREATE AXIOS INSTANCE
// ======================================================
// We configure:
// - base URL
// - headers
// - credentials
// once globally
// ======================================================

const api = axios.create({

  // Your backend base URL
  baseURL: API_BASE_URL,

  // VERY IMPORTANT
  // Allows browser to send HttpOnly cookies
  withCredentials: true,

  // Axios will look for the 'XSRF-TOKEN' cookie 
  // and inject it into the 'X-XSRF-TOKEN' header automatically
  // xsrfCookieName: 'XSRF-TOKEN',
  // xsrfHeaderName: 'X-XSRF-TOKEN',

  // Default headers
  headers: {
    "Content-Type": "application/json",
    // ADD THIS LINE TO BYPASS NGROK WARNING
    // "ngrok-skip-browser-warning": "true",
  },
})


// ======================================================
// REQUEST INTERCEPTOR
// ======================================================
// Runs BEFORE every request.
//
// Used to:
// - attach access token
// - modify headers
// - logging
// ======================================================

api.interceptors.request.use(

  async (config) => {

    // --------------------------------------------------
    // Since your access token is stored in HttpOnly cookie,
    // browser automatically sends it.
    //
    // So:
    // NO localStorage
    // NO manual token retrieval
    // --------------------------------------------------

    return config
  },

  (error) => {
    return Promise.reject(error)
  }
)


// ======================================================
// RESPONSE INTERCEPTOR
// ======================================================
// Runs when response returns.
//
// Handles:
// - expired access token
// - refresh flow
// - retry request
// ======================================================

api.interceptors.response.use(

  // SUCCESS RESPONSE
  (response) => response,

  // ERROR RESPONSE
  async (error) => {

    // Original request that failed
    const originalRequest = error.config


    // --------------------------------------------------
    // CHECK:
    // If access token expired
    //
    // Example:
    // Backend returns 401 Unauthorized
    // --------------------------------------------------

    if (

      error.response?.status === 401 &&

      // Prevent infinite retry loop
      !originalRequest._retry

    ) {

      // Mark request as already retried
      originalRequest._retry = true

      try {

        // ==============================================
        // CALL REFRESH ENDPOINT
        // ==============================================
        //
        // Browser automatically sends refresh cookie
        //
        // Backend validates refresh token
        // then returns NEW access token cookie
        // ==============================================

        // await axios.post(
       await api.post(
         "/api/auth/refresh",
          {},
        )


        // ==============================================
        // RETRY ORIGINAL REQUEST
        // ==============================================

        return api(originalRequest)

      } catch (refreshError) {

        // ==============================================
        // REFRESH FAILED
        // ==============================================
        //
        // Means:
        // - refresh token expired
        // - revoked
        // - invalid
        //
        // Redirect user to login
        // ==============================================

        window.location.href = "/login"

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)


// EXPORT INSTANCE
export default api