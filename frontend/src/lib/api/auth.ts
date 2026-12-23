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
