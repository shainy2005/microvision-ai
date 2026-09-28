"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  FileImage,
  History,
  LogOut,
  Microscope,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type LatestAnalysis = {
  id: string;
  file_name: string;
  prediction: string | null;
  confidence: number | null;
  status: string;
  created_at: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [totalAnalyses, setTotalAnalyses] = useState(0);
  const [latestAnalysis, setLatestAnalysis] =
    useState<LatestAnalysis | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [userInitial, setUserInitial] = useState("U");

  const handleLogout = async () => {
    const supabase = createClient();

    await supabase.auth.signOut();

    router.push("/login");
    router.refresh();
  };

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          setIsLoadingStats(false);
          return;
        }

        // Get the logged-in user's name/email
        const displayName =
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          user.email ||
          "User";

        // Show the first letter of the logged-in user's name
        setUserInitial(displayName.charAt(0).toUpperCase());

        // Get total number of analyses
        const { count, error: countError } = await supabase
          .from("analyses")
          .select("id", {
            count: "exact",
            head: true,
          })
          .eq("user_id", user.id);

        if (!countError) {
          setTotalAnalyses(count ?? 0);
        }

        // Get the latest analysis
        const { data: latestData, error: latestError } = await supabase
          .from("analyses")
          .select(
            "id, file_name, prediction, confidence, status, created_at"
          )
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (!latestError && latestData) {
          setLatestAnalysis(latestData);
        }

        setIsLoadingStats(false);
      } catch (error) {
        console.error("Dashboard data error:", error);
        setIsLoadingStats(false);
      }
    };

    loadDashboardData();
  }, []);

  const latestDate = latestAnalysis
    ? new Date(latestAnalysis.created_at)
    : null;

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      {/* Navigation */}
      <nav className="border-b border-white/5 bg-[#07111f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Logo />

          <div className="flex items-center gap-3">
            <Link
              href="/history"
              className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white sm:flex"
            >
              <History className="h-4 w-4" />
              History
            </Link>

            <Link
              href="/reports"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Reports
            </Link>
            
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400 transition hover:border-red-400/20 hover:bg-red-400/5 hover:text-red-300"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-cyan-200">
              {userInitial}
            </div>
          </div>
        </div>
      </nav>

      {/* Main */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        {/* Welcome */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Research workspace
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Welcome to MicroVision AI.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
              Analyze SEM images, explore AI-assisted insights, and keep your
              research workflow organized.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Workspace ready
          </div>
        </div>

        {/* Main analysis card */}
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/20">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left */}
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/10">
                <ScanSearch className="h-6 w-6 text-cyan-300" />
              </div>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                New analysis
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Analyze an SEM image
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-400">
                Upload a scanning electron microscopy image and prepare it for
                AI-assisted analysis of your composite material.
              </p>

              <Link
                href="/analyze"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Start analysis
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Right visual */}
            <div className="relative min-h-[300px] overflow-hidden border-t border-white/5 bg-[#091522] lg:border-l lg:border-t-0">
              <div className="absolute inset-0 opacity-20">
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(103,232,249,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,0.1) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                  }}
                />
              </div>

              <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] border border-cyan-300/20 bg-cyan-300/5 shadow-2xl shadow-cyan-950/30">
                <Microscope className="h-10 w-10 text-cyan-300" />
              </div>

              <div className="absolute left-6 top-6 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur-xl">
                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                  Input
                </p>

                <p className="mt-1 text-sm font-medium">
                  SEM Image
                </p>
              </div>

              <div className="absolute bottom-6 right-6 rounded-xl border border-cyan-300/15 bg-slate-950/70 px-4 py-3 backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />

                  <p className="text-xs font-medium text-cyan-200">
                    AI-assisted
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live statistics */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {/* Total analyses */}
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
            <div className="flex items-center justify-between">
              <FileImage className="h-5 w-5 text-cyan-300" />

              <span className="text-xs text-slate-600">
                WORKSPACE
              </span>
            </div>

            <p className="mt-6 text-xs uppercase tracking-wider text-slate-600">
              Total analyses
            </p>

            <p className="mt-2 text-3xl font-semibold">
              {isLoadingStats ? "—" : totalAnalyses}
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {totalAnalyses === 1
                ? "Analysis saved in your workspace."
                : "Analyses saved in your workspace."}
            </p>
          </div>

          {/* Latest prediction */}
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
            <div className="flex items-center justify-between">
              <Sparkles className="h-5 w-5 text-cyan-300" />

              <span className="text-xs text-slate-600">
                LATEST
              </span>
            </div>

            <p className="mt-6 text-xs uppercase tracking-wider text-slate-600">
              Latest prediction
            </p>

            <p className="mt-2 text-3xl font-semibold text-cyan-300">
              {isLoadingStats
                ? "—"
                : latestAnalysis?.prediction || "—"}
            </p>

            <p className="mt-2 truncate text-sm text-slate-500">
              {latestAnalysis?.file_name || "No analysis available yet"}
            </p>
          </div>

          {/* Latest activity */}
          <Link
            href="/history"
            className="rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:bg-white/[0.04]"
          >
            <div className="flex items-center justify-between">
              <Clock3 className="h-5 w-5 text-cyan-300" />

              <span className="text-xs text-slate-600">
                HISTORY
              </span>
            </div>

            <p className="mt-6 text-xs uppercase tracking-wider text-slate-600">
              Latest activity
            </p>

            <p className="mt-2 text-lg font-semibold text-white">
              {isLoadingStats
                ? "Loading..."
                : latestDate
                  ? latestDate.toLocaleDateString()
                  : "No analyses yet"}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {latestDate
                ? latestDate.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "View your analysis history"}
            </p>
          </Link>
        </div>

        {/* Feature cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
            <div className="flex items-center justify-between">
              <FileImage className="h-5 w-5 text-cyan-300" />

              <span className="text-xs text-slate-600">
                01
              </span>
            </div>

            <h3 className="mt-6 text-lg font-semibold">
              Image analysis
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Prepare and analyze SEM imagery through a guided workflow.
            </p>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
            <div className="flex items-center justify-between">
              <Sparkles className="h-5 w-5 text-cyan-300" />

              <span className="text-xs text-slate-600">
                02
              </span>
            </div>

            <h3 className="mt-6 text-lg font-semibold">
              AI insights
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Receive preliminary AI-assisted characterization insights from
              your image.
            </p>
          </div>

          <Link
            href="/history"
            className="rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:bg-white/[0.04]"
          >
            <div className="flex items-center justify-between">
              <Clock3 className="h-5 w-5 text-cyan-300" />

              <span className="text-xs text-slate-600">
                03
              </span>
            </div>

            <h3 className="mt-6 text-lg font-semibold">
              Analysis history
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Keep previous analyses organized for your research workflow.
            </p>
          </Link>
        </div>

        {/* Research note */}
        <div className="mt-8 rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.03] p-6">
          <div className="flex gap-4">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10">
              <Sparkles className="h-4 w-4 text-cyan-300" />
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                AI-assisted research workflow
              </h3>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                MicroVision AI provides preliminary image-based insights to
                support research. Final interpretation remains with the
                researcher.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}