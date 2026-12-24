"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Send, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  BackendBuilder,
  BackendConnection,
} from "@/lib/api/builders";

interface RecommendedPeersCardProps {
  matches: BackendBuilder[];
  connections: BackendConnection[];
  onConnect: (username: string, name: string) => void;
}

const MAX_VISIBLE_PEER_TAGS = 2;

// Connections are matched on username rather than builder id because the API
// stores outgoing intro requests by username, so an optimistic update can be
// reflected here without reloading the peer list.
const RecommendedPeersCard = ({
  matches,
  connections,
  onConnect,
}: RecommendedPeersCardProps) => {
  return (
    <div className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface-elevated p-6 sm:p-8">
      <div className="flex flex-col gap-3 border-b border-tsl-surface-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-tsl-blue">
            <Users className="h-3.5 w-3.5" />
            Recommended peers
          </p>
          <h2 className="mt-2 font-inter text-2xl font-semibold tracking-[-0.04em] text-tsl-white">
            Builders matching your looking-for tags
          </h2>
        </div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-tsl-grey">
          {matches.length} {matches.length === 1 ? "match" : "matches"}
        </p>
      </div>

      {matches.length === 0 && (
        <p className="mt-6 font-inter text-sm leading-relaxed text-tsl-grey">
          No matching peers yet in the database. As more builders join with
          overlapping tags, they will appear here.
        </p>
      )}

      {matches.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {matches.map((builder) => {
            // Compare by username because connections store the recipient
            // handle rather than the matched builder id.
            const requested = connections.some(
              (connection) => connection.toUsername === builder.username
            );

            return (
              <div
                key={builder.id}
                className="flex flex-col justify-between rounded-[22px] border border-tsl-surface-border bg-tsl-surface p-5 transition-colors hover:border-tsl-blue/60"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-tsl-surface-elevated">
                      <Image
                        src={builder.avatarUrl}
                        alt={builder.displayName}
                        fill
                        unoptimized
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/builders/${builder.username}`}
                        className="block truncate font-display text-sm font-bold uppercase tracking-tight text-tsl-white transition-colors hover:text-tsl-blue"
                      >
                        {builder.displayName}
                      </Link>
                      <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-tsl-grey">
                        {builder.startupName} &middot;{" "}
                        {builder.city || builder.country}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {builder.lookingFor
                      .slice(0, MAX_VISIBLE_PEER_TAGS)
                      .map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-tsl-surface-border bg-tsl-surface-elevated px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-tsl-blue"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-tsl-surface-border pt-3">
                  <Link
                    href={`/builders/${builder.username}`}
                    className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-tsl-grey transition-colors hover:text-tsl-blue"
                  >
                    <span>View</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>

                  <button
                    type="button"
                    disabled={requested}
                    onClick={() => onConnect(builder.username, builder.displayName)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors",
                      requested
                        ? "bg-tsl-surface-elevated text-tsl-grey"
                        : "bg-tsl-blue text-white hover:opacity-90"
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
  );
};

export default RecommendedPeersCard;
