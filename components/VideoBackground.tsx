"use client";

import { useRef, useEffect } from "react";

interface VideoBackgroundProps {
  src: string;
  className?: string;
  overlay?: "dark" | "darker" | "none";
}

export default function VideoBackground({
  src,
  className = "",
  overlay = "dark",
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const overlayClass =
    overlay === "darker"
      ? "bg-background/70"
      : overlay === "dark"
        ? "bg-background/50"
        : "";

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      {overlay !== "none" && (
        <div className={`absolute inset-0 ${overlayClass}`} />
      )}
    </div>
  );
}
