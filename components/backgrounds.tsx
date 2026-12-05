"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.035] mix-blend-overlay dark:opacity-[0.06]"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

export function Aurora({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden opacity-50 sm:opacity-65 dark:opacity-100", className)}>
      <div className="anim-aurora absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-brand/40 blur-[110px]" />
      <div
        className="anim-aurora absolute -top-24 left-[-12%] h-[30rem] w-[30rem] rounded-full bg-brand2/32 blur-[110px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="anim-aurora absolute top-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-brand3/25 blur-[120px]"
        style={{ animationDelay: "-11s" }}
      />
    </div>
  );
}

export function GridLines({ className }: { className?: string }) {
  return <div aria-hidden className={cn("grid-lines pointer-events-none absolute inset-0", className)} />;
}

export function Spotlight({ className }: { className?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });
  const bg = useMotionTemplate`radial-gradient(560px circle at ${x}px ${y}px, color-mix(in oklab, var(--brand) 20%, transparent), transparent 68%)`;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return <motion.div aria-hidden style={{ background: bg }} className={cn("pointer-events-none absolute inset-0", className)} />;
}

export function Meteors({ count = 14 }: { count?: number }) {
  const items = Array.from({ length: count });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((_, i) => {
        const left = (i * 37) % 100;
        const delay = (i % 7) * 0.9;
        const duration = 6 + (i % 5);
        return (
          <span
            key={i}
            className="absolute top-0 h-[2px] w-[2px] rounded-full bg-white/80 shadow-[0_0_10px_2px_rgba(255,255,255,0.45)] dark:bg-white/70"
            style={{
              left: `${left}%`,
              animation: `meteor ${duration}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
      <style>{`
        @keyframes meteor {
          0% { transform: translate3d(0,-10%,0) rotate(215deg); opacity: 0 }
          10% { opacity: 1 }
          100% { transform: translate3d(-60vw, 110vh, 0) rotate(215deg); opacity: 0 }
        }
      `}</style>
    </div>
  );
}

export function Orb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full bg-gradient-to-tr from-brand/60 via-brand2/50 to-brand3/40 blur-2xl opacity-40",
        className,
      )}
    />
  );
}

export function CursorGlowCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, color-mix(in oklab, var(--brand) 30%, transparent), transparent 70%)`;

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className={cn("group relative overflow-hidden rounded-3xl border border-line bg-surface", className)}
    >
      <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {children}
    </div>
  );
}
