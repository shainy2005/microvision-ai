"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BrainCircuit,
  Eye,
  EyeOff,
  Loader2,
  Microscope,
  ShieldCheck,
  LogIn,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState("");

  /* =========================================================
     MOUSE PARALLAX
     ========================================================= */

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

  /* =========================================================
     GOOGLE LOGIN
     ========================================================= */

  const handleGoogleSignIn = async () => {
    setError("");

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
    }
  };

  /* =========================================================
     EMAIL + PASSWORD LOGIN
     ========================================================= */

  const handleEmailLogin = async (event: React.FormEvent) => {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setIsLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setIsLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    window.location.href = "/dashboard";
  };

  /* =========================================================
     FORGOT PASSWORD
     ========================================================= */

  const handleForgotPassword = async () => {
    setError("");

    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    const supabase = createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      }
    );

    if (error) {
      setError(error.message);
      return;
    }

    setError(
      "If an account exists for this email, a password reset link has been sent."
    );
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050607] text-white">
      <style jsx global>{`
        /* =========================================================
           SEM BACKGROUND
           ========================================================= */

        @keyframes loginSemFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 0.72;
          }
        }

        @keyframes loginSemZoom {
          0%,
          100% {
            transform: scale(1.03);
          }

          50% {
            transform: scale(1.07);
          }
        }

        /* =========================================================
           SCANNER
           ========================================================= */

        @keyframes loginScanner {
          0% {
            transform: translate3d(-130%, 0, 0);
            opacity: 0;
          }

          12% {
            opacity: 0.16;
          }

          50% {
            opacity: 0.10;
          }

          88% {
            opacity: 0.04;
          }

          100% {
            transform: translate3d(130%, 0, 0);
            opacity: 0;
          }
        }

        @keyframes loginScanLine {
          0% {
            transform: translate3d(-130%, 0, 0);
            opacity: 0;
          }

          12% {
            opacity: 0.20;
          }

          50% {
            opacity: 0.12;
          }

          88% {
            opacity: 0.04;
          }

          100% {
            transform: translate3d(130%, 0, 0);
            opacity: 0;
          }
        }

        /* =========================================================
           PARTICLES
           ========================================================= */

        @keyframes loginParticle {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.06;
          }

          50% {
            transform: translate3d(0, -16px, 0);
            opacity: 0.28;
          }
        }

        /* =========================================================
           CONTENT REVEAL
           ========================================================= */

        @keyframes loginReveal {
          from {
            opacity: 0;
            transform: translate3d(0, 22px, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes loginRevealLeft {
          from {
            opacity: 0;
            transform: translate3d(-24px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* =========================================================
           CARD GLOW
           ========================================================= */

        @keyframes loginCardGlow {
          0%,
          100% {
            box-shadow:
              0 20px 70px rgba(0, 0, 0, 0.28),
              0 0 0 rgba(103, 232, 249, 0);
          }

          50% {
            box-shadow:
              0 24px 80px rgba(0, 0, 0, 0.34),
              0 0 32px rgba(103, 232, 249, 0.045);
          }
        }

        /* =========================================================
           ANIMATION CLASSES
           ========================================================= */

        .login-sem-background {
          animation:
            loginSemFade 1.8s ease-out forwards,
            loginSemZoom 32s ease-in-out 1.8s infinite;
          will-change: transform, opacity;
        }

        .login-scanner {
          animation: loginScanner 12s linear 2s infinite;
          will-change: transform, opacity;
        }

        .login-scan-line {
          animation: loginScanLine 12s linear 2s infinite;
          will-change: transform, opacity;
        }

        .login-particle {
          animation: loginParticle var(--login-particle-duration)
            ease-in-out var(--login-particle-delay) infinite;
          will-change: transform, opacity;
        }

        .login-reveal-left {
          animation: loginRevealLeft 0.9s ease-out 0.25s both;
        }

        .login-reveal-1 {
          animation: loginReveal 0.8s ease-out 0.15s both;
        }

        .login-reveal-2 {
          animation: loginReveal 0.8s ease-out 0.3s both;
        }

        .login-reveal-3 {
          animation: loginReveal 0.8s ease-out 0.45s both;
        }

        .login-reveal-4 {
          animation: loginReveal 0.8s ease-out 0.6s both;
        }

        .login-card {
          animation: loginCardGlow 5s ease-in-out 1.5s infinite;
        }

        /* =========================================================
           REDUCED MOTION
           ========================================================= */

        @media (prefers-reduced-motion: reduce) {
          .login-sem-background,
          .login-scanner,
          .login-scan-line,
          .login-particle,
          .login-reveal-left,
          .login-reveal-1,
          .login-reveal-2,
          .login-reveal-3,
          .login-reveal-4,
          .login-card {
            animation: none !important;
          }

          .login-sem-background {
            opacity: 0.72 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="grid min-h-screen lg:grid-cols-2">
        {/* =======================================================
            LEFT SIDE — SEM VISUAL
            ======================================================= */}

        <section className="relative hidden overflow-hidden lg:flex">
          {/* SEM BACKGROUND */}

          <div className="absolute inset-0 overflow-hidden bg-black">
            <div
              className="absolute -inset-6 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${mouse.x * -8}px, ${
                  mouse.y * -6
                }px, 0)`,
              }}
            >
              <div
                className="login-sem-background absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: "url('/sem-background.png')",
                }}
              />
            </div>

            {/* Cinematic dark grading */}

            <div className="absolute inset-0 bg-black/35" />

            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/55" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

            {/* Scientific tint */}

            <div className="absolute inset-0 bg-cyan-950/10 mix-blend-screen" />
          </div>

          {/* =====================================================
              SCANNING BEAM
              ===================================================== */}

          <div className="login-scanner pointer-events-none absolute inset-y-0 left-0 z-10 w-[35%] bg-gradient-to-r from-transparent via-cyan-100/[0.07] to-transparent blur-xl" />

          <div className="login-scan-line pointer-events-none absolute inset-y-0 left-0 z-10 w-[6%] bg-gradient-to-r from-transparent via-white/[0.11] to-transparent blur-sm" />

          {/* =====================================================
              MICRO PARTICLES
              ===================================================== */}

          <div className="pointer-events-none absolute inset-0 z-10">
            {[
              {
                left: "10%",
                top: "24%",
                size: 2,
                delay: "0s",
                duration: "8s",
              },
              {
                left: "22%",
                top: "68%",
                size: 1,
                delay: "2s",
                duration: "11s",
              },
              {
                left: "37%",
                top: "18%",
                size: 2,
                delay: "4s",
                duration: "9s",
              },
              {
                left: "54%",
                top: "74%",
                size: 1,
                delay: "1s",
                duration: "10s",
              },
              {
                left: "71%",
                top: "30%",
                size: 2,
                delay: "3s",
                duration: "12s",
              },
              {
                left: "88%",
                top: "61%",
                size: 1,
                delay: "5s",
                duration: "9s",
              },
            ].map((particle, index) => (
              <span
                key={index}
                className="login-particle absolute rounded-full bg-cyan-100"
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  opacity: 0.07,
                  filter: "blur(0.5px)",
                  ["--login-particle-delay" as string]:
                    particle.delay,
                  ["--login-particle-duration" as string]:
                    particle.duration,
                }}
              />
            ))}
          </div>

          {/* =====================================================
              LEFT CONTENT
              ===================================================== */}

          <div className="relative z-20 flex w-full flex-col justify-between p-12 xl:p-16">
            {/* Logo */}

            <Link
              href="/"
              className="login-reveal-left flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/25 bg-black/30 backdrop-blur-xl">
                <Microscope className="h-5 w-5 text-cyan-200" />
              </div>

              <div>
                <p className="text-lg font-semibold">
                  MicroVision
                  <span className="text-cyan-300"> AI</span>
                </p>

                <p className="text-[10px] uppercase tracking-[0.25em] text-white/45">
                  SEM Intelligence
                </p>
              </div>
            </Link>

            {/* Main message */}

            <div className="login-reveal-left max-w-lg">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-200/20 bg-black/30 backdrop-blur-xl">
                <BrainCircuit className="h-7 w-7 text-cyan-200" />
              </div>

              <h1 className="text-4xl font-semibold leading-tight xl:text-5xl">
                Understand what your
                <span className="text-cyan-200">
                  {" "}
                  microstructure
                </span>
                reveals.
              </h1>

              <p className="mt-6 max-w-md leading-7 text-white/60">
                Access your AI-assisted SEM analysis workspace and
                organize your research workflow in one place.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm text-white/50">
                <ShieldCheck className="h-4 w-4 text-cyan-200" />
                Built for research workflows
              </div>
            </div>

            <p className="login-reveal-left text-xs text-white/35">
              AI-assisted analysis • Composite materials • SEM imaging
            </p>
          </div>
        </section>

        {/* =======================================================
            RIGHT SIDE — LOGIN
            ======================================================= */}

        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d12] px-6 py-12">
          {/* Subtle background illumination */}

          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/[0.025] blur-[120px]" />

            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />
          </div>

          <div className="relative z-10 w-full max-w-md">
            {/* Back */}

            <Link
              href="/"
              className="login-reveal-1 mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to home
            </Link>

            {/* Heading */}

            <div className="login-reveal-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Welcome back
              </p>

              <h2 className="mt-3 text-4xl font-semibold tracking-tight">
                Sign in to MicroVision AI
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                Continue your SEM analysis and research workflow.
              </p>
            </div>

            {/* LOGIN CARD */}

            <div className="login-card login-reveal-3 mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-2xl">
              {/* GOOGLE */}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-100"
              >
                <span className="text-base font-bold">G</span>

                Continue with Google
              </button>

              {/* DIVIDER */}

              <div className="my-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs text-slate-600">
                  OR
                </span>

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* EMAIL FORM */}

              <form onSubmit={handleEmailLogin}>
                {/* EMAIL */}

                <div>
                  <label className="text-sm font-medium text-slate-300">
                    Email address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition duration-300 focus:border-cyan-300/50 focus:bg-white/[0.06] focus:shadow-[0_0_24px_rgba(103,232,249,0.05)]"
                  />
                </div>

                {/* PASSWORD */}

                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-300">
                      Password
                    </label>

                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-xs text-cyan-300 transition hover:text-cyan-200"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative mt-2">
                    <input
                      type={
                        showPassword ? "text" : "password"
                      }
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 pr-12 text-sm text-white outline-none placeholder:text-slate-600 transition duration-300 focus:border-cyan-300/50 focus:bg-white/[0.06] focus:shadow-[0_0_24px_rgba(103,232,249,0.05)]"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* ERROR */}

                {error && (
                  <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm leading-6 text-red-300">
                    {error}
                  </div>
                )}

                {/* SIGN IN */}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-200 hover:shadow-[0_8px_30px_rgba(103,232,249,0.12)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="absolute inset-y-0 -left-16 w-10 -skew-x-12 bg-white/60 blur-md transition-transform duration-700 group-hover:translate-x-[430px]" />

                  {isLoading ? (
                    <>
                      <Loader2 className="relative h-4 w-4 animate-spin" />
                      <span className="relative">
                        Signing in...
                      </span>
                    </>
                  ) : (
                    <>
                      <LogIn className="relative h-4 w-4" />
                      <span className="relative">
                        Sign in
                      </span>
                    </>
                  )}
                </button>
              </form>

              {/* SECURITY */}

              <div className="my-6 flex items-center justify-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure research workspace
              </div>
            </div>

            {/* REGISTER LINK */}

            <p className="login-reveal-4 mt-7 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-cyan-300 transition hover:text-cyan-200"
              >
                Create account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}