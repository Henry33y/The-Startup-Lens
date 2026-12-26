import { apiFetch } from "./client";

export interface PublicUser {
  id: string;
  email: string;
  displayName: string;
  provider: "email" | "google";
  role: "builder" | "admin";
  createdAt: string;
}

export async function signupWithEmailApi(input: {
  email: string;
  password: string;
  displayName: string;
}): Promise<PublicUser> {
  const data = await apiFetch<{ user: PublicUser }>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.user;
}

export async function loginWithEmailApi(input: {
  email: string;
  password: string;
}): Promise<PublicUser> {
  const data = await apiFetch<{ user: PublicUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.user;
}

export async function loginWithGoogleApi(idToken: string): Promise<PublicUser> {
  const data = await apiFetch<{ user: PublicUser }>("/auth/google", {
    method: "POST",
    body: JSON.stringify({ idToken }),
  });
  return data.user;
}

export async function getCurrentUserApi(): Promise<PublicUser | null> {
  try {
    const data = await apiFetch<{ user: PublicUser }>("/auth/me", {
      method: "GET",
    });
    return data.user;
  } catch {
    return null;
  }
}

export async function logoutApi(): Promise<void> {
  await apiFetch<{ loggedOut?: boolean }>("/auth/logout", {
    method: "POST",
  });
}

export async function deleteAccountApi(): Promise<void> {
  await apiFetch<{ deleted: boolean }>("/auth/me", { method: "DELETE" });
}

export const AUTH_STATE_CHANGED_EVENT = "tsl:auth-state-changed";

// The navbar lives in the root layout, so it does not remount when a page
// signs in or out. Pages emit this event after auth changes so the navbar
// refreshes its account links without waiting for a hard page reload.
export function notifyAuthStateChanged(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(AUTH_STATE_CHANGED_EVENT));
}
