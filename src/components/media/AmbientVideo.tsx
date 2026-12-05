"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { cx } from "@/lib/cx";

type AmbientVideoProps = {
  src: string;
  placeholder: string;
  label: string;
  pauseLabel: string;
  playLabel: string;
  className?: string;
};

export function AmbientVideo({ src, placeholder, label, pauseLabel, playLabel, className }: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "200px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldPlay = inView && !userPaused && !reduceMotion;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !inView) return;
    if (shouldPlay) el.play().catch(() => setPlaying(false));
    else el.pause();
  }, [inView, shouldPlay]);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      setUserPaused(false);
      el.play().catch(() => setPlaying(false));
    } else {
      setUserPaused(true);
      el.pause();
    }
  };

  return (
    <div className={cx("relative overflow-hidden bg-basalt", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny blurred placeholder, not content */}
      <img src={placeholder} alt="" aria-hidden className="absolute inset-0 size-full scale-105 object-cover blur-md" />
      <video
        ref={videoRef}
        src={inView ? src : undefined}
        aria-label={label}
        muted
        loop
        playsInline
        preload={inView ? (reduceMotion ? "auto" : "metadata") : "none"}
        onLoadedData={() => setReady(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={cx(
          "absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out",
          ready ? "opacity-100" : "opacity-0",
        )}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute bottom-4 left-4 inline-flex size-11 items-center justify-center rounded-control bg-basalt text-on-basalt transition-colors duration-150 hover:bg-ink"
      >
        {playing ? <Pause aria-hidden size={18} strokeWidth={1.5} /> : <Play aria-hidden size={18} strokeWidth={1.5} />}
      </button>
    </div>
  );
}
