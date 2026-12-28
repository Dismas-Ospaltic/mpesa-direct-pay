

// //components/layout/AppShell.tsx
// "use client";

// import { useEffect, useState } from "react";

// import Sidebar from "./Sidebar";
// import BottomNav from "./BottomNav";
// import Topbar from "./Topbar";

// import AuthScreen from "../auth/AuthScreen";
// import BusinessOnboarding from "../onboarding/BusinessOnboarding";

// import Dashboard from "../pages/Dashboard";
// import STKPush from "../pages/STKPush";
// import Withdrawals from "../pages/Withdrawals";
// import Transactions from "../pages/Transactions";
// import BusinessProfile from "../pages/BusinessProfile";

// import {
//   DemoAccount,
//   BusinessProfile as Business,
// } from "@/types/auth";

// import { storage } from "@/lib/storage";

// // import {
// //   registerAccount,
// //   loginAccount,
// //   createSession,
// //   logoutAccount,
// // } from "@/lib/auth";
// // Real backend authentication services
// import {
//   createUser,
//   loginUser,
//   userProfile,
//   userLogout,
// } from "@/services/authServices";

// import axios from "axios";

// // Backend account types
// import {
//   AccountUser,
//   Business as ApiBusiness,
//   AccountResponse,
// } from "@/types/auth";


// type Page =
//   | "dashboard"
//   | "stk"
//   | "withdraw"
//   | "transactions"
//   | "business";

// type Theme = "light" | "dark";





// // ======================================================
// // API ERROR HANDLER
// // ======================================================
// // Extracts meaningful error messages from Axios responses.
// // ======================================================

// function getErrorMessage(error: unknown): string {
//   if (axios.isAxiosError(error)) {
//     return (
//       error.response?.data?.message ||
//       "Unable to complete your request. Please try again."
//     );
//   }

//   if (error instanceof Error) {
//     return error.message;
//   }

//   return "Something went wrong. Please try again.";
// }


// export default function AppShell() {
//   const [initialized, setInitialized] = useState(false);

//   // const [account, setAccount] = useState<DemoAccount | null>(null);

//   // const [business, setBusiness] = useState<Business | null>(null);

//   const [account, setAccount] = useState<AccountUser | null>(null);

// // All businesses belonging to the authenticated user.
// const [businesses, setBusinesses] = useState<ApiBusiness[]>([]);

// // Currently selected business.
// const [business, setBusiness] = useState<ApiBusiness | null>(null);

//   const [authenticated, setAuthenticated] = useState(false);

//   const [activePage, setActivePage] =
//     useState<Page>("dashboard");

//   const [theme, setTheme] = useState<Theme>("light");

//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // Restore account, business, theme and session on page reload.
//   useEffect(() => {
//     const savedAccount = storage.getAccount();
//     const savedBusiness = storage.getBusiness();
//     const savedSession = storage.getSession();
//     const savedTheme = storage.getTheme();

//     if (savedAccount) {
//       setAccount(savedAccount);
//     }

//     if (
//       savedBusiness &&
//       savedAccount &&
//       savedBusiness.accountId === savedAccount.id
//     ) {
//       setBusiness(savedBusiness);
//     }

//     if (
//       savedSession?.authenticated &&
//       savedAccount &&
//       savedSession.accountId === savedAccount.id
//     ) {
//       setAuthenticated(true);
//     }

//     if (savedTheme === "light" || savedTheme === "dark") {
//       setTheme(savedTheme);
//     } else {
//       setTheme(
//         window.matchMedia("(prefers-color-scheme: dark)").matches
//           ? "dark"
//           : "light"
//       );
//     }

//     setInitialized(true);
//   }, []);

//   // Apply selected theme globally.
//   useEffect(() => {
//     document.documentElement.classList.toggle(
//       "dark",
//       theme === "dark"
//     );

//     if (initialized) {
//       storage.saveTheme(theme);
//     }
//   }, [theme, initialized]);

//   const toggleTheme = () => {
//     setTheme((current) =>
//       current === "dark" ? "light" : "dark"
//     );
//   };

//   // // Register a new account and start its session.
//   // const handleRegister = async (data: {
//   //   fullName: string;
//   //   email: string;
//   //   phone: string;
//   //   password: string;
//   // }) => {
//   //   const newAccount = await registerAccount(data);

//   //   setAccount(newAccount);
//   //   setBusiness(null);
//   //   setAuthenticated(true);

//   //   createSession(newAccount.id);
//   // };





