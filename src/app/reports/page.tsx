"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileImage,
  FileText,
  Loader2,
  Microscope,
  Printer,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type Analysis = {
  id: string;
  file_name: string;
  prediction: string;
  confidence: number;
  status: string;
  created_at: string;
};

export default function ReportsPage() {
  const supabase = createClient();

  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReports() {
      setLoading(true);
      setError("");

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Please sign in to view your reports.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("analyses")
        .select(
          "id, file_name, prediction, confidence, status, created_at"
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setError("Unable to load your reports.");
        setLoading(false);
        return;
      }

      setAnalyses(data ?? []);
      setLoading(false);
    }

    loadReports();
  }, []);

  const totalAnalyses = analyses.length;

  const averageConfidence = useMemo(() => {
    if (!analyses.length) return 0;

    const total = analyses.reduce(
      (sum, analysis) => sum + Number(analysis.confidence || 0),
      0
    );

    return total / analyses.length;
  }, [analyses]);

  const completedAnalyses = analyses.filter(
    (analysis) => analysis.status === "completed"
  ).length;

  const predictionCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    analyses.forEach((analysis) => {
      const prediction = analysis.prediction || "Unknown";
      counts[prediction] = (counts[prediction] || 0) + 1;
    });

    return counts;
  }, [analyses]);

  const latestAnalysis = analyses[0];

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function formatTime(dateString: string) {
    return new Date(dateString).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getPredictionLabel(prediction: string) {
    if (prediction === "CR0") return "0% Compaction";
    if (prediction === "CR30") return "30% Compaction";
    if (prediction === "CR41") return "41% Compaction";

    return prediction;
  }

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/[0.035] blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative border-b border-white/[0.06] bg-[#07111f]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <Microscope className="h-5 w-5 text-cyan-300" />
            </div>

            <div>
              <p className="text-lg font-semibold tracking-tight">
                MicroVision<span className="text-cyan-300"> AI</span>
              </p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
                SEM Intelligence
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400/20 hover:bg-white/[0.05] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
        </div>
      </header>

      {/* Main */}
      <section className="relative mx-auto max-w-7xl px-6 py-10 lg:px-8">
        {/* Page heading */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-cyan-300">
            <FileText className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-[0.22em]">
              Research reports
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Analysis Reports
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Review your saved SEM analyses, prediction results, confidence
            levels, and research activity in one place.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
              Loading your reports...
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-400/10 bg-red-400/[0.04] p-6">
            <p className="text-sm text-red-300">{error}</p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && analyses.length === 0 && (
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
              <FileText className="h-6 w-6 text-cyan-300" />
            </div>

            <h2 className="mt-5 text-lg font-medium">
              No reports available yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Complete your first SEM analysis and the result will appear here.
            </p>

            <Link
              href="/analyze"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              <Sparkles className="h-4 w-4" />
              Start analysis
            </Link>
          </div>
        )}

        {/* Report content */}
        {!loading && !error && analyses.length > 0 && (
          <>
            {/* Top action row */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-slate-300">
                  Your saved analysis overview
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Data is loaded directly from your MicroVision AI workspace.
                </p>
              </div>

              <button
                onClick={() => window.print()}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 text-sm text-slate-300 transition hover:border-cyan-400/20 hover:bg-white/[0.06] hover:text-white"
              >
                <Printer className="h-4 w-4" />
                Print / Save PDF
              </button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                icon={<BarChart3 className="h-5 w-5" />}
                label="Total analyses"
                value={totalAnalyses.toString()}
                description="Saved in workspace"
              />

              <StatCard
                icon={<CheckCircle2 className="h-5 w-5" />}
                label="Completed"
                value={completedAnalyses.toString()}
                description="Successfully processed"
              />

              <StatCard
                icon={<TrendingUp className="h-5 w-5" />}
                label="Average confidence"
                value={`${averageConfidence.toFixed(1)}%`}
                description="Across saved analyses"
              />

              <StatCard
                icon={<Clock3 className="h-5 w-5" />}
                label="Latest activity"
                value={
                  latestAnalysis
                    ? formatDate(latestAnalysis.created_at)
                    : "—"
                }
                description={
                  latestAnalysis
                    ? formatTime(latestAnalysis.created_at)
                    : "No activity"
                }
              />
            </div>

            {/* Latest analysis */}
            {latestAnalysis && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025]">
                <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07]">
                      <FileImage className="h-5 w-5 text-cyan-300" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-300">
                          Latest analysis
                        </p>

                        <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                          {latestAnalysis.status}
                        </span>
                      </div>

                      <h2 className="mt-2 max-w-xl truncate text-lg font-medium text-white">
                        {latestAnalysis.file_name}
                      </h2>

                      <p className="mt-1 text-xs text-slate-500">
                        {formatDate(latestAnalysis.created_at)} at{" "}
                        {formatTime(latestAnalysis.created_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">
                        Prediction
                      </p>
                      <p className="mt-1 text-lg font-semibold text-cyan-300">
                        {latestAnalysis.prediction}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">
                        Confidence
                      </p>
                      <p className="mt-1 text-lg font-semibold text-white">
                        {Number(latestAnalysis.confidence).toFixed(1)}%
                      </p>
                    </div>

                    <Link
                      href={`/analysis/${latestAnalysis.id}`}
                      className="hidden rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400/20 hover:text-white sm:block"
                    >
                      View result
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Prediction distribution */}
            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07]">
                  <BarChart3 className="h-4 w-4 text-cyan-300" />
                </div>

                <div>
                  <h2 className="font-medium">Prediction distribution</h2>
                  <p className="text-xs text-slate-500">
                    Classification results across your analyses
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {Object.entries(predictionCounts).map(
                  ([prediction, count]) => {
                    const percentage =
                      totalAnalyses > 0
                        ? (count / totalAnalyses) * 100
                        : 0;

                    return (
                      <div key={prediction}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <div>
                            <span className="font-medium text-white">
                              {prediction}
                            </span>

                            <span className="ml-2 text-xs text-slate-500">
                              {getPredictionLabel(prediction)}
                            </span>
                          </div>

                          <span className="text-xs text-slate-400">
                            {count}{" "}
                            {count === 1 ? "analysis" : "analyses"}
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
                          <div
                            className="h-full rounded-full bg-cyan-400 transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* Recent reports */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025]">
              <div className="border-b border-white/[0.06] px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07]">
                    <FileText className="h-4 w-4 text-cyan-300" />
                  </div>

                  <div>
                    <h2 className="font-medium">Recent reports</h2>
                    <p className="text-xs text-slate-500">
                      Your latest saved analysis results
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-white/[0.05]">
                {analyses.map((analysis) => (
                  <Link
                    key={analysis.id}
                    href={`/analysis/${analysis.id}`}
                    className="group flex flex-col gap-4 px-6 py-5 transition hover:bg-white/[0.025] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.025]">
                        <FileImage className="h-4 w-4 text-slate-400 transition group-hover:text-cyan-300" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-200 group-hover:text-white">
                          {analysis.file_name}
                        </p>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span>{formatDate(analysis.created_at)}</span>
                          <span>•</span>
                          <span>{formatTime(analysis.created_at)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 sm:shrink-0">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500">
                          Prediction
                        </p>
                        <p className="mt-1 text-sm font-medium text-cyan-300">
                          {analysis.prediction}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-slate-500">
                          Confidence
                        </p>
                        <p className="mt-1 text-sm font-medium text-white">
                          {Number(analysis.confidence).toFixed(1)}%
                        </p>
                      </div>

                      <div className="hidden h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.02] sm:flex">
                        <ArrowLeft className="h-3.5 w-3.5 rotate-180 text-slate-500 transition group-hover:text-cyan-300" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Research note */}
            <div className="mt-6 rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.025] p-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07]">
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-slate-200">
                    Research insight
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    MicroVision AI provides AI-assisted classification of SEM
                    images to support composite-material analysis. Predictions
                    are intended as preliminary research results and should be
                    reviewed alongside scientific analysis and domain
                    expertise.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }

          header,
          button,
          a[href="/dashboard"],
          a[href="/analyze"] {
            display: none !important;
          }

          main {
            background: white !important;
            color: black !important;
          }

          .print-hidden {
            display: none !important;
          }
        }
      `}</style>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition hover:border-cyan-400/10">
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07] text-cyan-300">
          {icon}
        </div>
      </div>

      <p className="mt-5 text-xs uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>

      <p className="mt-2 truncate text-2xl font-semibold tracking-tight text-white">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}