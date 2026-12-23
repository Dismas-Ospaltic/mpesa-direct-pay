
// "use client";

// import { useEffect, useState } from "react";

// import Sidebar from "./Sidebar";
// import BottomNav from "./BottomNav";
// import Topbar from "./Topbar";

// import Dashboard from "../pages/Dashboard";
// import STKPush from "../pages/STKPush";
// import Withdrawals from "../pages/Withdrawals";
// import Transactions from "../pages/Transactions";
// import BusinessProfile from "../pages/BusinessProfile";

// type Page =
//   | "dashboard"
//   | "stk"
//   | "withdraw"
//   | "transactions"
//   | "business";

// type Theme = "light" | "dark";

// export default function AppShell() {
//   const [activePage, setActivePage] =
//     useState<Page>("dashboard");

//   const [theme, setTheme] = useState<Theme>("light");

//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // Read saved theme when the application loads.
//   useEffect(() => {
//     const savedTheme = localStorage.getItem("mdp-theme");

//     const initialTheme: Theme =
//       savedTheme === "dark" || savedTheme === "light"
//         ? savedTheme
//         : window.matchMedia("(prefers-color-scheme: dark)").matches
//           ? "dark"
//           : "light";

//     setTheme(initialTheme);
//   }, []);

//   // Apply the selected theme to the document.
//   useEffect(() => {
//     document.documentElement.classList.toggle(
//       "dark",
//       theme === "dark"
//     );

//     localStorage.setItem("mdp-theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme((current) =>
//       current === "dark" ? "light" : "dark"
//     );
//   };

//   // Render the selected page.
//   const renderPage = () => {
//     switch (activePage) {
//       case "stk":
//         return <STKPush />;

//       case "withdraw":
//         return <Withdrawals />;

//       case "transactions":
//         return <Transactions />;

//       case "business":
//         return <BusinessProfile />;

//       default:
//         return <Dashboard onNavigate={setActivePage} />;
//     }
//   };

//   return (
//     <div className="min-h-screen relative">
//       {/* Ambient glass background */}
//       <div className="ambient-background">
//         <div className="ambient-orb orb-one" />
//         <div className="ambient-orb orb-two" />
//       </div>

//       {/* Floating sidebar */}
//       <Sidebar
//         activePage={activePage}
//         setActivePage={setActivePage}
//         open={sidebarOpen}
//         close={() => setSidebarOpen(false)}
//       />

//       {/* Main application content */}
//       <main className="min-h-screen md:ml-[275px] px-4 sm:px-6 lg:px-8 py-5 pb-28 md:pb-8 max-w-[1800px]">
//         <Topbar
//           theme={theme}
//           toggleTheme={toggleTheme}
//           openSidebar={() => setSidebarOpen(true)}
//         />

//         {renderPage()}
//       </main>

//       {/* Floating mobile bottom navigation */}
//       <BottomNav
//         activePage={activePage}
//         setActivePage={setActivePage}
//       />
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";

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

import {
  DemoAccount,
  BusinessProfile as Business,
} from "@/types/auth";

import { storage } from "@/lib/storage";

import {
  registerAccount,
  loginAccount,
  createSession,
  logoutAccount,
} from "@/lib/auth";

type Page =
  | "dashboard"
  | "stk"
  | "withdraw"
  | "transactions"
  | "business";

type Theme = "light" | "dark";

export default function AppShell() {
  const [initialized, setInitialized] = useState(false);

  const [account, setAccount] = useState<DemoAccount | null>(null);

  const [business, setBusiness] = useState<Business | null>(null);

  const [authenticated, setAuthenticated] = useState(false);

  const [activePage, setActivePage] =
    useState<Page>("dashboard");

  const [theme, setTheme] = useState<Theme>("light");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Restore account, business, theme and session on page reload.
  useEffect(() => {
    const savedAccount = storage.getAccount();
    const savedBusiness = storage.getBusiness();
    const savedSession = storage.getSession();
    const savedTheme = storage.getTheme();

    if (savedAccount) {
      setAccount(savedAccount);
    }

    if (
      savedBusiness &&
      savedAccount &&
      savedBusiness.accountId === savedAccount.id
    ) {
      setBusiness(savedBusiness);
    }

    if (
      savedSession?.authenticated &&
      savedAccount &&
      savedSession.accountId === savedAccount.id
    ) {
      setAuthenticated(true);
    }

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    } else {
      setTheme(
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
      );
    }

    setInitialized(true);
  }, []);

  // Apply selected theme globally.
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    if (initialized) {
      storage.saveTheme(theme);
    }
  }, [theme, initialized]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  // Register a new account and start its session.
  const handleRegister = async (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    const newAccount = await registerAccount(data);

    setAccount(newAccount);
    setBusiness(null);
    setAuthenticated(true);

    createSession(newAccount.id);
  };

  // Authenticate an existing account.
  const handleLogin = async (
    email: string,
    password: string
  ) => {
    const loggedInAccount = await loginAccount(email, password);

    setAccount(loggedInAccount);
    setBusiness(storage.getBusiness());
    setAuthenticated(true);

    createSession(loggedInAccount.id);
  };

  // Save the first business profile and finish onboarding.
  const handleBusinessComplete = (newBusiness: Business) => {
    storage.saveBusiness(newBusiness);

    setBusiness(newBusiness);
    setActivePage("dashboard");
  };

  // Sign out without deleting saved account or business information.
  const handleLogout = () => {
    logoutAccount();

    setAuthenticated(false);
    setActivePage("dashboard");
    setSidebarOpen(false);
  };

  // Avoid rendering incorrect screens before localStorage is restored.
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

  // No active session: show authentication.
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

  // First-time user without a business profile.
  if (!business || business.accountId !== account.id) {
    return (
      <BusinessOnboarding
        account={account}
        onComplete={handleBusinessComplete}
      />
    );
  }

  // Render the selected application page.
  const renderPage = () => {
    switch (activePage) {
      case "stk":
        return <STKPush />;

      case "withdraw":
        return <Withdrawals />;

      case "transactions":
        return <Transactions />;

    //   case "business":
    //     return <BusinessProfile />;
    case "business":
  return (
    <BusinessProfile
      business={business}
      account={account}
      onSave={(updatedBusiness) => {
        storage.saveBusiness(updatedBusiness);
        setBusiness(updatedBusiness);
      }}
    />
  );

      default:
        return (
          <Dashboard
            onNavigate={setActivePage}
            business={business}
          />
        );
    }
  };

  return (
    <div className="min-h-screen relative">
      <div className="ambient-background">
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
      </div>

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        open={sidebarOpen}
        close={() => setSidebarOpen(false)}
        onSignOut={handleLogout}
      />

      <main className="min-h-screen md:ml-[275px] px-4 sm:px-6 lg:px-8 py-5 pb-28 md:pb-8 max-w-[1800px]">
        <Topbar
          theme={theme}
          toggleTheme={toggleTheme}
          openSidebar={() => setSidebarOpen(true)}
          accountName={account.fullName}
        />

        {renderPage()}
      </main>

      <BottomNav
        activePage={activePage}
        setActivePage={setActivePage}
      />
    </div>
  );
}