//   // ======================================================
// // RESTORE AUTHENTICATED SESSION
// // ======================================================

// const restoreSession = async () => {
//   try {
//     const response: AccountResponse = await userProfile();

//     if (!response.success) {
//       throw new Error("Session unavailable.");
//     }

//     const { user, businesses } = response.data;

//     setAccount(user);
//     setBusinesses(businesses);
//     setBusiness(businesses[0] ?? null);
//     setAuthenticated(true);

//   } catch {
//     setAccount(null);
//     setBusinesses([]);
//     setBusiness(null);
//     setAuthenticated(false);

//   } finally {
//     setInitialized(true);
//   }
// };


//   // ======================================================
// // REGISTER USER
// // ======================================================
// // Creates the account using the Express backend.
// // After registration, retrieve the authenticated profile.
// // ======================================================

// const handleRegister = async (data: {
//   fullName: string;
//   email: string;
//   phone: string;
//   password: string;
// }) => {
//   try {
//     const response = await createUser(data);

//     if (!response.success) {
//       throw new Error(response.message || "Registration failed.");
//     }

//     // Fetch the authenticated user's profile and businesses.
//     const profileResponse = await userProfile();

//     if (!profileResponse.success) {
//       throw new Error("Account created, but profile loading failed.");
//     }

//     const { user, businesses } = profileResponse.data;

//     setAccount(user);
//     setBusinesses(businesses);

//     // Select the first business if one already exists.
//     setBusiness(businesses[0] ?? null);

//     setAuthenticated(true);

//   } catch (error) {
//     throw new Error(getErrorMessage(error));
//   }
// };


//   // // Authenticate an existing account.
//   // const handleLogin = async (
//   //   email: string,
//   //   password: string
//   // ) => {
//   //   const loggedInAccount = await loginAccount(email, password);

//   //   setAccount(loggedInAccount);
//   //   setBusiness(storage.getBusiness());
//   //   setAuthenticated(true);

//   //   createSession(loggedInAccount.id);
//   // };

//   // Save the first business profile and finish onboarding.
//   const handleBusinessComplete = (newBusiness: Business) => {
//     storage.saveBusiness(newBusiness);

//     setBusiness(newBusiness);
//     setActivePage("dashboard");
//   };

//   // Sign out without deleting saved account or business information.
//   // const handleLogout = () => {
//   //   logoutAccount();

//   //   setAuthenticated(false);
//   //   setActivePage("dashboard");
//   //   setSidebarOpen(false);
//   // };


// // ======================================================
// // LOGOUT USER
// // ======================================================

// const handleLogout = async () => {
//   try {
//     await userLogout();
//   } catch (error) {
//     console.error("Logout request failed:", error);
//   } finally {
//     setAuthenticated(false);
//     setAccount(null);
//     setBusinesses([]);
//     setBusiness(null);
//     setActivePage("dashboard");
//     setSidebarOpen(false);
//   }
// };


//   // ======================================================
// // LOGIN USER
// // ======================================================
// // Authenticates using the backend.
// // Loads the user's profile and all associated businesses.
// // ======================================================

// const handleLogin = async (
//   email: string,
//   password: string
// ) => {
//   try {
//     const response = await loginUser({
//       email,
//       password,
//     });

//     if (!response.success) {
//       throw new Error(response.message || "Login failed.");
//     }

//     // Retrieve the authenticated user and their businesses.
//     const profileResponse = await userProfile();

//     if (!profileResponse.success) {
//       throw new Error("Unable to load your account profile.");
//     }

//     const { user, businesses } = profileResponse.data;

//     setAccount(user);
//     setBusinesses(businesses);

//     // Select the first available business.
//     setBusiness(businesses[0] ?? null);

//     setAuthenticated(true);

//   } catch (error) {
//     throw new Error(getErrorMessage(error));
//   }
// };

//   // Avoid rendering incorrect screens before localStorage is restored.
//   if (!initialized) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center mx-auto animate-pulse">
//             M
//           </div>
//           <p className="text-xs text-muted mt-3">
//             Loading M-Pesa Direct Pay...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // No active session: show authentication.
//   if (!authenticated || !account) {
//     return (
//       <AuthScreen
//         theme={theme}
//         toggleTheme={toggleTheme}
//         onRegister={handleRegister}
//         onLogin={handleLogin}
//       />
//     );
//   }

//   // First-time user without a business profile.
//   if (!business || business.accountId !== account.id) {
//     return (
//       <BusinessOnboarding
//         account={account}
//         onComplete={handleBusinessComplete}
//       />
//     );
//   }

