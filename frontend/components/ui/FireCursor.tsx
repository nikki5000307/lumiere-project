"use client";

import { useEffect, useRef } from "react";

/* ────────────────────────────── Tuning knobs ──────────────────────────── */

/** Maximum number of particles alive at once. */
const MAX_PARTICLES = 120;

/** Particles spawned per animation frame while the mouse moves. */
const SPAWN_RATE = 3;

/** How many frames a particle survives (≈ seconds × 60). */
const PARTICLE_LIFETIME = 40;

/** Maximum initial upward speed (px / frame). */
const RISE_SPEED = 2.4;

/** Horizontal drift range (px / frame). */
const DRIFT = 1.2;

/** Base particle radius in CSS-px. */
const BASE_RADIUS = 4;

/** Extra random size variance in CSS-px. */
const RADIUS_VARIANCE = 3;

/** Glow blur radius multiplier (applied to shadowBlur). */
const GLOW_MULTIPLIER = 6;

/** Colour palette – sampled randomly for each particle. */
const COLORS: readonly string[] = [
  "#ff4500", // orange-red
  "#ff6a00", // deep orange
  "#ff8c00", // dark-orange
  "#ffa500", // orange
  "#ffc200", // amber
  "#ffe066", // pale-yellow
  "#ffef99", // warm-white core
];

/* ─────────────────────────── Particle type ─────────────────────────── */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

/* ──────────────────────────── Component ───────────────────────────── */

export default function FireCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    /* ── Bail out on touch-only devices or reduced-motion preference ── */
    const isTouchOnly =
      typeof window !== "undefined" &&
      "ontouchstart" in window &&
      !window.matchMedia("(pointer:fine)").matches;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouchOnly || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /* ── Resize helper (keeps canvas = viewport) ── */
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    /* ── Mouse tracking (no React state → zero re-renders) ── */
    let mouseX = -100;
    let mouseY = -100;
    let prevMouseX = -100;
    let prevMouseY = -100;
    let mouseMoving = false;
    let idleFrames = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseMoving = true;
      idleFrames = 0;
    };
    window.addEventListener("mousemove", onMouseMove);

    /* ── Particle pool ── */
    const particles: Particle[] = [];

    const spawnParticle = () => {
      if (particles.length >= MAX_PARTICLES) return;
      const angle = Math.random() * Math.PI * 2;
      const spread = Math.random() * 6;
      particles.push({
        x: mouseX + Math.cos(angle) * spread,
        y: mouseY + Math.sin(angle) * spread,
        vx: (Math.random() - 0.5) * DRIFT,
        vy: -(Math.random() * RISE_SPEED + 0.5),
        r: BASE_RADIUS + Math.random() * RADIUS_VARIANCE,
        life: PARTICLE_LIFETIME,
        maxLife: PARTICLE_LIFETIME,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    /* ── Main loop ── */
    let rafId: number;

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* Detect "mouse stopped" after a few idle frames */
      const dx = mouseX - prevMouseX;
      const dy = mouseY - prevMouseY;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
        idleFrames++;
        if (idleFrames > 4) mouseMoving = false;
      }
      prevMouseX = mouseX;
      prevMouseY = mouseY;

      /* Spawn new particles while the cursor moves */
      if (mouseMoving) {
        for (let i = 0; i < SPAWN_RATE; i++) spawnParticle();
      }

      /* Update & draw */
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life--;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const progress = 1 - p.life / p.maxLife; // 0 → 1

        /* Physics */
        p.vy -= 0.02; // gentle upward acceleration
        p.vx += (Math.random() - 0.5) * 0.15; // flicker
        p.x += p.vx;
        p.y += p.vy;

        /* Visual fade-out & shrink */
        const alpha = Math.max(0, 1 - progress * progress);
        const radius = p.r * (1 - progress * 0.6);

        /* Draw glow + core */
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = radius * GLOW_MULTIPLIER;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();

        /* Brighter white-hot centre */
        if (progress < 0.35) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = "#fff8e1";
          ctx.fill();
          ctx.restore();
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    /* ── Cleanup ── */
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
