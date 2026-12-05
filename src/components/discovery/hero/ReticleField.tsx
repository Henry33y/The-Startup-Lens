const RING_STROKE_WIDTH = 1;

export default function ReticleField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute left-1/2 top-1/2 h-[min(150vw,980px)] w-[min(150vw,980px)] -translate-x-1/2 -translate-y-1/2 text-tsl-dark-grey/80">
        <svg viewBox="0 0 800 800" fill="none" className="h-full w-full">
          <g className="origin-center motion-safe:animate-spin [animation-duration:120s]">
            <circle
              cx="400"
              cy="400"
              r="380"
              stroke="currentColor"
              strokeWidth={RING_STROKE_WIDTH}
              strokeDasharray="2 12"
              opacity="0.55"
            />
            <line
              x1="400"
              y1="8"
              x2="400"
              y2="92"
              stroke="currentColor"
              strokeWidth={RING_STROKE_WIDTH}
              opacity="0.8"
            />
            <line
              x1="400"
              y1="708"
              x2="400"
              y2="792"
              stroke="currentColor"
              strokeWidth={RING_STROKE_WIDTH}
              opacity="0.8"
            />
            <line
              x1="8"
              y1="400"
              x2="92"
              y2="400"
              stroke="currentColor"
              strokeWidth={RING_STROKE_WIDTH}
              opacity="0.8"
            />
            <line
              x1="708"
              y1="400"
              x2="792"
              y2="400"
              stroke="currentColor"
              strokeWidth={RING_STROKE_WIDTH}
              opacity="0.8"
            />
          </g>

          <circle
            cx="400"
            cy="400"
            r="300"
            stroke="currentColor"
            strokeWidth={RING_STROKE_WIDTH}
            opacity="0.65"
          />
          <circle
            cx="400"
            cy="400"
            r="210"
            stroke="currentColor"
            strokeWidth={RING_STROKE_WIDTH}
            strokeDasharray="1 8"
            opacity="0.5"
          />
          <circle
            cx="400"
            cy="400"
            r="120"
            stroke="currentColor"
            strokeWidth={RING_STROKE_WIDTH}
            opacity="0.4"
          />
          <circle cx="400" cy="400" r="5" className="fill-tsl-blue" />
        </svg>
      </div>
    </div>
  );
}