//   // Render the selected application page.
//   const renderPage = () => {
//     switch (activePage) {
//       case "stk":
//         return <STKPush />;

//       case "withdraw":
//         return <Withdrawals />;

//       case "transactions":
//         return <Transactions />;

//     //   case "business":
//     //     return <BusinessProfile />;
//     case "business":
//   return (
//     <BusinessProfile
//       business={business}
//       account={account}
//       onSave={(updatedBusiness) => {
//         storage.saveBusiness(updatedBusiness);
//         setBusiness(updatedBusiness);
//       }}
//     />
//   );

//       default:
//         return (
//           <Dashboard
//             onNavigate={setActivePage}
//             business={business}
//           />
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen relative">
//       <div className="ambient-background">
//         <div className="ambient-orb orb-one" />
//         <div className="ambient-orb orb-two" />
//       </div>

//       <Sidebar
//         activePage={activePage}
//         setActivePage={setActivePage}
//         open={sidebarOpen}
//         close={() => setSidebarOpen(false)}
//         onSignOut={handleLogout}
//       />

//       <main className="min-h-screen md:ml-[275px] px-4 sm:px-6 lg:px-8 py-5 pb-28 md:pb-8 max-w-[1800px]">
//         <Topbar
//           theme={theme}
//           toggleTheme={toggleTheme}
//           openSidebar={() => setSidebarOpen(true)}
//           accountName={account.fullName}
//         />

//         {renderPage()}
//       </main>

//       <BottomNav
//         activePage={activePage}
//         setActivePage={setActivePage}
//       />
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";
import Topbar from "./Topbar";

import AuthScreen from "../auth/AuthScreen";
import BusinessOnboarding from "../onboarding/BusinessOnboarding";

import Dashboard from "../pages/Dashboard";
import STKPush from "../pages/STKPush";
import Withdrawals from "../pages/Withdrawals";
import Transactions from "../pages/Transactions";
import BusinessProfile from "../pages/BusinessProfile";

// ======================================================
// AUTHENTICATION SERVICES
// ======================================================

import {
  createUser,
  loginUser,
  userProfile,
  userLogout,
} from "@/services/authServices";

// ======================================================
// BACKEND TYPES
// ======================================================

import {
  AccountUser,
  Business as ApiBusiness,
} from "@/types/auth";

// ======================================================
// APPLICATION TYPES
// ======================================================

type Page =
  | "dashboard"
  | "stk"
  | "withdraw"
  | "transactions"
  | "business";

type Theme = "light" | "dark";

// ======================================================
// API ERROR HANDLER
// ======================================================
// Extracts meaningful messages from Axios/backend errors.
// ======================================================

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      "Unable to complete your request. Please try again."
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

// ======================================================
// APP SHELL
// ======================================================

