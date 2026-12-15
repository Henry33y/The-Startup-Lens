"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { ArrowLeft, ArrowRight, CheckCircle2, Rocket, User } from "lucide-react";
import { auth } from "@/lib/firebase/config";
import {
  LOOKING_FOR_OPTIONS,
  saveBuilderProfile,
  type BuilderWorkspaceProfile,
} from "@/lib/firebase/builders";
import type { Stage } from "@/types";
import { cn } from "@/lib/utils";

const SKILL_SUGGESTIONS = [
  "Full-Stack Engineering",
  "AI / Machine Learning",
  "Product Design",
  "Hardware & IoT",
  "Fintech",
  "Growth & GTM",
  "Operations",
  "Mobile Apps",
];

const STAGES: Stage[] = ["Idea", "MVP", "Launched"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [uid, setUid] = useState("demo-builder");
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("Founder & Builder");
  const [country, setCountry] = useState("Ghana");
  const [city, setCity] = useState("Accra");
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState<string[]>(["Full-Stack Engineering"]);
  const [startupName, setStartupName] = useState("");
  const [stage, setStage] = useState<Stage>("Idea");
  const [lookingFor, setLookingFor] = useState<string[]>(["Feedback"]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
        if (user.displayName && !displayName) {
          setDisplayName(user.displayName);
          setUsername(
            user.displayName
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "_")
              .replace(/^_|_$/g, "")
          );
        }
      }
    });
    return () => unsub();
  }, [displayName]);

  const toggleItem = (
    list: string[],
    setList: (next: string[]) => void,
    item: string
  ) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);

    const cleanName = displayName.trim() || "New Builder";
    const cleanHandle =
      username.trim() ||
      cleanName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "") ||
      "builder";

    const profile: BuilderWorkspaceProfile = {
      uid,
      displayName: cleanName,
      username: cleanHandle,
      role: role.trim() || "Founder",
      bio:
        bio.trim() ||
        `Building ${startupName.trim() || "new products"} from ${city || country}.`,
      country: country.trim() || "Ghana",
      city: city.trim() || "Accra",
      skills,
      lookingFor,
      startupName: startupName.trim() || "Stealth Build",
      stage,
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
      updatedAt: new Date().toISOString(),
    };

    try {
      await saveBuilderProfile(profile);
      router.push("/dashboard");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-tsl-black-soft text-tsl-white pb-24 pt-32">
      <div className="mx-auto w-full max-w-2xl px-6 sm:px-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-tsl-blue">
              Step {step} of 2 &middot; Builder Onboarding
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-tsl-white sm:text-4xl">
              {step === 1 ? "Set up your builder profile" : "What are you building?"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2 w-8 rounded-full transition-colors",
                step === 1 ? "bg-tsl-blue" : "bg-tsl-blue/30"
              )}
            />
            <span
              className={cn(
                "h-2 w-8 rounded-full transition-colors",
                step === 2 ? "bg-tsl-blue" : "bg-tsl-surface-border"
              )}
            />
          </div>
        </div>

        <form
          onSubmit={handleFinish}
          className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-7 shadow-sm sm:p-10"
        >
          {step === 1 ? (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="ob-name"
                    className="font-mono text-xs uppercase text-tsl-grey"
                  >
                    Full Name
                  </label>
                  <input
                    id="ob-name"
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Kwame Mensah"
                    className="w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 text-sm text-tsl-white focus:border-tsl-blue focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="ob-username"
                    className="font-mono text-xs uppercase text-tsl-grey"
                  >
                    Username
                  </label>
                  <input
                    id="ob-username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="kwame_mensah"
                    className="w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 text-sm text-tsl-white focus:border-tsl-blue focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="ob-role"
                    className="font-mono text-xs uppercase text-tsl-grey"
                  >
                    Role
                  </label>
                  <input
                    id="ob-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Founder & CTO"
                    className="w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 text-sm text-tsl-white focus:border-tsl-blue focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="ob-city"
                    className="font-mono text-xs uppercase text-tsl-grey"
                  >
                    City
                  </label>
                  <input
                    id="ob-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Accra"
                    className="w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 text-sm text-tsl-white focus:border-tsl-blue focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="ob-country"
                    className="font-mono text-xs uppercase text-tsl-grey"
                  >
                    Country
                  </label>
                  <input
                    id="ob-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Ghana"
                    className="w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 text-sm text-tsl-white focus:border-tsl-blue focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ob-bio"
                  className="font-mono text-xs uppercase text-tsl-grey"
                >
                  Short Bio (1&ndash;2 sentences)
                </label>
                <textarea
                  id="ob-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="What are you building or exploring right now?"
                  className="w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 text-sm text-tsl-white focus:border-tsl-blue focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-xs uppercase text-tsl-grey">
                  Skills &amp; Focus Areas
                </span>
                <div className="flex flex-wrap gap-2">
                  {SKILL_SUGGESTIONS.map((skill) => {
                    const selected = skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleItem(skills, setSkills, skill)}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                          selected
                            ? "bg-tsl-blue text-white font-semibold"
                            : "border border-tsl-surface-border bg-tsl-black-soft text-tsl-grey hover:border-tsl-blue"
                        )}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-full bg-tsl-blue px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
                >
                  <span>Next: Your Build</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <label
                  htmlFor="ob-startup"
                  className="font-mono text-xs uppercase text-tsl-grey"
                >
                  Startup / Project Name
                </label>
                <input
                  id="ob-startup"
                  type="text"
                  value={startupName}
                  onChange={(e) => setStartupName(e.target.value)}
                  placeholder="e.g. KudoPOS (or leave blank if exploring)"
                  className="w-full rounded-xl border border-tsl-surface-border bg-tsl-black-soft px-4 py-3 text-sm text-tsl-white focus:border-tsl-blue focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-xs uppercase text-tsl-grey">
                  Current Stage
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {STAGES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStage(s)}
                      className={cn(
                        "rounded-xl border py-3 font-display text-xs font-bold uppercase tracking-wider transition-colors",
                        stage === s
                          ? "border-tsl-blue bg-tsl-blue text-white"
                          : "border-tsl-surface-border bg-tsl-black-soft text-tsl-grey hover:border-tsl-blue"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-xs uppercase text-tsl-grey">
                  What are you looking for right now? (Matches you with peers)
                </span>
                <div className="flex flex-wrap gap-2">
                  {LOOKING_FOR_OPTIONS.map((tag) => {
                    const selected = lookingFor.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          toggleItem(lookingFor, setLookingFor, tag)
                        }
                        className={cn(
                          "rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                          selected
                            ? "bg-tsl-blue text-white font-semibold"
                            : "border border-tsl-surface-border bg-tsl-black-soft text-tsl-grey hover:border-tsl-blue"
                        )}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-tsl-grey hover:text-tsl-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-tsl-blue px-7 py-3.5 font-display text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {saving ? (
                    <span>Saving...</span>
                  ) : (
                    <>
                      <Rocket className="h-4 w-4" />
                      <span>Enter Builder Dashboard</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="mt-6 flex items-center justify-center gap-6 font-mono text-[11px] text-tsl-grey">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-tsl-blue" />
            Editable anytime
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-tsl-blue" />
            Free for African builders
          </span>
        </div>
      </div>
    </main>
  );
}
