"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  FileImage,
  Loader2,
  Microscope,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Analysis = {
  id: string;
  user_id: string;
  file_name: string;
  image_path: string;
  prediction: string | null;
  confidence: number | null;
  status: string;
  created_at: string;
};

export default function AnalysisResultPage() {
  const params = useParams();

  const analysisId = params.analysisId as string;

  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAnalysis = async () => {
      try {
        const supabase = createClient();

        // Get the logged-in user
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          setError("Please sign in to view this analysis.");
          setIsLoading(false);
          return;
        }

        // Get the analysis record
        const { data, error: analysisError } = await supabase
          .from("analyses")
          .select(
            "id, user_id, file_name, image_path, prediction, confidence, status, created_at"
          )
          .eq("id", analysisId)
          .eq("user_id", user.id)
          .single();

        if (analysisError || !data) {
          console.error(analysisError);

          setError("This analysis could not be found.");
          setIsLoading(false);
          return;
        }

        setAnalysis(data);

        // Create a temporary signed URL for the private image
        const { data: signedUrlData, error: signedUrlError } =
          await supabase.storage
            .from("analysis-images")
            .createSignedUrl(data.image_path, 60 * 60);

        if (signedUrlError || !signedUrlData) {
          console.error(signedUrlError);

          setError("The analysis was found, but the image could not be loaded.");
          setIsLoading(false);
          return;
        }

        setImageUrl(signedUrlData.signedUrl);
        setIsLoading(false);
      } catch (error) {
        console.error(error);

        setError("Something went wrong while loading the analysis.");
        setIsLoading(false);
      }
    };

    loadAnalysis();
  }, [analysisId]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#07111f] text-white">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-cyan-300" />

          <p className="text-sm text-slate-500">
            Loading analysis...
          </p>
        </div>
      </main>
    );
  }

  if (error || !analysis) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#07111f] px-6 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-400/10">
            <FileImage className="h-6 w-6 text-red-300" />
          </div>

          <h1 className="mt-5 text-xl font-semibold">
            Analysis unavailable
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {error || "We couldn't load this analysis."}
          </p>

          <Link
            href="/dashboard"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  const confidence =
    analysis.confidence !== null
      ? Number(analysis.confidence)
      : null;

  const createdDate = new Date(analysis.created_at);

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3">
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

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
        </header>

        {/* Page heading */}
        <section className="mt-14">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Analysis result
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                AI-assisted SEM analysis
              </h1>

              <p className="mt-3 text-sm text-slate-500">
                Preliminary result generated for your uploaded microscopy image.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Analysis completed
            </div>
          </div>
        </section>

        {/* Main grid */}
        <section className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Image */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10">
                  <FileImage className="h-5 w-5 text-cyan-300" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-slate-600">
                    Source image
                  </p>

                  <p className="mt-1 truncate text-sm font-medium text-slate-200">
                    {analysis.file_name}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex min-h-[520px] items-center justify-center bg-black/20 p-6">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`SEM analysis: ${analysis.file_name}`}
                  className="max-h-[650px] max-w-full rounded-xl object-contain"
                />
              ) : (
                <div className="text-sm text-slate-600">
                  Image unavailable
                </div>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {/* Prediction */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10">
                  <Sparkles className="h-5 w-5 text-cyan-300" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-600">
                    AI prediction
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Preliminary classification
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <p className="text-5xl font-semibold tracking-tight text-white">
                  {analysis.prediction || "—"}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  The current model prediction for this SEM image.
                </p>
              </div>
            </div>

            {/* Confidence */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs uppercase tracking-wider text-slate-600">
                Confidence
              </p>

              <div className="mt-4 flex items-end justify-between">
                <p className="text-4xl font-semibold">
                  {confidence !== null
                    ? `${confidence.toFixed(1)}%`
                    : "—"}
                </p>

                <p className="text-xs text-slate-600">
                  Model output
                </p>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-cyan-300 transition-all"
                  style={{
                    width: `${Math.min(confidence ?? 0, 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Research insight */}
            <div className="rounded-3xl border border-cyan-300/10 bg-cyan-300/[0.03] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Research insight
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                The model identifies the uploaded microstructure as belonging
                to the predicted compaction-ratio class. This result is
                intended as an AI-assisted preliminary assessment and should
                be reviewed by a researcher before being used for final
                material characterization.
              </p>
            </div>

            {/* Metadata */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs uppercase tracking-wider text-slate-600">
                Analysis details
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-500">
                    Status
                  </span>

                  <span className="text-sm font-medium capitalize text-emerald-300">
                    {analysis.status}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-500">
                    File
                  </span>

                  <span className="max-w-[200px] truncate text-right text-sm text-slate-300">
                    {analysis.file_name}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock3 className="h-4 w-4" />
                    Created
                  </span>

                  <span className="text-right text-sm text-slate-300">
                    {createdDate.toLocaleDateString()}{" "}
                    {createdDate.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom actions */}
        <section className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/analyze"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            <Sparkles className="h-4 w-4" />
            Analyze another image
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </section>

        {/* Disclaimer */}
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-slate-700">
          MicroVision AI provides AI-assisted preliminary analysis for research
          workflows. Results should be reviewed and interpreted by a qualified
          researcher.
        </p>
      </div>
    </main>
  );
}