export default function AppShell() {

  // ======================================================
  // APPLICATION STATE
  // ======================================================

  // Prevents rendering screens before session restoration.
  const [initialized, setInitialized] = useState(false);

  // Authenticated user returned by the backend.
  const [account, setAccount] = useState<AccountUser | null>(null);

  // All businesses belonging to the authenticated user.
  const [businesses, setBusinesses] = useState<ApiBusiness[]>([]);

  // Currently selected business.
  const [business, setBusiness] = useState<ApiBusiness | null>(null);

  // Authentication status.
  const [authenticated, setAuthenticated] = useState(false);

  // Currently active application page.
  const [activePage, setActivePage] = useState<Page>("dashboard");

  // Application theme.
  const [theme, setTheme] = useState<Theme>("light");

  // Mobile sidebar visibility.
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ======================================================
  // RESTORE THEME AND AUTHENTICATED SESSION
  // ======================================================
  // Theme is a UI preference and can be stored locally.
  //
  // Authentication is verified directly with the backend.
  // The browser automatically sends the HttpOnly cookies.
  // ======================================================

  useEffect(() => {

    const initializeApp = async () => {

      // ----------------------------------------------
      // RESTORE THEME
      // ----------------------------------------------

      const savedTheme = localStorage.getItem(
        "mpesa-direct-pay-theme"
      );

      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      } else {
        const preferredTheme = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches
          ? "dark"
          : "light";

        setTheme(preferredTheme);
      }

      // ----------------------------------------------
      // RESTORE AUTHENTICATED USER
      // ----------------------------------------------

      try {

        const response = await userProfile();

        if (!response.success) {
          throw new Error("Unable to restore session.");
        }

        const { user, businesses: userBusinesses } = response.data;

        // Restore authenticated user.
        setAccount(user);

        // Restore all businesses returned by the backend.
        setBusinesses(userBusinesses);

        // Select the first-created business.
        // The backend must return businesses ordered by created_at ASC.
        setBusiness(userBusinesses[0] ?? null);

        setAuthenticated(true);

      } catch {

        // No valid authenticated session.
        setAccount(null);
        setBusinesses([]);
        setBusiness(null);
        setAuthenticated(false);

      } finally {

        // Allow the application to render.
        setInitialized(true);
      }
    };

    initializeApp();

  }, []);

  // ======================================================
  // APPLY AND SAVE THEME
  // ======================================================

  useEffect(() => {

    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    if (initialized) {
      localStorage.setItem(
        "mpesa-direct-pay-theme",
        theme
      );
    }

  }, [theme, initialized]);

  // ======================================================
  // TOGGLE THEME
  // ======================================================

  const toggleTheme = () => {

    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );

  };

  // ======================================================
  // LOAD AUTHENTICATED USER PROFILE
  // ======================================================
  // Used after registration and login.
  //
  // The backend returns:
  // - User information
  // - All businesses belonging to that user
  // ======================================================

  const loadUserProfile = async () => {

    const response = await userProfile();

    if (!response.success) {
      throw new Error(
        response.message || "Unable to load account profile."
      );
    }

    const { user, businesses: userBusinesses } = response.data;

    setAccount(user);

    setBusinesses(userBusinesses);

    // Always select the first-created business.
    setBusiness(userBusinesses[0] ?? null);

    setAuthenticated(true);

    // Start at the dashboard after authentication.
    setActivePage("dashboard");

  };

  // ======================================================
  // REGISTER USER
  // ======================================================
  // Creates a new account through the backend.
  //
  // After successful registration:
  // - Loads the authenticated profile.
  // - Loads existing businesses, if any.
  // - Shows business onboarding if no business exists.
  // ======================================================

  const handleRegister = async (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => {

    try {

      const response = await createUser(data);

      if (!response.success) {
        throw new Error(
          response.message || "Registration failed."
        );
      }

      // Load the newly registered user's profile.
      await loadUserProfile();

    } catch (error) {

      throw new Error(getErrorMessage(error));

    }

  };

  // ======================================================
  // LOGIN USER
  // ======================================================
  // Authenticates an existing account.
  //
  // After successful login:
  // - Loads the authenticated profile.
  // - Retrieves all businesses.
  // - Selects the first-created business.
  // ======================================================

  const handleLogin = async (
    email: string,
    password: string
  ) => {

    try {

      const response = await loginUser({
        email,
        password,
      });

      if (!response.success) {
        throw new Error(
          response.message || "Login failed."
        );
      }

      // Retrieve user and business information.
      await loadUserProfile();

    } catch (error) {

      throw new Error(getErrorMessage(error));

    }

  };

  // ======================================================
  // SELECT BUSINESS
  // ======================================================
  // Changes the active business without logging out.
  // ======================================================

  const handleBusinessSelect = (businessId: string) => {

    const selectedBusiness = businesses.find(
      (item) => item.id === businessId
    );

    if (selectedBusiness) {
      setBusiness(selectedBusiness);
    }

  };


  const handleBusinessUpdate = async (
  businessId: string,
  updates: UpdateBusinessPayload
) => {
  // Call your backend update-business endpoint here.

  // After a successful response, update both:
  // setBusinesses(...)
  // setBusiness(...)
};

  // ======================================================
  // BUSINESS ONBOARDING COMPLETED
  // ======================================================
  // The onboarding component must create the business
  // through the backend and return the saved API business.
  // ======================================================

  const handleBusinessComplete = (newBusiness: ApiBusiness) => {

    setBusinesses((currentBusinesses) => {

      // Avoid adding the same business twice.
      const alreadyExists = currentBusinesses.some(
        (item) => item.id === newBusiness.id
      );

      if (alreadyExists) {
        return currentBusinesses.map((item) =>
          item.id === newBusiness.id ? newBusiness : item
        );
      }

      return [...currentBusinesses, newBusiness];

    });

    // Select the newly created business.
    setBusiness(newBusiness);

    // Continue to dashboard.
    setActivePage("dashboard");

  };

  // ======================================================
  // LOGOUT USER
  // ======================================================
  // Calls the backend logout endpoint to clear cookies.
  // ======================================================

  const handleLogout = async () => {

    try {

      await userLogout();

    } catch (error) {

      console.error(
        "Logout request failed:",
        getErrorMessage(error)
      );

    } finally {

      // Clear authenticated application state.
      setAuthenticated(false);

      setAccount(null);

      setBusinesses([]);

      setBusiness(null);

      setActivePage("dashboard");

      setSidebarOpen(false);

    }

  };

  // ======================================================
  // LOADING SCREEN
  // ======================================================
  // Wait until the backend session check completes.
  // ======================================================

  if (!initialized) {

    return (
      <div className="min-h-screen flex items-center justify-center">

        <div className="text-center">

          <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center mx-auto animate-pulse">
            M
          </div>

          <p className="text-xs text-muted mt-3">
            Loading M-Pesa Direct Pay...
          </p>

        </div>

      </div>
    );

  }

  // ======================================================
  // AUTHENTICATION SCREEN
  // ======================================================
  // Displayed when there is no valid backend session.
  // ======================================================

  if (!authenticated || !account) {

    return (
      <AuthScreen
        theme={theme}
        toggleTheme={toggleTheme}
        onRegister={handleRegister}
        onLogin={handleLogin}
      />
    );

  }

  // ======================================================
  // BUSINESS ONBOARDING
  // ======================================================
  // Displayed when an authenticated user has no businesses.
  // ======================================================

  if (businesses.length === 0 || !business) {

    return (
      <BusinessOnboarding
        account={account}
        onComplete={handleBusinessComplete}
      />
    );

  }

  // ======================================================
  // RENDER ACTIVE APPLICATION PAGE
  // ======================================================

  const renderPage = () => {

    switch (activePage) {

      // ----------------------------------------------
      // STK PUSH
      // ----------------------------------------------

      case "stk":
        return (
          <STKPush />
        );

      // ----------------------------------------------
      // WITHDRAWALS
      // ----------------------------------------------

      case "withdraw":
        return (
          <Withdrawals />
        );

      // ----------------------------------------------
      // TRANSACTIONS
      // ----------------------------------------------

      case "transactions":
        return (
          <Transactions />
        );

      // ----------------------------------------------
      // BUSINESS PROFILE
      // ----------------------------------------------

      case "business":
  return (
    <BusinessProfile
      business={business}
      businesses={businesses}
      account={account}
      onSelectBusiness={handleBusinessSelect}
      onSave={handleBusinessUpdate}
    />
  );

      // ----------------------------------------------
      // DASHBOARD
      // ----------------------------------------------

      default:
        return (
          <Dashboard
            onNavigate={setActivePage}
            business={business}
          />
        );

    }

  };

  // ======================================================
  // MAIN APPLICATION LAYOUT
  // ======================================================

  return (

    <div className="min-h-screen relative">

      {/* Ambient background effects */}
      <div className="ambient-background">

        <div className="ambient-orb orb-one" />

        <div className="ambient-orb orb-two" />

      </div>

      {/* Sidebar navigation */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        open={sidebarOpen}
        close={() => setSidebarOpen(false)}
        onSignOut={handleLogout}
      />

      {/* Main content */}
      <main className="min-h-screen md:ml-[275px] px-4 sm:px-6 lg:px-8 py-5 pb-28 md:pb-8 max-w-[1800px]">

        {/* Top navigation */}
        <Topbar
          theme={theme}
          toggleTheme={toggleTheme}
          openSidebar={() => setSidebarOpen(true)}
          accountName={account.fullName}
        />

        {/* ==========================================
            BUSINESS SELECTOR
        ========================================== */}

        {businesses.length > 1 && (

          <div className="mb-6 max-w-sm">

            <label
              htmlFor="active-business"
              className="block text-xs font-semibold text-muted mb-2"
            >
              Active Business
            </label>

            <select
              id="active-business"
              value={business.id}
              onChange={(event) =>
                handleBusinessSelect(event.target.value)
              }
              className="
                w-full h-11
                rounded-xl
                border border-[var(--border)]
                bg-[var(--input-bg)]
                text-[var(--foreground)]
                px-3
                text-sm
                outline-none
                focus:border-[var(--primary)]
                focus:ring-2
                focus:ring-[var(--primary)]/15
              "
            >

              {businesses.map((item) => (

                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.businessName}
                </option>

              ))}

            </select>

          </div>

        )}

        {/* Active application page */}
        {renderPage()}

      </main>

      {/* Mobile bottom navigation */}
      <BottomNav
        activePage={activePage}
        setActivePage={setActivePage}
      />

    </div>

  );

}
