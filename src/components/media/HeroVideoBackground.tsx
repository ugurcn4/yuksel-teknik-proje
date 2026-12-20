"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";

type HeroVideoBackgroundProps = {
  src: string;
  poster: string;
  label: string;
  pauseLabel: string;
  playLabel: string;
};

export function HeroVideoBackground({ src, poster, label, pauseLabel, playLabel }: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (reduceMotion || userPaused) {
      el.pause();
      return;
    }
    el.play().catch(() => setPlaying(false));
  }, [reduceMotion, userPaused]);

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
    <>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-hero-scrim" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="on-basalt absolute left-4 bottom-4 z-20 inline-flex size-11 items-center justify-center rounded-control border border-on-basalt-muted bg-basalt text-on-basalt transition-colors duration-150 hover:border-on-basalt sm:left-6 sm:bottom-6"
      >
        {playing ? <Pause aria-hidden size={18} strokeWidth={1.5} /> : <Play aria-hidden size={18} strokeWidth={1.5} />}
      </button>
    </>
  );
}
