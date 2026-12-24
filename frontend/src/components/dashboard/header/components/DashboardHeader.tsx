"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  LogOut,
  MapPin,
} from "lucide-react";
import Reveal from "@/components/shared/motion/Reveal";
import type { BackendBuilder } from "@/lib/api/builders";

interface DashboardHeaderProps {
  profile: BackendBuilder;
  onSignOutClick: () => void;
}

// The dark editorial header mirrors the public builder profile so the
// workspace feels like the editable side of the same profile page.
const DashboardHeader = ({ profile, onSignOutClick }: DashboardHeaderProps) => {
  const location = profile.city
    ? `${profile.city}, ${profile.country}`
    : profile.country;

  return (
    <Reveal>
      <header className="border-b border-tsl-dark-grey/60 pb-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[28px] bg-tsl-surface sm:h-36 sm:w-36">
              <Image
                src={profile.avatarUrl}
                alt={profile.displayName}
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 112px, 144px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-tsl-grey">
                <span className="h-1.5 w-1.5 rounded-full bg-tsl-blue" />
                Builder workspace
              </p>

              <h1 className="mt-4 font-inter text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-tsl-white">
                {profile.displayName}
              </h1>

              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-tsl-grey">
                {profile.role} <span className="text-tsl-grey/40">/</span>{" "}
                <span className="text-tsl-blue">{profile.startupName}</span>
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-tsl-blue" />
                  {location}
                </span>
                <span className="text-tsl-grey/40">/</span>
                <span>@{profile.username}</span>
                <span className="rounded-full border border-tsl-blue/30 bg-tsl-blue/10 px-2.5 py-1 text-[9px] text-tsl-blue">
                  {profile.stage}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <Link
              href={`/builders/${profile.username}`}
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-tsl-blue px-6 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-black transition-colors duration-300 hover:bg-tsl-white"
            >
              View public profile
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/builders"
              className="inline-flex items-center gap-2 rounded-full border border-tsl-dark-grey px-5 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-white-soft transition-colors duration-300 hover:border-tsl-blue/60 hover:text-tsl-blue"
            >
              <Compass className="h-3.5 w-3.5" />
              Browse builders
            </Link>

            <button
              type="button"
              onClick={onSignOutClick}
              className="inline-flex items-center gap-2 rounded-full border border-tsl-dark-grey px-5 py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-tsl-grey transition-colors duration-300 hover:border-red-400 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </header>
    </Reveal>
  );
};

export default DashboardHeader;
