"use client";
import { useEffect, useRef } from "react";

/**
 * FullParticles renders a canvas that fills the entire viewport and draws
 * small points that gently float around. It is inspired by the existing
 * ParticlesBg component but stretches to the full screen height to
 * create a subtle star‑field effect across the page. The animation
 * respects the `prefers-reduced-motion` media query and will not run
 * if the user prefers reduced motion. You can adjust the density to
 * control how many points are drawn (value between 0 and 1 recommended).
 */
export default function FullParticles({ density = 0.7 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    // Populate points based on density and canvas size
    const total = Math.floor((width * height) / 8000 * density);
    const points: { x: number; y: number; vx: number; vy: number }[] = Array.from(
      { length: total },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      })
    );
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,.35)";
      for (const p of points) {
        // update position
        p.x += p.vx;
        p.y += p.vy;
        // bounce off edges
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        // draw point
        ctx.fillRect(p.x, p.y, 1.5, 1.5);
      }
      requestAnimationFrame(draw);
    };
    draw();
    // handle resizing
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [density]);
  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen opacity-20"
    />
  );
}