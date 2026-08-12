"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { SplashLogo } from "@/components/SplashLogo";

const SPLASH_SEEN_KEY = "splash-seen";
const SPLASH_DURATION_MS = 3500;
const FADE_OUT_MS = 450;
const WORD_INTERVAL_MS = 800;

/** Fixed values — identical on server & client (avoids hydration mismatch). */
const PARTICLES = [
  { id: 0, size: 2, left: 8, top: 82, duration: 3.2, delay: 0.1, hue: 190 },
  { id: 1, size: 3, left: 22, top: 91, duration: 2.8, delay: 0.4, hue: 270 },
  { id: 2, size: 1.5, left: 38, top: 88, duration: 3.6, delay: 0.2, hue: 200 },
  { id: 3, size: 2.5, left: 54, top: 94, duration: 2.5, delay: 0.6, hue: 300 },
  { id: 4, size: 2, left: 67, top: 86, duration: 3.1, delay: 0.3, hue: 185 },
  { id: 5, size: 3.5, left: 81, top: 90, duration: 2.9, delay: 0.5, hue: 260 },
  { id: 6, size: 1.8, left: 93, top: 87, duration: 3.4, delay: 0.15, hue: 195 },
  { id: 7, size: 2.2, left: 14, top: 76, duration: 3.0, delay: 0.7, hue: 280 },
  { id: 8, size: 2.8, left: 46, top: 79, duration: 2.7, delay: 0.35, hue: 210 },
  { id: 9, size: 1.6, left: 72, top: 77, duration: 3.3, delay: 0.55, hue: 290 },
  { id: 10, size: 2.4, left: 31, top: 84, duration: 2.6, delay: 0.25, hue: 175 },
  { id: 11, size: 2, left: 59, top: 81, duration: 3.5, delay: 0.45, hue: 250 },
] as const;

const ORBS = [
  { id: 0, left: 8, top: 12, size: 320, opacity: 0.35, delay: 0 },
  { id: 1, left: 62, top: 58, size: 260, opacity: 0.28, delay: 0.8 },
  { id: 2, left: 78, top: 8, size: 180, opacity: 0.22, delay: 1.4 },
] as const;

const SPLASH_EVENT = "splash-seen-change";

function subscribeSplashSeen(callback: () => void) {
  window.addEventListener(SPLASH_EVENT, callback);
  return () => window.removeEventListener(SPLASH_EVENT, callback);
}

function getSplashSeenSnapshot() {
  return sessionStorage.getItem(SPLASH_SEEN_KEY) === "1";
}

function getSplashSeenServerSnapshot() {
  return false;
}

function markSplashSeen() {
  sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
  window.dispatchEvent(new Event(SPLASH_EVENT));
}

export function SplashScreen() {
  const { content } = useLanguage();
  const words = content.splash.words;
  const alreadySeen = useSyncExternalStore(
    subscribeSplashSeen,
    getSplashSeenSnapshot,
    getSplashSeenServerSnapshot,
  );

  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordKey, setWordKey] = useState(0);

  useEffect(() => {
    if (alreadySeen || !visible) return;

    const startedAt = Date.now();

    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      setProgress(Math.min(100, (elapsed / SPLASH_DURATION_MS) * 100));
    }, 30);

    const dismissTimer = window.setTimeout(() => {
      setFading(true);
      markSplashSeen();
      window.setTimeout(() => setVisible(false), FADE_OUT_MS);
    }, SPLASH_DURATION_MS);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(dismissTimer);
    };
  }, [alreadySeen, visible]);

  useEffect(() => {
    if (alreadySeen || !visible || words.length <= 1) return;

    const rotateTimer = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % words.length);
      setWordKey((current) => current + 1);
    }, WORD_INTERVAL_MS);

    return () => window.clearInterval(rotateTimer);
  }, [alreadySeen, visible, words.length]);

  if (alreadySeen || !visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={content.splash.welcome}
      className={`splash-screen fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden font-[family-name:var(--font-poppins)] ${
        fading ? "splash-screen-exit" : "splash-screen-enter"
      }`}
    >
      <div className="splash-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="splash-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="splash-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      {ORBS.map((orb) => (
        <div
          key={orb.id}
          className="splash-orb pointer-events-none absolute rounded-full"
          style={{
            left: `${orb.left}%`,
            top: `${orb.top}%`,
            width: orb.size,
            height: orb.size,
            opacity: orb.opacity,
            animationDelay: `${orb.delay}s`,
          }}
          aria-hidden="true"
        />
      ))}

      {PARTICLES.map((particle) => (
        <div
          key={particle.id}
          className="splash-particle pointer-events-none absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            background: `hsla(${particle.hue}, 90%, 70%, 0.85)`,
            boxShadow: `0 0 ${particle.size * 3}px hsla(${particle.hue}, 90%, 60%, 0.6)`,
          }}
          aria-hidden="true"
        />
      ))}

      <div className="splash-scanline pointer-events-none absolute inset-x-0 h-px" aria-hidden="true" />

      <div className="relative z-[2] flex flex-col items-center px-6">
        <SplashLogo />

        <p className="splash-welcome mt-8 text-[11px] font-semibold uppercase tracking-[0.45em] text-cyan-200/80">
          {content.splash.welcome}
        </p>

        <div
          className="relative mt-4 flex h-12 w-full max-w-sm items-center justify-center md:h-14 md:max-w-md"
          aria-live="polite"
          aria-atomic="true"
        >
          <p key={wordKey} className="splash-word absolute text-2xl font-bold md:text-4xl">
            {words[wordIndex % words.length]}
          </p>
        </div>

        <div className="splash-progress-track mt-8 h-[3px] w-48 overflow-hidden rounded-full md:w-56">
          <div
            className="splash-progress-fill h-full rounded-full"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Loading"
          />
        </div>

        <p className="mt-4 text-[11px] font-medium tracking-wide text-slate-400/90">
          {content.splash.status}
        </p>
      </div>
    </div>
  );
}
