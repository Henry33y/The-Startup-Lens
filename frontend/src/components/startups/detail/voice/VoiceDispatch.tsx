"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText, Pause, Play, Volume2 } from "lucide-react";
interface VoiceNoteClip {
  title: string;
  durationSeconds: number;
  durationLabel: string;
  transcriptSnippet?: string;
  spotifyEpisodeUrl?: string;
  audioUrl?: string;
}

const WAVEFORM_HEIGHTS = [
  42, 68, 88, 46, 96, 74, 54, 82, 100, 60, 44, 84, 70, 90, 50, 64, 80, 40, 94,
  72, 56, 86, 62, 76, 90, 46, 66, 82, 52,
];
const PROGRESS_STEP_MS = 250;
const PROGRESS_COMPLETE = 1;
const TONE_FREQUENCY_HZ = 220;
const TONE_GAIN = 0.015;
const BAR_DURATION_BASE_SECONDS = 0.4;
const BAR_DURATION_STEP_SECONDS = 0.1;
const BAR_DELAY_STEP_SECONDS = 0.06;
const TRANSCRIPT_DURATION_SECONDS = 0.2;

interface VoiceDispatchProps {
  clip: VoiceNoteClip;
  startupName: string;
}

function formatSeconds(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function getSpotifyEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const match = trimmed.match(/open\.spotify\.com\/(?:embed\/)?episode\/([a-zA-Z0-9]+)/);
  if (match) {
    return `https://open.spotify.com/embed/episode/${match[1]}?utm_source=generator`;
  }
  if (/^[a-zA-Z0-9]{15,}$/.test(trimmed)) {
    return `https://open.spotify.com/embed/episode/${trimmed}?utm_source=generator`;
  }
  return null;
}

export default function VoiceDispatch({
  clip,
  startupName,
}: VoiceDispatchProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const reducedMotion = useReducedMotion();

  const stopPlayback = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
      } catch {
        // The oscillator may already be stopped; cleanup must not throw.
      }
      oscillatorRef.current = null;
    }

    setIsPlaying(false);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);

      try {
        oscillatorRef.current?.stop();
        oscillatorRef.current?.disconnect();
      } catch {
        // The oscillator may already be stopped; unmount must not throw.
      }

      void audioContextRef.current?.close();
    };
  }, []);

  useEffect(() => {
    if (!isPlaying || progress < PROGRESS_COMPLETE) return;
    stopPlayback();
  }, [isPlaying, progress, stopPlayback]);

  const startTone = useCallback(() => {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtor) return;

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioCtor();
    }

    const context = audioContextRef.current;
    if (context.state === "suspended") void context.resume();

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(TONE_FREQUENCY_HZ, context.currentTime);
    gain.gain.setValueAtTime(TONE_GAIN, context.currentTime);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();

    oscillatorRef.current = oscillator;
  }, []);

  const togglePlayback = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    if (progress >= PROGRESS_COMPLETE) setProgress(0);

    startTone();
    setIsPlaying(true);

    const durationMs = clip.durationSeconds * 1000;

    intervalRef.current = setInterval(() => {
      setProgress((current) =>
        Math.min(current + PROGRESS_STEP_MS / durationMs, PROGRESS_COMPLETE)
      );
    }, PROGRESS_STEP_MS);
  };

  const currentSeconds = Math.floor(progress * clip.durationSeconds);
  const isAnimating = isPlaying && !reducedMotion;
  const spotifyEmbedUrl = getSpotifyEmbedUrl(clip.spotifyEpisodeUrl);

  return (
    <section className="border-t border-tsl-dark-grey/60 pt-12">
      <div className="rounded-[28px] border border-tsl-surface-border bg-tsl-surface-elevated p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-tsl-blue">
            <Volume2 className="h-4 w-4" />
            {spotifyEmbedUrl ? "Spotify Episode" : "Voice dispatch"}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
            {spotifyEmbedUrl
              ? clip.durationLabel
              : `${formatSeconds(currentSeconds)} / ${clip.durationLabel}`}
          </span>
        </div>

        <p className="mt-5 max-w-2xl font-inter text-lg leading-relaxed text-tsl-white">
          {clip.title}
        </p>

        {spotifyEmbedUrl ? (
          <div className="mt-6 overflow-hidden rounded-2xl">
            <iframe
              src={spotifyEmbedUrl}
              title={`${startupName} — ${clip.title}`}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-2xl border-0"
            />
          </div>
        ) : (
          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? "Pause voice dispatch" : "Play voice dispatch"}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tsl-blue text-white transition-opacity hover:opacity-90"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              )}
            </button>

            <div className="flex h-12 flex-1 items-center gap-1 overflow-hidden rounded-xl border border-tsl-surface-border bg-tsl-surface px-3">
              {WAVEFORM_HEIGHTS.map((height, index) => {
                const barProgress = index / (WAVEFORM_HEIGHTS.length - 1);
                const hasPlayed = barProgress <= progress;

                return (
                  <motion.span
                    key={index}
                    style={{ height: `${height}%` }}
                    animate={
                      isAnimating ? { scaleY: [1, 0.55, 1] } : { scaleY: 1 }
                    }
                    transition={
                      isAnimating
                        ? {
                            duration:
                              BAR_DURATION_BASE_SECONDS +
                              (index % 5) * BAR_DURATION_STEP_SECONDS,
                            delay: (index % 5) * BAR_DELAY_STEP_SECONDS,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                        : { duration: 0 }
                    }
                    className={`w-1 origin-bottom rounded-full ${
                      hasPlayed ? "bg-tsl-blue" : "bg-tsl-grey/30"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}

        {clip.transcriptSnippet && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowTranscript((current) => !current)}
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-tsl-grey transition-colors hover:text-tsl-blue"
            >
              <FileText className="h-3.5 w-3.5" />
              {showTranscript ? "Hide transcript" : "Read transcript"}
            </button>

            <AnimatePresence initial={false}>
              {showTranscript && (
                <motion.blockquote
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: TRANSCRIPT_DURATION_SECONDS }}
                  className="mt-4 overflow-hidden border-l-2 border-tsl-blue pl-5 font-inter text-sm italic leading-relaxed text-tsl-white-soft/80"
                >
                  &ldquo;{clip.transcriptSnippet}&rdquo;
                </motion.blockquote>
              )}
            </AnimatePresence>
          </div>
        )}

        <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-tsl-grey">
          {startupName} on the reality behind the build
        </p>
      </div>
    </section>
  );
}
