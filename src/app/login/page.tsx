"use client";

import { useState } from "react";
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

  // Google Login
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

  // Email + Password Login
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

  // Forgot Password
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
    <main className="min-h-screen bg-[#07111f] text-white">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE */}
        <section className="relative hidden overflow-hidden lg:flex">

          <div className="absolute inset-0 bg-[#07111f]" />

          <div className="absolute left-1/3 top-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-[140px]" />

          <div className="absolute inset-0 opacity-20">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(103,232,249,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,0.1) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                <Microscope className="h-5 w-5 text-cyan-300" />
              </div>

              <div>
                <p className="text-lg font-semibold">
                  MicroVision<span className="text-cyan-300"> AI</span>
                </p>

                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
                  SEM Intelligence
                </p>
              </div>

            </Link>

            {/* Main message */}
            <div className="max-w-lg">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10">
                <BrainCircuit className="h-7 w-7 text-cyan-300" />
              </div>

              <h1 className="text-4xl font-semibold leading-tight xl:text-5xl">
                Understand what your
                <span className="text-cyan-300">
                  {" "}microstructure
                </span>
                reveals.
              </h1>

              <p className="mt-6 max-w-md leading-7 text-slate-400">
                Access your AI-assisted SEM analysis workspace and organize
                your research workflow in one place.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
                <ShieldCheck className="h-4 w-4 text-cyan-300" />
                Built for research workflows
              </div>

            </div>

            <p className="text-xs text-slate-600">
              AI-assisted analysis • Composite materials • SEM imaging
            </p>

          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex min-h-screen items-center justify-center bg-[#091522] px-6 py-12">

          <div className="w-full max-w-md">

            {/* Back */}
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            {/* Heading */}
            <div>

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
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">

              {/* GOOGLE */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                <span className="text-base font-bold">
                  G
                </span>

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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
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
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 pr-12 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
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
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <LogIn className="h-4 w-4" />
                      Sign in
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
            <p className="mt-7 text-center text-sm text-slate-500">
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