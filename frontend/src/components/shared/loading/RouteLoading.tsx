interface RouteLoadingProps {
  variant?: "overview" | "directory" | "profile" | "article";
  label?: string;
}

const CARD_PLACEHOLDERS = [0, 1, 2];

// App Router streams this fallback while a server component waits on live API
// data. Keeping one shared skeleton avoids each route inventing its own layout
// and makes navigation feel immediate instead of blank.
const RouteLoading = ({
  variant = "overview",
  label = "Loading page",
}: RouteLoadingProps) => {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      className="lens-theme-dark min-h-screen px-3 pb-3 pt-[92px] text-tsl-white sm:px-5 sm:pb-5 sm:pt-[104px]"
    >
      <span className="sr-only" role="status">
        {label}...
      </span>

      <div
        className={
          variant === "profile"
            ? "lens-panel lens-panel-dark mx-auto w-full max-w-[1400px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 xl:px-20"
            : "lens-panel lens-panel-light mx-auto w-full max-w-[1400px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 xl:px-20"
        }
      >
        <div className="animate-pulse">
          <div className="h-2.5 w-28 rounded-full bg-tsl-white/15" />
          <div className="mt-5 h-12 w-3/4 max-w-2xl rounded-2xl bg-tsl-white/10 sm:h-16" />
          <div className="mt-4 h-3 w-full max-w-xl rounded-full bg-tsl-white/[0.07]" />
          <div className="mt-2 h-3 w-2/3 max-w-md rounded-full bg-tsl-white/[0.07]" />

          {variant === "profile" && (
            <>
              <div className="mt-12 flex flex-col gap-6 border-t border-tsl-dark-grey/60 pt-10 sm:flex-row sm:items-end">
                <div className="h-28 w-28 shrink-0 rounded-[28px] bg-tsl-white/10 sm:h-36 sm:w-36" />
                <div className="flex-1 space-y-4">
                  <div className="h-10 w-2/3 max-w-md rounded-2xl bg-tsl-white/10" />
                  <div className="h-3 w-1/2 max-w-sm rounded-full bg-tsl-white/[0.07]" />
                  <div className="h-3 w-1/3 max-w-xs rounded-full bg-tsl-white/[0.07]" />
                </div>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-tsl-dark-grey/60 pt-8">
                {CARD_PLACEHOLDERS.map((item) => (
                  <div key={item}>
                    <div className="h-2.5 w-20 rounded-full bg-tsl-white/10" />
                    <div className="mt-3 h-8 w-16 rounded-xl bg-tsl-white/10" />
                  </div>
                ))}
              </div>
            </>
          )}

          {variant === "article" && (
            <>
              <div className="mt-10 aspect-[16/9] w-full rounded-[28px] bg-tsl-white/[0.06]" />
              <div className="mt-10 grid gap-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-3">
                  <div className="h-4 w-24 rounded-full bg-tsl-white/10" />
                  <div className="h-11 w-11 rounded-full bg-tsl-white/10" />
                  <div className="h-3 w-32 rounded-full bg-tsl-white/[0.07]" />
                </div>
                <div className="space-y-4 lg:col-span-9">
                  <div className="h-5 w-full rounded-full bg-tsl-white/10" />
                  <div className="h-4 w-11/12 rounded-full bg-tsl-white/[0.07]" />
                  <div className="h-4 w-full rounded-full bg-tsl-white/[0.07]" />
                  <div className="h-4 w-10/12 rounded-full bg-tsl-white/[0.07]" />
                  <div className="h-4 w-9/12 rounded-full bg-tsl-white/[0.07]" />
                </div>
              </div>
            </>
          )}

          {variant === "overview" && (
            <>
              <div className="mt-12 aspect-[16/9] w-full rounded-[28px] bg-tsl-white/[0.06]" />
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {CARD_PLACEHOLDERS.map((item) => (
                  <div
                    key={item}
                    className="h-28 rounded-[1.75rem] border border-tsl-surface-border bg-tsl-white/[0.03]"
                  />
                ))}
              </div>
            </>
          )}

          {variant === "directory" && (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-[1.75rem] border border-tsl-surface-border bg-tsl-white/[0.03]"
                >
                  <div className="aspect-[4/3] w-full bg-tsl-white/[0.06]" />
                  <div className="space-y-3 p-5">
                    <div className="h-2.5 w-20 rounded-full bg-tsl-white/10" />
                    <div className="h-5 w-4/5 rounded-full bg-tsl-white/10" />
                    <div className="h-3 w-full rounded-full bg-tsl-white/[0.07]" />
                    <div className="h-3 w-2/3 rounded-full bg-tsl-white/[0.07]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default RouteLoading;
