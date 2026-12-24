"use client";

const WORDMARK_WORDS = [
  { text: "The", outline: false },
  { text: "Startup", outline: false },
  { text: "Lens", outline: true },
];

const WORD_LETTER_GAP = 10;
const TOP_ANCHOR = "#top";

function scrollToTop() {
  document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
}

export default function InteractiveWordmark() {
  return (
    <a
      href={TOP_ANCHOR}
      aria-label="The Startup Lens. Back to top"
      onKeyDown={(event) => {
        if (event.key ===" ") {
          event.preventDefault();
          scrollToTop();
        }
      }}
      className="lens-wordmark group pointer-events-auto mx-auto flex w-fit max-w-full items-baseline justify-center overflow-hidden whitespace-nowrap px-2 font-display text-[10.5vw] font-bold leading-[0.8] tracking-[-0.05em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsl-blue/60 focus-visible:ring-offset-4 focus-visible:ring-offset-tsl-black sm:text-[12.5vw]"
    >
      {WORDMARK_WORDS.map((word, wordIndex) => (
        <span key={word.text} className="mr-[0.16em] flex items-baseline">
          {word.text.split("").map((letter, letterIndex) => (
            <span
              key={`${word.text}-${letterIndex}`}
              className={`lens-wordmark-letter ${
                word.outline
                  ? "lens-wordmark-outline opacity-60 group-hover:opacity-100 group-focus:opacity-100"
                  : "text-white/[0.08] group-hover:text-white/60 group-focus:text-white/60"
              }`}
              style={
                {
                  "--letter-order":
                    wordIndex * WORD_LETTER_GAP + letterIndex,
                } as React.CSSProperties
              }
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
      <span
        className="lens-wordmark-letter text-tsl-blue"
        style={{ "--letter-order": 30 } as React.CSSProperties}
      >
        .
      </span>
    </a>
  );
}
