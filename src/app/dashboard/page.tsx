"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  FileImage,
  History,
  LogOut,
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

const particles = [
  { left: "12%", top: "20%", size: 2, delay: "0s" },
  { left: "28%", top: "72%", size: 1.5, delay: "2s" },
  { left: "46%", top: "30%", size: 2, delay: "1s" },
  { left: "63%", top: "66%", size: 1.5, delay: "3s" },
  { left: "78%", top: "24%", size: 2, delay: "1.5s" },
  { left: "88%", top: "78%", size: 1.5, delay: "4s" },
];

export default function DashboardPage() {
  const router = useRouter();

  const [totalAnalyses, setTotalAnalyses] = useState(0);
  const [latestAnalysis, setLatestAnalysis] =
    useState<LatestAnalysis | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [userInitial, setUserInitial] = useState("U");

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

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

        const displayName =
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          user.email ||
          "User";

        setUserInitial(displayName.charAt(0).toUpperCase());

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

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x =
        (event.clientX / window.innerWidth - 0.5) * 2;

      const y =
        (event.clientY / window.innerHeight - 0.5) * 2;

      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const latestDate = latestAnalysis
    ? new Date(latestAnalysis.created_at)
    : null;

  return (
    <>
      <style jsx global>{`
        @keyframes semZoom {
          0% {
            transform: scale(1.02);
          }

          50% {
            transform: scale(1.055);
          }

          100% {
            transform: scale(1.02);
          }
        }

        @keyframes scannerMove {
          0% {
            transform: translateX(-130%) skewX(-8deg);
            opacity: 0;
          }

          12% {
            opacity: 0.35;
          }

          50% {
            opacity: 0.18;
          }

          88% {
            opacity: 0.35;
          }

          100% {
            transform: translateX(130%) skewX(-8deg);
            opacity: 0;
          }
        }

        @keyframes scanLineMove {
          0% {
            transform: translateX(-120%);
            opacity: 0;
          }

          12% {
            opacity: 0.65;
          }

          50% {
            opacity: 0.25;
          }

          88% {
            opacity: 0.65;
          }

          100% {
            transform: translateX(120%);
            opacity: 0;
          }
        }

        @keyframes particleFloat {
          0% {
            transform: translate3d(0, 0, 0);
            opacity: 0.08;
          }

          40% {
            opacity: 0.3;
          }

          70% {
            transform: translate3d(6px, -12px, 0);
            opacity: 0.18;
          }

          100% {
            transform: translate3d(-3px, -20px, 0);
            opacity: 0.08;
          }
        }

        @keyframes gridMove {
          from {
            background-position: 0 0;
          }

          to {
            background-position: 42px 42px;
          }
        }

        @keyframes statusPulse {
          0%,
          100% {
            opacity: 0.45;
            transform: scale(0.9);
          }

          50% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes buttonShine {
          0% {
            left: -80%;
          }

          100% {
            left: 140%;
          }
        }

        @keyframes softGlow {
          0%,
          100% {
            box-shadow:
              0 0 0 rgba(103, 232, 249, 0),
              inset 0 0 0 rgba(103, 232, 249, 0);
          }

          50% {
            box-shadow:
              0 0 28px rgba(103, 232, 249, 0.055),
              inset 0 0 18px rgba(103, 232, 249, 0.025);
          }
        }

        .sem-zoom {
          animation: semZoom 18s ease-in-out infinite;
        }

        .scanner-move {
          animation: scannerMove 7s ease-in-out infinite;
        }

        .scan-line-move {
          animation: scanLineMove 7s ease-in-out infinite;
        }

        .particle-float {
          animation: particleFloat 9s ease-in-out infinite;
        }

        .grid-move {
          animation: gridMove 18s linear infinite;
        }

        .status-pulse {
          animation: statusPulse 2.8s ease-in-out infinite;
        }

        .button-shine {
          animation: buttonShine 3.8s ease-in-out infinite;
        }

        .soft-glow {
          animation: softGlow 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .sem-zoom,
          .scanner-move,
          .scan-line-move,
          .particle-float,
          .grid-move,
          .status-pulse,
          .button-shine,
          .soft-glow {
            animation: none !important;
          }
        }
      `}</style>

      <main className="min-h-screen overflow-x-hidden bg-[#07111f] text-white">
        {/* Subtle background atmosphere */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, rgba(52, 93, 116, 0.08), transparent 40%)",
            }}
          />
        </div>

        {/* Navigation */}
        <nav className="relative z-30 border-b border-white/5 bg-[#07111f]/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
            <Logo />

            <div className="flex items-center gap-3">
              <Link
                href="/history"
                className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-400 transition duration-300 hover:bg-white/5 hover:text-white sm:flex"
              >
                <History className="h-4 w-4" />
                History
              </Link>

              <Link
                href="/reports"
                className="rounded-full px-3 py-2 text-sm text-slate-400 transition duration-300 hover:bg-white/5 hover:text-white"
              >
                Reports
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400 transition duration-300 hover:border-red-400/20 hover:bg-red-400/5 hover:text-red-300"
              >
                <LogOut className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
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
                Analyze SEM images, explore AI-assisted insights, and keep
                your research workflow organized.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="status-pulse h-2 w-2 rounded-full bg-emerald-400" />
              Workspace ready
            </div>
          </div>

          {/* Main analysis card */}
          <div
            className="soft-glow mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/20"
            style={{
              transform: `translate3d(${mousePosition.x * -1}px, ${
                mousePosition.y * -1
              }px, 0)`,
              transition: "transform 0.8s ease-out",
            }}
          >
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              {/* Left side */}
              <div className="relative p-8 sm:p-10 lg:p-12">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/10 shadow-lg shadow-cyan-950/20">
                  <ScanSearch className="h-6 w-6 text-cyan-300" />
                </div>

                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  New analysis
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  Analyze an SEM image
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-slate-400">
                  Upload a scanning electron microscopy image and prepare it
                  for AI-assisted analysis of your composite material.
                </p>

                <Link
                  href="/analyze"
                  className="group relative mt-8 inline-flex overflow-hidden items-center gap-2 rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/20 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-200"
                >
                  <span className="button-shine pointer-events-none absolute top-0 h-full w-16 -skew-x-12 bg-white/30 blur-md" />

                  <span className="relative">
                    Start analysis
                  </span>

                  <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>

              {/* SEM visual */}
              <div
                className="group relative min-h-[330px] overflow-hidden border-t border-white/5 bg-[#07121d] lg:border-l lg:border-t-0"
                style={{
                  transform: `translate3d(${mousePosition.x * 0.8}px, ${
                    mousePosition.y * 0.8
                  }px, 0)`,
                  transition: "transform 0.8s ease-out",
                }}
              >
                {/* SEM background */}
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className="sem-zoom absolute -inset-5 bg-cover bg-center bg-no-repeat grayscale"
                    style={{
                      backgroundImage: "url('/sem-background.png')",
                      opacity: 0.72,
                    }}
                  />

                  {/* Dark SEM grading */}
                  <div className="absolute inset-0 bg-[#06111d]/40" />

                  <div className="absolute inset-0 bg-gradient-to-r from-[#07121d]/75 via-transparent to-[#07121d]/30" />

                  <div className="absolute inset-0 bg-gradient-to-b from-[#07121d]/25 via-transparent to-[#07121d]/75" />

                  {/* Scientific grid */}
                  <div
                    className="grid-move absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(125, 211, 252, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(125, 211, 252, 0.08) 1px, transparent 1px)",
                      backgroundSize: "42px 42px",
                    }}
                  />

                  {/* Scanner beam */}
                  <div className="scanner-move absolute inset-y-[-20%] left-[-30%] w-[22%] bg-gradient-to-r from-transparent via-cyan-200/[0.07] to-transparent blur-xl" />

                  {/* Thin scanning line */}
                  <div className="scan-line-move absolute left-0 top-[47%] h-px w-[45%] bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent shadow-[0_0_14px_rgba(103,232,249,0.25)]" />

                  {/* Scan illumination */}
                  <div className="absolute left-0 right-0 top-[47%] h-[90px] -translate-y-1/2 bg-gradient-to-b from-transparent via-cyan-300/[0.025] to-transparent" />

                  {/* Floating particles */}
                  {particles.map((particle, index) => (
                    <span
                      key={index}
                      className="particle-float absolute rounded-full bg-cyan-100"
                      style={{
                        left: particle.left,
                        top: particle.top,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        animationDelay: particle.delay,
                        boxShadow:
                          "0 0 8px rgba(165, 243, 252, 0.35)",
                      }}
                    />
                  ))}

                  {/* Vignette */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at center, transparent 22%, rgba(3, 10, 18, 0.55) 100%)",
                    }}
                  />
                </div>

                {/* Input label */}
                <div className="absolute left-6 top-6 rounded-xl border border-white/10 bg-slate-950/75 px-4 py-3 shadow-xl backdrop-blur-xl">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    Input
                  </p>

                  <div className="mt-1 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />

                    <p className="text-sm font-medium">
                      SEM Image
                    </p>
                  </div>
                </div>

                {/* Microscopy status */}
                <div className="absolute bottom-6 left-6 hidden items-center gap-2 rounded-lg border border-white/10 bg-slate-950/65 px-3 py-2 backdrop-blur-xl sm:flex">
                  <span className="status-pulse h-1.5 w-1.5 rounded-full bg-emerald-300" />

                  <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Microscopy view
                  </span>
                </div>

                {/* AI label */}
                <div className="absolute bottom-6 right-6 rounded-xl border border-cyan-300/15 bg-slate-950/75 px-4 py-3 shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-300" />

                    <p className="text-xs font-medium text-cyan-200">
                      AI-assisted
                    </p>
                  </div>
                </div>

                {/* Focus marker */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 opacity-60">
                  <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-cyan-200/50" />
                  <span className="absolute bottom-0 left-1/2 h-3 w-px -translate-x-1/2 bg-cyan-200/50" />
                  <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-cyan-200/50" />
                  <span className="absolute right-0 top-1/2 h-px w-3 -translate-y-1/2 bg-cyan-200/50" />

                  <div className="absolute inset-3 rounded-full border border-cyan-200/20" />
                </div>
              </div>
            </div>
          </div>

          {/* Live statistics */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {/* Total analyses */}
            <div className="group rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/10 hover:bg-white/[0.035]">
              <div className="flex items-center justify-between">
                <FileImage className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:scale-110" />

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
            <div className="group rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/10 hover:bg-white/[0.035]">
              <div className="flex items-center justify-between">
                <Sparkles className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:rotate-12" />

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
                {latestAnalysis?.file_name ||
                  "No analysis available yet"}
              </p>
            </div>

            {/* Latest activity */}
            <Link
              href="/history"
              className="group rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/10 hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <Clock3 className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:rotate-12" />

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
            <div className="group rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/10 hover:bg-white/[0.035]">
              <div className="flex items-center justify-between">
                <FileImage className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:scale-110" />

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

            <div className="group rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/10 hover:bg-white/[0.035]">
              <div className="flex items-center justify-between">
                <Sparkles className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:rotate-12" />

                <span className="text-xs text-slate-600">
                  02
                </span>
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                AI insights
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Receive preliminary AI-assisted characterization insights
                from your image.
              </p>
            </div>

            <Link
              href="/history"
              className="group rounded-2xl border border-white/8 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/10 hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <Clock3 className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:rotate-12" />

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
          <div className="mt-8 rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.03] p-6 transition duration-300 hover:border-cyan-300/15">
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
    </>
  );
}