"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";

const particles = [
  { left: "8%", top: "24%", size: 2, delay: "0s", duration: "8s" },
  { left: "16%", top: "68%", size: 1, delay: "2s", duration: "11s" },
  { left: "28%", top: "18%", size: 2, delay: "4s", duration: "9s" },
  { left: "42%", top: "76%", size: 1, delay: "1s", duration: "10s" },
  { left: "55%", top: "22%", size: 2, delay: "3s", duration: "12s" },
  { left: "67%", top: "64%", size: 1, delay: "5s", duration: "9s" },
  { left: "78%", top: "30%", size: 2, delay: "2s", duration: "11s" },
  { left: "88%", top: "72%", size: 1, delay: "6s", duration: "10s" },
  { left: "94%", top: "42%", size: 2, delay: "1s", duration: "13s" },
];

export default function Home() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;

      setMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#050607] text-white">
      <style jsx global>{`
        /* =========================================================
           BACKGROUND ANIMATIONS
           ========================================================= */

        @keyframes semFadeIn {
          from {
            opacity: 0;
          }

          to {
            opacity: 0.78;
          }
        }

        @keyframes slowSemZoom {
          0%,
          100% {
            transform: scale(1.02);
          }

          50% {
            transform: scale(1.06);
          }
        }

        /* =========================================================
           SMOOTH SEM SCANNER
           ========================================================= */

        @keyframes semScanner {
          0% {
            transform: translate3d(-125%, 0, 0);
            opacity: 0;
          }

          12% {
            opacity: 0.18;
          }

          50% {
            opacity: 0.13;
          }

          88% {
            opacity: 0.08;
          }

          100% {
            transform: translate3d(125%, 0, 0);
            opacity: 0;
          }
        }

        @keyframes scanLine {
          0% {
            transform: translate3d(-125%, 0, 0);
            opacity: 0;
          }

          12% {
            opacity: 0.22;
          }

          50% {
            opacity: 0.14;
          }

          88% {
            opacity: 0.06;
          }

          100% {
            transform: translate3d(125%, 0, 0);
            opacity: 0;
          }
        }

        @keyframes scanTrace {
          0% {
            transform: translate3d(-125%, 0, 0);
            opacity: 0;
          }

          12% {
            opacity: 0.18;
          }

          50% {
            opacity: 0.11;
          }

          88% {
            opacity: 0.04;
          }

          100% {
            transform: translate3d(125%, 0, 0);
            opacity: 0;
          }
        }

        /* =========================================================
           VERY SUBTLE SEM SCAN TEXTURE
           ========================================================= */

        @keyframes scanTexture {
          0% {
            background-position: 0 0;
          }

          100% {
            background-position: 0 8px;
          }
        }

        /* =========================================================
           PARTICLES
           ========================================================= */

        @keyframes particleFloat {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.08;
          }

          50% {
            transform: translate3d(0, -18px, 0);
            opacity: 0.35;
          }
        }

        /* =========================================================
           HERO REVEAL
           ========================================================= */

        @keyframes revealUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =========================================================
           BUTTON
           ========================================================= */

        @keyframes borderPulse {
          0%,
          100% {
            box-shadow: 0 0 0 rgba(103, 232, 249, 0);
          }

          50% {
            box-shadow: 0 0 28px rgba(103, 232, 249, 0.12);
          }
        }

        /* =========================================================
           APPLY ANIMATIONS
           ========================================================= */

        .sem-background {
          animation:
            semFadeIn 2.4s ease-out forwards,
            slowSemZoom 30s linear 2.4s infinite;
          will-change: transform, opacity;
        }

        .sem-scanner {
          animation: semScanner 12s linear 3s infinite;
          will-change: transform, opacity;
        }

        .sem-scan-line {
          animation: scanLine 12s linear 3s infinite;
          will-change: transform, opacity;
        }

        .sem-scan-trace {
          animation: scanTrace 12s linear 3.15s infinite;
          will-change: transform, opacity;
        }

        .sem-scan-texture {
          animation: scanTexture 1.8s linear infinite;
        }

        .particle {
          animation: particleFloat var(--particle-duration)
            ease-in-out var(--particle-delay) infinite;
          will-change: transform, opacity;
        }

        .hero-reveal-1 {
          animation: revealUp 0.9s ease-out 0.35s both;
        }

        .hero-reveal-2 {
          animation: revealUp 0.9s ease-out 0.55s both;
        }

        .hero-reveal-3 {
          animation: revealUp 0.9s ease-out 0.75s both;
        }

        .hero-reveal-4 {
          animation: revealUp 0.9s ease-out 0.95s both;
        }

        .hero-reveal-5 {
          animation: revealUp 0.9s ease-out 1.15s both;
        }

        .analysis-button {
          animation: borderPulse 4s ease-in-out 2s infinite;
        }

        /* =========================================================
           REDUCED MOTION
           ========================================================= */

        @media (prefers-reduced-motion: reduce) {
          .sem-background,
          .sem-scanner,
          .sem-scan-line,
          .sem-scan-trace,
          .sem-scan-texture,
          .particle,
          .hero-reveal-1,
          .hero-reveal-2,
          .hero-reveal-3,
          .hero-reveal-4,
          .hero-reveal-5,
          .analysis-button {
            animation: none !important;
          }

          .sem-background {
            opacity: 0.78 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* =========================================================
          NAVIGATION
          ========================================================= */}

      <nav className="relative z-50 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Logo />

        <div className="hidden items-center gap-8 text-sm text-slate-300/70 md:flex">
          <a href="#technology" className="transition hover:text-white">
            Technology
          </a>

          <a href="#about" className="transition hover:text-white">
            About
          </a>
        </div>

        <Link
          href="/login"
          className="rounded-full border border-white/15 bg-black/30 px-5 py-2.5 text-sm font-medium backdrop-blur-xl transition hover:border-cyan-300/30 hover:bg-white/10"
        >
          Sign In
        </Link>
      </nav>

      {/* =========================================================
          HERO
          ========================================================= */}

      <section
        className="relative min-h-[calc(100vh-88px)] overflow-hidden"
        onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      >
        {/* =======================================================
            SEM BACKGROUND
            ======================================================= */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
          <div
            className="absolute -inset-6 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${mouse.x * -10}px, ${
                mouse.y * -7
              }px, 0)`,
            }}
          >
            <div
              className="sem-background absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('/sem-background.png')",
              }}
            />
          </div>

          {/* Dark cinematic grading */}
          <div className="absolute inset-0 bg-black/28" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#050607] via-transparent to-black/10" />

          <div className="absolute inset-0 bg-cyan-950/8 mix-blend-screen" />

          {/* Very subtle SEM scan texture */}
          <div
            className="sem-scan-texture absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(255,255,255,0.8) 0px, rgba(255,255,255,0.8) 1px, transparent 1px, transparent 5px)",
            }}
          />
        </div>

        {/* =======================================================
            SEM SCANNING SYSTEM
            ======================================================= */}

        {/* Wide, soft illumination */}
        <div className="sem-scanner pointer-events-none absolute inset-y-0 left-0 z-10 w-[34%] bg-gradient-to-r from-transparent via-cyan-100/[0.08] to-transparent blur-xl" />

        {/* Narrow illumination core */}
        <div className="sem-scan-line pointer-events-none absolute inset-y-0 left-0 z-10 w-[7%] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent blur-sm" />

        {/* Fine scanner line */}
        <div className="sem-scan-trace pointer-events-none absolute inset-y-0 left-0 z-10 w-px bg-cyan-100/30 shadow-[0_0_18px_rgba(207,250,254,0.22)]" />

        {/* Very faint reference line */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px bg-white/[0.035]" />

        {/* =======================================================
            FLOATING MICROSCOPIC PARTICLES
            ======================================================= */}

        <div className="pointer-events-none absolute inset-0 z-20">
          {particles.map((particle, index) => (
            <span
              key={index}
              className="particle absolute rounded-full bg-cyan-100"
              style={{
                left: particle.left,
                top: particle.top,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                opacity: 0.08,
                filter: "blur(0.5px)",
                ["--particle-delay" as string]: particle.delay,
                ["--particle-duration" as string]:
                  particle.duration,
              }}
            />
          ))}
        </div>

        {/* =======================================================
            HERO CONTENT
            ======================================================= */}

        <div className="relative z-30 mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl items-center px-6 py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="hero-reveal-1 mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-cyan-100/80 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-200" />
              AI-assisted SEM analysis
            </div>

            {/* Heading */}
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-8xl">
              <span className="hero-reveal-2 block">
                See beyond
              </span>

              <span className="hero-reveal-3 block text-white/90">
                the{" "}
                <span className="text-cyan-200">
                  microscopic.
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="hero-reveal-4 mt-8 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              MicroVision AI helps researchers analyze scanning
              electron microscopy images of composite materials
              through intelligent, AI-assisted image analysis.
            </p>

            {/* =================================================
                CTA BUTTONS
                ================================================= */}

            <div className="hero-reveal-5 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login"
                className="analysis-button group relative flex items-center justify-center gap-2 overflow-hidden rounded-full border border-cyan-100/40 bg-cyan-100 px-6 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:scale-[1.025] hover:bg-white"
              >
                <span className="absolute inset-y-0 -left-20 w-12 -skew-x-12 bg-white/70 blur-md transition-transform duration-700 group-hover:translate-x-[280px]" />

                <span className="relative">
                  Start Analysis
                </span>

                <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="#technology"
                className="flex items-center justify-center rounded-full border border-white/15 bg-black/25 px-6 py-3.5 text-sm font-medium text-white/90 backdrop-blur-xl transition hover:border-white/25 hover:bg-white/10"
              >
                Explore Platform
              </a>
            </div>

            {/* =================================================
                RESEARCH INDICATORS
                ================================================= */}

            <div className="hero-reveal-5 mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-white/45">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-cyan-200/70" />
                Research focused
              </span>

              <span className="flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-cyan-200/70" />
                AI-assisted insights
              </span>

              <span className="flex items-center gap-2">
                <ScanSearch className="h-4 w-4 text-cyan-200/70" />
                Image-based analysis
              </span>
            </div>
          </div>
        </div>

        {/* =======================================================
            SPECIMEN STATUS
            ======================================================= */}

        <div className="pointer-events-none absolute bottom-8 right-6 z-30 hidden lg:block">
          <div className="rounded-xl border border-white/15 bg-black/45 px-4 py-3 backdrop-blur-xl">
            <p className="text-[9px] uppercase tracking-[0.25em] text-white/35">
              Specimen view
            </p>

            <p className="mt-1 text-xs font-medium text-white/70">
              SEM MICROSTRUCTURE
            </p>

            <div className="mt-2 flex items-center gap-2">
              <span className="h-px w-8 bg-cyan-200/60" />

              <span className="text-[9px] uppercase tracking-widest text-cyan-100/50">
                Live visual
              </span>
            </div>
          </div>
        </div>

        {/* =======================================================
            EXPLORE INDICATOR
            ======================================================= */}

        <div className="absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-white/25 md:flex">
          <span>Explore</span>

          <span className="h-8 w-px bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* =========================================================
          TECHNOLOGY
          ========================================================= */}

      <section
        id="technology"
        className="border-t border-white/5 bg-[#080b0d] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Built for research
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              From microscopic imagery to meaningful insight.
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              A focused platform designed to make SEM image analysis
              more accessible, consistent, and efficient for
              composite-material research.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {/* IMAGE ANALYSIS */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:bg-white/[0.04]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10">
                <ScanSearch className="h-5 w-5 text-cyan-300" />
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                Image Analysis
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Upload SEM imagery and prepare it for AI-assisted
                analysis.
              </p>
            </div>

            {/* AI INSIGHTS */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:bg-white/[0.04]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10">
                <BrainCircuit className="h-5 w-5 text-cyan-300" />
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                AI Insights
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Generate preliminary material-characterization
                insights from image data.
              </p>
            </div>

            {/* RESEARCH WORKFLOW */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:bg-white/[0.04]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10">
                <ShieldCheck className="h-5 w-5 text-cyan-300" />
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                Research Workflow
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Keep analysis organized while researchers remain in
                control of interpretation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
          ========================================================= */}

      <footer
        id="about"
        className="border-t border-white/5 px-6 py-8 lg:px-10"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 MicroVision AI</p>

          <p>
            AI-assisted SEM analysis for composite materials
          </p>
        </div>
      </footer>
    </main>
  );
}