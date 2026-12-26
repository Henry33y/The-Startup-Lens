"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { getCurrentUserApi } from "@/lib/api/auth";
import { createConnectionApi } from "@/lib/api/builders";

export default function ConnectButton({ username, name }: { username: string; name: string }) {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    getCurrentUserApi().then((user) => {
      if (active) setSignedIn(Boolean(user));
    });
    return () => {
      active = false;
    };
  }, []);

  if (signedIn === false) {
    return (
      <Link href="/signup" className="lens-btn lens-btn-primary group shrink-0">
        Join to connect with {name.split(" ")[0]}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    );
  }

  return (
    <span className="shrink-0">
      <button
        type="button"
        disabled={busy || sent || signedIn === null}
        onClick={async () => {
          setBusy(true);
          setError(null);
          try {
            await createConnectionApi({ toUsername: username, message: "Hello — I found your profile on The Startup Lens and would like to connect." });
            setSent(true);
          } catch {
            setError("Could not send that intro. Try again from your dashboard.");
          } finally {
            setBusy(false);
          }
        }}
        className="lens-btn lens-btn-primary group disabled:opacity-60"
      >
        {sent ? (
          <>
            Intro sent <Check className="h-3.5 w-3.5" />
          </>
        ) : (
          <>
            {busy ? "Sending…" : `Connect with ${name.split(" ")[0]}`}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </>
        )}
      </button>
      {error ? (
        <span role="alert" className="mt-2 block text-sm text-red-300">
          {error}
        </span>
      ) : null}
    </span>
  );
}
