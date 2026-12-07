import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { DEMO_BUILDERS } from "@/data/demo/builders";
import type { Builder, Category, Stage } from "@/types";

export const LOOKING_FOR_OPTIONS = [
  "Co-founder",
  "Feedback",
  "Beta Testers",
  "Technical Collaborator",
  "Early Users",
  "Design Partner",
] as const;

export interface BuilderWorkspaceProfile {
  uid: string;
  username: string;
  displayName: string;
  role: string;
  bio: string;
  country: string;
  city: string;
  skills: string[];
  lookingFor: string[];
  startupName: string;
  stage: Stage;
  avatarUrl: string;
  updatedAt: string;
}

export interface BuilderStartupSubmission {
  id: string;
  founderUid: string;
  name: string;
  tagline: string;
  category: Category;
  stage: Stage;
  country: string;
  city: string;
  problem: string;
  solution: string;
  needsRightNow: string[];
  status: "pending" | "published";
  updatedAt: string;
}

export interface BuilderLogEntry {
  id: string;
  builderUid: string;
  title: string;
  description: string;
  type: "milestone" | "update" | "launch";
  date: string;
  createdAt: string;
}

export interface PeerMatch {
  builder: Builder;
  score: number;
  reasons: string[];
}

const STORAGE_KEYS = {
  profile: "tsl_builder_profile",
  startup: "tsl_builder_startup",
  logs: "tsl_builder_logs",
  intros: "tsl_builder_intros",
} as const;

function isFirebaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
}

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export async function getBuilderProfileByUid(
  uid: string
): Promise<BuilderWorkspaceProfile | null> {
  if (isFirebaseConfigured() && uid !== "demo-builder") {
    try {
      const snap = await getDoc(doc(db, "builders", uid));
      if (snap.exists()) {
        return snap.data() as BuilderWorkspaceProfile;
      }
    } catch {
      // Fallback to local cache
    }
  }
  return readLocal<BuilderWorkspaceProfile | null>(STORAGE_KEYS.profile, null);
}

export async function saveBuilderProfile(
  profile: BuilderWorkspaceProfile
): Promise<void> {
  writeLocal(STORAGE_KEYS.profile, profile);
  if (isFirebaseConfigured() && profile.uid !== "demo-builder") {
    await setDoc(
      doc(db, "builders", profile.uid),
      { ...profile, updatedAt: serverTimestamp() },
      { merge: true }
    );
  }
}

export async function getBuilderStartup(
  uid: string
): Promise<BuilderStartupSubmission | null> {
  if (isFirebaseConfigured() && uid !== "demo-builder") {
    try {
      const q = query(
        collection(db, "startups"),
        where("founderUid", "==", uid)
      );
      const snap = await getDocs(q);
      if (!snap.empty) {
        const first = snap.docs[0];
        return {
          ...(first.data() as Omit<BuilderStartupSubmission, "id">),
          id: first.id,
        };
      }
    } catch {
      // Fallback to local
    }
  }
  return readLocal<BuilderStartupSubmission | null>(STORAGE_KEYS.startup, null);
}

export async function saveBuilderStartup(
  startup: BuilderStartupSubmission
): Promise<void> {
  writeLocal(STORAGE_KEYS.startup, startup);
  if (isFirebaseConfigured() && startup.founderUid !== "demo-builder") {
    await setDoc(
      doc(db, "startups", startup.id),
      { ...startup, updatedAt: serverTimestamp() },
      { merge: true }
    );
  }
}

export async function getBuilderLogs(uid: string): Promise<BuilderLogEntry[]> {
  if (isFirebaseConfigured() && uid !== "demo-builder") {
    try {
      const q = query(
        collection(db, "journeys"),
        where("builderUid", "==", uid)
      );
      const snap = await getDocs(q);
      if (!snap.empty) {
        return snap.docs.map((d) => ({
          ...(d.data() as Omit<BuilderLogEntry, "id">),
          id: d.id,
        }));
      }
    } catch {
      // Fallback to local
    }
  }
  return readLocal<BuilderLogEntry[]>(STORAGE_KEYS.logs, []);
}

export async function addBuilderLog(entry: BuilderLogEntry): Promise<void> {
  const existing = readLocal<BuilderLogEntry[]>(STORAGE_KEYS.logs, []);
  writeLocal(STORAGE_KEYS.logs, [entry, ...existing]);
  if (isFirebaseConfigured() && entry.builderUid !== "demo-builder") {
    await addDoc(collection(db, "journeys"), {
      ...entry,
      createdAt: serverTimestamp(),
    });
  }
}

export async function requestBuilderIntro(payload: {
  fromUid: string;
  fromName: string;
  toUsername: string;
  toName: string;
  message: string;
}): Promise<void> {
  const existing = readLocal<string[]>(STORAGE_KEYS.intros, []);
  if (!existing.includes(payload.toUsername)) {
    writeLocal(STORAGE_KEYS.intros, [...existing, payload.toUsername]);
  }
  if (isFirebaseConfigured() && payload.fromUid !== "demo-builder") {
    await addDoc(collection(db, "connections"), {
      ...payload,
      status: "pending",
      createdAt: serverTimestamp(),
    });
  }
}

export function getSentIntros(): string[] {
  return readLocal<string[]>(STORAGE_KEYS.intros, []);
}

export function getPeerMatches(
  profile: BuilderWorkspaceProfile,
  limit = 4
): PeerMatch[] {
  const userSkills = new Set(profile.skills.map((s) => s.toLowerCase()));
  const userCity = profile.city.trim().toLowerCase();
  const userCountry = profile.country.trim().toLowerCase();

  return DEMO_BUILDERS.filter(
    (b) => b.username.toLowerCase() !== profile.username.toLowerCase()
  )
    .map((builder) => {
      let score = 10;
      const reasons: string[] = [];

      if (userCity && builder.city?.toLowerCase() === userCity) {
        score += 35;
        reasons.push(`Same hub (${builder.city})`);
      } else if (userCountry && builder.country.toLowerCase() === userCountry) {
        score += 20;
        reasons.push(`Same country (${builder.country})`);
      }

      const sharedSkills = builder.skills.filter((s) =>
        userSkills.has(s.toLowerCase())
      );
      if (sharedSkills.length > 0) {
        score += sharedSkills.length * 15;
        reasons.push(`Shared focus: ${sharedSkills[0]}`);
      } else if (builder.skills.length > 0) {
        score += 10;
        reasons.push(`Complementary: ${builder.skills[0]}`);
      }

      if (builder.stage.toLowerCase() === profile.stage.toLowerCase()) {
        score += 15;
        reasons.push(`Same stage (${builder.stage})`);
      }

      return { builder, score, reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
