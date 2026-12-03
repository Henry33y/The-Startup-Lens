"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TICK_START_HZ = 1900;
const TICK_END_HZ = 850;
const TICK_BODY_HZ = 420;
const TICK_GAIN = 0.07;
const TICK_BODY_GAIN = 0.035;
const TICK_ATTACK_SECONDS = 0.004;
const TICK_DECAY_SECONDS = 0.045;
const TICK_STOP_SECONDS = 0.06;
const TICK_WAVE = "triangle";

export function useLensTicks() {
  const contextRef = useRef<AudioContext | null>(null);
  const enabledRef = useRef(true);
  const [enabled, setEnabled] = useState(true);

  const unlock = useCallback(() => {
    if (typeof window === "undefined") return;

    if (!contextRef.current) {
      const AudioContextConstructor =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

      if (!AudioContextConstructor) return;
      contextRef.current = new AudioContextConstructor();
    }

    if (contextRef.current.state === "suspended") {
      void contextRef.current.resume();
    }
  }, []);

  const playTick = useCallback(() => {
    const context = contextRef.current;
    if (!context || !enabledRef.current) return;
    if (context.state !== "running") return;

    const now = context.currentTime;
    const master = context.createGain();
    master.gain.setValueAtTime(TICK_GAIN, now);
    master.connect(context.destination);

    // Two short tones: a bright click plus a lower body, which reads as a
    // mechanical clock tick rather than a UI beep.
    const click = context.createOscillator();
    click.type = TICK_WAVE;
    click.frequency.setValueAtTime(TICK_START_HZ, now);
    click.frequency.exponentialRampToValueAtTime(
      TICK_END_HZ,
      now + TICK_DECAY_SECONDS
    );

    const clickGain = context.createGain();
    clickGain.gain.setValueAtTime(0.0001, now);
    clickGain.gain.exponentialRampToValueAtTime(
      1,
      now + TICK_ATTACK_SECONDS
    );
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + TICK_STOP_SECONDS);

    const body = context.createOscillator();
    body.type = "sine";
    body.frequency.setValueAtTime(TICK_BODY_HZ, now);

    const bodyGain = context.createGain();
    bodyGain.gain.setValueAtTime(TICK_BODY_GAIN, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + TICK_STOP_SECONDS);

    click.connect(clickGain).connect(master);
    body.connect(bodyGain).connect(master);

    click.start(now);
    body.start(now);
    click.stop(now + TICK_STOP_SECONDS);
    body.stop(now + TICK_STOP_SECONDS);
  }, []);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);

    if (next) {
      unlock();
      window.setTimeout(playTick, 40);
    }
  }, [playTick, unlock]);

  useEffect(() => {
    return () => {
      void contextRef.current?.close();
      contextRef.current = null;
    };
  }, []);

  return { enabled, unlock, playTick, toggle };
}
