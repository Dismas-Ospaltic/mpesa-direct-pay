
import {
  DemoAccount,
  DemoSession,
} from "@/types/auth";

import { storage } from "./storage";

// Convert bytes into a hexadecimal string.
function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Hash a password using SHA-256.
// This is for mock frontend authentication only.
async function hashPassword(
  password: string,
  salt: string
): Promise<string> {
  const encoded = new TextEncoder().encode(
    `${salt}:${password}`
  );

  const hash = await crypto.subtle.digest("SHA-256", encoded);

  return toHex(hash);
}

// Create a demo account.
export async function registerAccount(data: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}): Promise<DemoAccount> {
  const existing = storage.getAccount();

  if (
    existing &&
    existing.email.toLowerCase() === data.email.toLowerCase()
  ) {
    throw new Error("An account with this email already exists.");
  }

  if (existing) {
    throw new Error(
      "This demo supports one account at a time. Reset the demo before registering another."
    );
  }

  const salt = crypto.randomUUID();

  const passwordHash = await hashPassword(
    data.password,
    salt
  );

  const account: DemoAccount = {
    id: crypto.randomUUID(),
    fullName: data.fullName.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    passwordHash,
    passwordSalt: salt,
    createdAt: new Date().toISOString(),
  };

  storage.saveAccount(account);

  return account;
}

// Validate login details.
export async function loginAccount(
  email: string,
  password: string
): Promise<DemoAccount> {
  const account = storage.getAccount();

  if (!account) {
    throw new Error("No account found. Please create an account first.");
  }

  const enteredHash = await hashPassword(
    password,
    account.passwordSalt
  );

  if (
    account.email.toLowerCase() !== email.trim().toLowerCase() ||
    account.passwordHash !== enteredHash
  ) {
    throw new Error("Incorrect email or password.");
  }

  return account;
}

// Create a local demo session.
export function createSession(accountId: string): DemoSession {
  const session: DemoSession = {
    accountId,
    authenticated: true,
    createdAt: new Date().toISOString(),
  };

  storage.saveSession(session);

  return session;
}

// End the local demo session.
export function logoutAccount(): void {
  storage.clearSession();
}
