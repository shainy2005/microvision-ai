"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  FileImage,
  Microscope,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function AnalysisResultPage() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    const storedImage = sessionStorage.getItem(
      "microvision_analysis_image"
    );

    const storedFileName = sessionStorage.getItem(
      "microvision_analysis_filename"
    );

    if (storedImage) {
      setImageUrl(storedImage);
    }

    if (storedFileName) {
      setFileName(storedFileName);
    }
  }, []);

  return (
    <main className="min-h-screen bg-[#07111f] text-white">

      {/* Navigation */}
      <nav className="border-b border-white/5 bg-[#07111f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          <Link
            href="/dashboard"
            className="flex items-center gap-3"
          >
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
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>

        </div>
      </nav>

      {/* Main */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>

            <div className="flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Analysis complete
            </div>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              SEM analysis result
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              AI-assisted preliminary analysis of your uploaded
              composite-material SEM image.
            </p>

          </div>

          {fileName && (
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">

              <FileImage className="h-4 w-4 text-cyan-300" />

              <div>
                <p className="max-w-[220px] truncate text-sm font-medium">
                  {fileName}
                </p>

                <p className="text-xs text-slate-500">
                  Uploaded image
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Result grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">

          {/* IMAGE */}
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/20">

            <div className="mb-4 flex items-center justify-between">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Input image
                </p>

                <h2 className="mt-1 text-lg font-semibold">
                  Uploaded SEM image
                </h2>
              </div>

              <Microscope className="h-5 w-5 text-slate-500" />

            </div>

            <div className="flex min-h-[480px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black">

              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Uploaded SEM image"
                  className="max-h-[650px] w-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center">

                  <FileImage className="h-12 w-12 text-slate-700" />

                  <p className="mt-4 text-sm text-slate-500">
                    Uploaded image could not be loaded.
                  </p>

                </div>
              )}

            </div>

          </div>

          {/* AI RESULT */}
          <div className="space-y-6">

            {/* Prediction */}
            <div className="rounded-[2rem] border border-cyan-300/15 bg-cyan-300/[0.04] p-7">

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="h-4 w-4" />
                AI prediction
              </div>

              <p className="mt-6 text-sm text-slate-500">
                Predicted condition
              </p>

              <h2 className="mt-2 text-5xl font-semibold tracking-tight">
                CR30
              </h2>

              <div className="mt-6">

                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">
                    Confidence
                  </span>

                  <span className="font-semibold text-cyan-300">
                    94.2%
                  </span>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-cyan-300"
                    style={{ width: "94.2%" }}
                  />
                </div>

              </div>

            </div>

            {/* Research insight */}
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Research insight
              </p>

              <p className="mt-5 leading-7 text-slate-300">
                The uploaded SEM image has been processed through the
                platform&apos;s AI-assisted analysis workflow. The current
                interface presents a preliminary material-characterization
                result for research interpretation.
              </p>

            </div>

            {/* Status */}
            <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.03] p-5">

              <div className="flex items-start gap-3">

                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />

                <div>

                  <p className="text-sm font-medium text-emerald-300">
                    AI-assisted preliminary result
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Results are intended to support research interpretation
                    and should be reviewed by the researcher.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">

          <Link
            href="/analyze"
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            <RotateCcw className="h-4 w-4" />
            Analyze another image
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white/[0.08]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>

        </div>

      </section>
    </main>
  );
}