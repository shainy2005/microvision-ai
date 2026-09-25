"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Microscope,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Google Sign In
  const handleGoogleSignIn = async () => {
    const supabase = createClient();

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  // Email + Password Registration
  const handleRegister = async (event: React.FormEvent) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setIsLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage(
      "Account created successfully. Please check your email to verify your account."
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

            {/* Main Message */}
            <div className="max-w-lg">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10">
                <UserPlus className="h-7 w-7 text-cyan-300" />
              </div>

              <h1 className="text-4xl font-semibold leading-tight xl:text-5xl">
                Start your
                <span className="text-cyan-300">
                  {" "}research workspace.
                </span>
              </h1>

              <p className="mt-6 max-w-md leading-7 text-slate-400">
                Create your MicroVision AI account and organize your
                AI-assisted SEM analysis workflow in one place.
              </p>

              <div className="mt-8 space-y-3 text-sm text-slate-500">
                <p>• AI-assisted SEM image analysis</p>
                <p>• Organized research history</p>
                <p>• Secure personal workspace</p>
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
              href="/login"
              className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to login
            </Link>

            {/* Heading */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Create account
              </p>

              <h2 className="mt-3 text-4xl font-semibold tracking-tight">
                Join MicroVision AI
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                Create your account to access your research workspace.
              </p>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleRegister}
              className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl"
            >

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

              {/* FULL NAME */}
              <div>
                <label className="text-sm font-medium text-slate-300">
                  Full name
                </label>

                <input
                  type="text"
                  value={fullName}
                  onChange={(event) =>
                    setFullName(event.target.value)
                  }
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
                />
              </div>

              {/* EMAIL */}
              <div className="mt-5">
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
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
                />
              </div>

              {/* PASSWORD */}
              <div className="mt-5">
                <label className="text-sm font-medium text-slate-300">
                  Password
                </label>

                <div className="relative mt-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Create a strong password"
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

                <p className="mt-2 text-xs text-slate-600">
                  Minimum 8 characters with uppercase, lowercase,
                  number and symbol.
                </p>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="mt-5">
                <label className="text-sm font-medium text-slate-300">
                  Confirm password
                </label>

                <div className="relative mt-2">
                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    placeholder="Re-enter your password"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 pr-12 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              {/* SUCCESS */}
              {message && (
                <div className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3 text-sm leading-6 text-emerald-300">
                  {message}
                </div>
              )}

              {/* CREATE ACCOUNT */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    Create account
                  </>
                )}
              </button>

              {/* Terms */}
              <p className="mt-5 text-center text-xs leading-5 text-slate-600">
                By creating an account, you agree to use MicroVision AI
                for research and analysis purposes.
              </p>

            </form>

            {/* LOGIN LINK */}
            <p className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{" "}

              <Link
                href="/login"
                className="font-medium text-cyan-300 transition hover:text-cyan-200"
              >
                Sign in
              </Link>
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}