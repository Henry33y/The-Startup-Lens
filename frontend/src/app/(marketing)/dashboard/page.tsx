"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Flame,
  Layers,
  LogOut,
  Plus,
  Rocket,
  Send,
  User,
  Users,
} from "lucide-react";
import { getCurrentUserApi, logoutApi } from "@/lib/api/auth";
import {
  createConnectionApi,
  createJourneyApi,
  createStartupApi,
  getBuilderJourneysApi,
  getMyBuilderApi,
  getMyBuilderMatchesApi,
  listConnectionsApi,
  LOOKING_FOR_OPTIONS,
  updateMyBuilderApi,
  type BackendBuilder,
  type BackendConnection,
} from "@/lib/api/builders";
import type { Category, JourneyEntry, Stage } from "@/types";
import { cn } from "@/lib/utils";

type DashboardTab = "overview" | "profile" | "startup" | "logs";

const CATEGORIES: Category[] = [
  "AI",
  "Fintech",
  "Health",
  "Agriculture",
  "Climate",
  "EdTech",
  "E-Commerce",
];
const STAGES: Stage[] = ["Idea", "MVP", "Launched"];

export default function BuilderDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [profile, setProfile] = useState<BackendBuilder | null>(null);
  const [matches, setMatches] = useState<BackendBuilder[]>([]);
  const [connections, setConnections] = useState<BackendConnection[]>([]);
  const [logs, setLogs] = useState<JourneyEntry[]>([]);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Startup form state
  const [startupName, setStartupName] = useState("");
  const [startupTagline, setStartupTagline] = useState("");
  const [startupCategory, setStartupCategory] = useState<Category>("Fintech");
  const [startupStage, setStartupStage] = useState<Stage>("Idea");
  const [startupProblem, setStartupProblem] = useState("");
  const [startupSolution, setStartupSolution] = useState("");
  const [startupSubmitted, setStartupSubmitted] = useState(false);

  // New log form
  const [logTitle, setLogTitle] = useState("");
  const [logDescription, setLogDescription] = useState("");
  const [logType, setLogType] = useState<"milestone" | "update" | "launch">(
    "milestone"
  );

  useEffect(() => {
    let active = true;
    (async () => {
      const user = await getCurrentUserApi();
      if (!active) return;
      if (!user) {
        router.replace("/login");
        return;
      }

      const builder = await getMyBuilderApi().catch(() => null);
      if (!active) return;
      if (!builder) {
        router.replace("/onboarding");
        return;
      }

      setProfile(builder);
      setStartupName(builder.startupName || "");
      setStartupStage(builder.stage);

      const [matchedBuilders, existingConnections, builderLogs] =
        await Promise.all([
          getMyBuilderMatchesApi(),
          listConnectionsApi(),
          getBuilderJourneysApi(builder.username),
        ]);

      if (!active) return;
      setMatches(matchedBuilders);
      setConnections(existingConnections);
      setLogs(builderLogs);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [router]);

  const flashNotice = (msg: string) => {
    setErrorNotice(null);
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(null), 4000);
  };

  const flashError = (msg: string) => {
    setStatusNotice(null);
    setErrorNotice(msg);
  };

  if (loading || !profile) {
    return (
      <main className="min-h-screen bg-tsl-black-soft text-tsl-white pb-24 pt-32">
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-10 text-center font-mono text-xs uppercase tracking-widest text-tsl-grey">
            Loading builder workspace...
          </div>
        </div>
      </main>
    );
  }

  const completionChecks = [
    { label: "Profile bio & location", done: Boolean(profile.bio && profile.city) },
    {
      label: "Skills & looking-for tags",
      done: profile.skills.length > 0 && profile.lookingFor.length > 0,
    },
    {
      label: "Startup submitted",
      done: startupSubmitted || profile.startupIds.length > 0,
    },
    { label: "First build log posted", done: logs.length > 0 },
  ];
  const completionPct = Math.round(
    (completionChecks.filter((c) => c.done).length / completionChecks.length) *
      100
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await updateMyBuilderApi({
        displayName: profile.displayName,
        role: profile.role,
        bio: profile.bio,
        city: profile.city,
        country: profile.country,
        lookingFor: profile.lookingFor,
      });
      setProfile(updated);
      flashNotice("Builder profile saved.");
    } catch (err) {
      flashError(
        err instanceof Error ? err.message : "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSaveStartup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const created = await createStartupApi({
        name: startupName.trim(),
        tagline: startupTagline.trim(),
        description: `${startupProblem.trim()} — ${startupSolution.trim()}`,
        problem: startupProblem.trim(),
        solution: startupSolution.trim(),
        category: startupCategory,
        stage: startupStage,
        country: profile.country,
        city: profile.city,
        needsRightNow: profile.lookingFor,
      });
      setProfile((prev) =>
        prev
          ? { ...prev, startupIds: [...prev.startupIds, created.id] }
          : prev
      );
      setStartupSubmitted(true);
      flashNotice("Startup submitted for editorial review.");
    } catch (err) {
      flashError(
        err instanceof Error ? err.message : "Failed to submit startup."
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePostLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logTitle.trim() || !logDescription.trim()) return;
    setSaving(true);
    try {
      const entry = await createJourneyApi({
        title: logTitle.trim(),
        description: logDescription.trim(),
        type: logType,
        date: new Date().toISOString().slice(0, 10),
      });
      setLogs((prev) => [entry, ...prev]);
      setLogTitle("");
      setLogDescription("");
      flashNotice("Build log published to your timeline.");
    } catch (err) {
      flashError(
        err instanceof Error ? err.message : "Failed to publish build log."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleConnectPeer = async (username: string, name: string) => {
    try {
      const created = await createConnectionApi({
        toUsername: username,
        message: `Hey ${name}, I'm ${profile.displayName} building ${profile.startupName}. Would love to connect!`,
      });
      setConnections((prev) => [created, ...prev]);
      flashNotice(`Intro request sent to ${name}.`);
    } catch (err) {
      flashError(
        err instanceof Error ? err.message : "Could not send intro request."
      );
    }
  };

  const handleSignOut = async () => {
    await logoutApi().catch(() => undefined);
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-tsl-black-soft text-tsl-white pb-24 pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Top Workspace Header */}
        <div className="flex flex-col justify-between gap-6 rounded-[28px] border border-tsl-surface-border bg-tsl-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-tsl-surface-border">
              <Image
                src={profile.avatarUrl}
                alt={profile.displayName}
                fill
                unoptimized
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-bold uppercase tracking-tight text-tsl-white">
                  {profile.displayName}
                </h1>
                <span className="rounded-full bg-tsl-blue/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-tsl-blue">
                  {profile.stage}
                </span>
              </div>
              <p className="font-mono text-xs text-tsl-grey">
                @{profile.username} &middot; {profile.city || profile.country},{" "}
                {profile.country}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/builders"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-tsl-surface-border px-4 py-2 font-mono text-xs uppercase text-tsl-white hover:border-tsl-blue hover:text-tsl-blue"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Browse Builders</span>
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-tsl-surface-border px-4 py-2 font-mono text-xs uppercase text-tsl-grey hover:border-red-400 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-tsl-surface-border pb-4">
          {(
            [
              { id: "overview", label: "Overview & Peers", icon: Flame },
              { id: "profile", label: "My Profile", icon: User },
              { id: "startup", label: "My Startup", icon: Rocket },
              { id: "logs", label: `Build Logs (${logs.length})`, icon: Layers },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
                  active
                    ? "bg-tsl-blue text-tsl-black font-bold"
                    : "border border-tsl-surface-border bg-tsl-surface text-tsl-grey hover:border-tsl-blue hover:text-tsl-white"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {statusNotice && (
          <div className="mt-6 flex items-center gap-2 rounded-2xl border border-tsl-blue/40 bg-tsl-blue/10 px-4 py-3 font-mono text-xs text-tsl-blue">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusNotice}</span>
          </div>
        )}

        {errorNotice && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-red-400/50 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-300"
          >
            {errorNotice}
          </div>
        )}

        {/* TAB 1: OVERVIEW & PEER MATCHING */}
        {activeTab === "overview" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[24px] border border-tsl-surface-border bg-tsl-surface p-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs uppercase tracking-widest text-tsl-blue">
                    Builder Signal Score
                  </p>
                  <span className="font-display text-xl font-bold text-tsl-white">
                    {completionPct}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-tsl-surface-elevated">
                  <div
                    className="h-full bg-tsl-blue transition-all duration-500"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
                <ul className="mt-5 space-y-2.5">
                  {completionChecks.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center gap-2.5 text-sm text-tsl-white-soft"
                    >
                      <CheckCircle2
                        className={cn(
                          "h-4 w-4 shrink-0",
                          item.done ? "text-tsl-blue" : "text-tsl-grey/40"
                        )}
                      />
                      <span className={item.done ? "font-medium" : "text-tsl-grey"}>
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-tsl-surface-border bg-tsl-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-tsl-grey">
                    Build Logs
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-tsl-white">
                    {logs.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-tsl-surface-border bg-tsl-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-tsl-grey">
                    Connections
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-tsl-blue">
                    {connections.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-tsl-surface-border bg-tsl-surface p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-tsl-surface-border pb-4">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-tsl-blue">
                      <Users className="h-3.5 w-3.5" />
                      Recommended Peers
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold uppercase text-tsl-white">
                      Builders matching your looking-for tags
                    </h2>
                  </div>
                </div>

                {matches.length === 0 ? (
                  <p className="mt-6 font-inter text-sm text-tsl-grey">
                    No matching peers yet in the database — as more builders join
                    with overlapping tags, they will appear here.
                  </p>
                ) : (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {matches.map((builder) => {
                      const requested = connections.some(
                        (c) => c.toUsername === builder.username
                      );
                      return (
                        <div
                          key={builder.id}
                          className="flex flex-col justify-between rounded-2xl border border-tsl-surface-border bg-tsl-black-soft p-4"
                        >
                          <div>
                            <div className="flex items-center gap-3">
                              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                                <Image
                                  src={builder.avatarUrl}
                                  alt={builder.displayName}
                                  fill
                                  unoptimized
                                  sizes="40px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <Link
                                  href={`/builders/${builder.username}`}
                                  className="block truncate font-display text-sm font-bold uppercase text-tsl-white hover:text-tsl-blue"
                                >
                                  {builder.displayName}
                                </Link>
                                <p className="truncate font-mono text-[10px] text-tsl-grey">
                                  {builder.startupName} &middot;{" "}
                                  {builder.city || builder.country}
                                </p>
                              </div>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {builder.lookingFor.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-tsl-blue/10 px-2.5 py-0.5 font-mono text-[10px] text-tsl-blue"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-tsl-surface-border pt-3">
                            <Link
                              href={`/builders/${builder.username}`}
                              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-tsl-grey hover:text-tsl-blue"
                            >
                              <span>View</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>

                            <button
                              type="button"
                              disabled={requested}
                              onClick={() =>
                                handleConnectPeer(
                                  builder.username,
                                  builder.displayName
                                )
                              }
                              className={cn(
                                "inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase transition-colors",
                                requested
                                  ? "bg-tsl-surface-elevated text-tsl-grey"
                                  : "bg-tsl-blue text-tsl-black hover:opacity-90"
                              )}
                            >
                              <Send className="h-3 w-3" />
                              <span>{requested ? "Intro Sent" : "Connect"}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MY PROFILE */}
        {activeTab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-8 max-w-3xl space-y-5 rounded-[24px] border border-tsl-surface-border bg-tsl-surface p-7 sm:p-9"
          >
            <h2 className="font-display text-xl font-bold uppercase text-tsl-white">
              Update Builder Profile
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="dash-field-1" className="font-mono text-xs uppercase text-tsl-grey">
                  Display Name
                </label>
                <input
                  id="dash-field-1"
                  type="text"
                  value={profile.displayName}
                  onChange={(e) =>
                    setProfile({ ...profile, displayName: e.target.value })
                  }
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="dash-field-2" className="font-mono text-xs uppercase text-tsl-grey">
                  Role
                </label>
                <input
                  id="dash-field-2"
                  type="text"
                  value={profile.role}
                  onChange={(e) =>
                    setProfile({ ...profile, role: e.target.value })
                  }
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="dash-field-3" className="font-mono text-xs uppercase text-tsl-grey">
                  City
                </label>
                <input
                  id="dash-field-3"
                  type="text"
                  value={profile.city || ""}
                  onChange={(e) =>
                    setProfile({ ...profile, city: e.target.value })
                  }
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="dash-field-4" className="font-mono text-xs uppercase text-tsl-grey">
                  Country
                </label>
                <input
                  id="dash-field-4"
                  type="text"
                  value={profile.country}
                  onChange={(e) =>
                    setProfile({ ...profile, country: e.target.value })
                  }
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="dash-field-5" className="font-mono text-xs uppercase text-tsl-grey">
                Bio
              </label>
              <textarea
                  id="dash-field-5"
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
              />
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-xs uppercase text-tsl-grey">
                Looking For
              </span>
              <div className="flex flex-wrap gap-2">
                {LOOKING_FOR_OPTIONS.map((tag) => {
                  const selected = profile.lookingFor.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setProfile({
                          ...profile,
                          lookingFor: selected
                            ? profile.lookingFor.filter((t) => t !== tag)
                            : [...profile.lookingFor, tag],
                        })
                      }
                      className={cn(
                        "min-h-11 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                        selected
                          ? "bg-tsl-blue text-tsl-black font-semibold"
                          : "border border-tsl-surface-border bg-tsl-black-soft text-tsl-grey hover:border-tsl-blue"
                      )}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="min-h-11 rounded-full bg-tsl-blue px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-tsl-black transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </form>
        )}

        {/* TAB 3: MY STARTUP */}
        {activeTab === "startup" && (
          <form
            onSubmit={handleSaveStartup}
            className="mt-8 max-w-3xl space-y-5 rounded-[24px] border border-tsl-surface-border bg-tsl-surface p-7 sm:p-9"
          >
            <h2 className="font-display text-xl font-bold uppercase text-tsl-white">
              Submit Your Startup
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="dash-field-6" className="font-mono text-xs uppercase text-tsl-grey">
                  Startup Name
                </label>
                <input
                  id="dash-field-6"
                  type="text"
                  required
                  value={startupName}
                  onChange={(e) => setStartupName(e.target.value)}
                  placeholder="e.g. KudoPOS"
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="dash-field-7" className="font-mono text-xs uppercase text-tsl-grey">
                  One-Line Pitch
                </label>
                <input
                  id="dash-field-7"
                  type="text"
                  required
                  value={startupTagline}
                  onChange={(e) => setStartupTagline(e.target.value)}
                  placeholder="Offline-first POS for market traders"
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="dash-field-8" className="font-mono text-xs uppercase text-tsl-grey">
                  Sector
                </label>
                <select
                  id="dash-field-8"
                  value={startupCategory}
                  onChange={(e) =>
                    setStartupCategory(e.target.value as Category)
                  }
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="dash-field-9" className="font-mono text-xs uppercase text-tsl-grey">
                  Stage
                </label>
                <select
                  id="dash-field-9"
                  value={startupStage}
                  onChange={(e) => setStartupStage(e.target.value as Stage)}
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                >
                  {STAGES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="dash-field-10" className="font-mono text-xs uppercase text-tsl-grey">
                The Problem on the Ground
              </label>
              <textarea
                  id="dash-field-10"
                rows={3}
                required
                value={startupProblem}
                onChange={(e) => setStartupProblem(e.target.value)}
                placeholder="What everyday pain point are you solving?"
                className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="dash-field-11" className="font-mono text-xs uppercase text-tsl-grey">
                Your Solution
              </label>
              <textarea
                  id="dash-field-11"
                rows={3}
                required
                value={startupSolution}
                onChange={(e) => setStartupSolution(e.target.value)}
                placeholder="How does your product solve it?"
                className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="min-h-11 rounded-full bg-tsl-blue px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-tsl-black transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {saving ? "Submitting..." : "Submit Startup"}
            </button>
          </form>
        )}

        {/* TAB 4: BUILD LOGS */}
        {activeTab === "logs" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handlePostLog}
              className="space-y-4 rounded-[24px] border border-tsl-surface-border bg-tsl-surface p-6 lg:col-span-5"
            >
              <h2 className="font-display text-xl font-bold uppercase text-tsl-white">
                Post a Build Log
              </h2>

              <div className="space-y-1.5">
                <label className="font-mono text-xs uppercase text-tsl-grey">
                  Update Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["milestone", "update", "launch"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setLogType(t)}
                          aria-pressed={logType === t}
                      className={cn(
                        "min-h-11 rounded-xl border py-2 font-mono text-xs uppercase transition-colors",
                        logType === t
                          ? "border-tsl-blue bg-tsl-blue text-tsl-black font-bold"
                          : "border-tsl-surface-border bg-tsl-black-soft text-tsl-grey"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dash-field-13" className="font-mono text-xs uppercase text-tsl-grey">
                  Headline
                </label>
                <input
                  id="dash-field-13"
                  type="text"
                  required
                  value={logTitle}
                  onChange={(e) => setLogTitle(e.target.value)}
                  placeholder="e.g. Shipped offline sync for 20 market stalls"
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dash-field-14" className="font-mono text-xs uppercase text-tsl-grey">
                  What happened &amp; what you learned
                </label>
                <textarea
                  id="dash-field-14"
                  rows={4}
                  required
                  value={logDescription}
                  onChange={(e) => setLogDescription(e.target.value)}
                  placeholder="Share real progress, blockers, or metrics..."
                  className="min-h-11 w-full rounded-xl border border-tsl-grey/40 bg-tsl-black-soft px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:border-tsl-blue focus:outline-none focus:ring-2 focus:ring-tsl-blue/40"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-tsl-blue px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-tsl-black transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                <span>{saving ? "Posting..." : "Publish Build Log"}</span>
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {logs.length === 0 ? (
                <div className="rounded-[24px] border border-tsl-surface-border bg-tsl-surface p-10 text-center">
                  <p className="font-display text-lg font-bold uppercase text-tsl-white">
                    No build logs yet
                  </p>
                  <p className="mt-2 font-inter text-sm text-tsl-grey">
                    Post your first milestone on the left to start your living
                    build timeline.
                  </p>
                </div>
              ) : (
                logs.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-[24px] border border-tsl-surface-border bg-tsl-surface p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-tsl-blue/10 px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-tsl-blue">
                        {entry.type}
                      </span>
                      <span className="font-mono text-xs text-tsl-grey">
                        {entry.date}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold uppercase text-tsl-white">
                      {entry.title}
                    </h3>
                    <p className="mt-2 font-inter text-sm leading-relaxed text-tsl-white-soft">
                      {entry.description}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
