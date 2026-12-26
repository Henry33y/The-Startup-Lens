"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 pt-[92px]">
      <div className="max-w-xl rounded-[2rem] bg-[#F6F1E7] px-8 py-12 text-center text-[#12202F]">
        <p className="lens-eyebrow">Something went wrong</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
          That page did not load properly.
        </h1>
        <p className="mt-3 leading-relaxed text-[#3D5064]">
          It may be a temporary connection issue. Try again, or head back home.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-full bg-[#12202F] px-6 py-3 text-sm font-semibold text-white"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full border border-[#12202F]/25 px-6 py-3 text-sm font-semibold"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
