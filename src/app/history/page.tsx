"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Clock3,
  FileImage,
  Loader2,
  Microscope,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Analysis = {
  id: string;
  file_name: string;
  image_path: string;
  prediction: string | null;
  confidence: number | null;
  status: string;
  created_at: string;
};

type AnalysisWithImage = Analysis & {
  image_url: string;
};

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState<AnalysisWithImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          setError("Please sign in to view your analysis history.");
          setIsLoading(false);
          return;
        }

        const { data, error: historyError } = await supabase
          .from("analyses")
          .select(
            "id, file_name, image_path, prediction, confidence, status, created_at"
          )
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (historyError) {
          console.error(historyError);
          setError("Unable to load your analysis history.");
          setIsLoading(false);
          return;
        }

        if (!data || data.length === 0) {
          setAnalyses([]);
          setIsLoading(false);
          return;
        }

        const analysesWithImages: AnalysisWithImage[] = [];

        for (const analysis of data) {
          const { data: signedUrlData } = await supabase.storage
            .from("analysis-images")
            .createSignedUrl(analysis.image_path, 60 * 60);

          analysesWithImages.push({
            ...analysis,
            image_url: signedUrlData?.signedUrl || "",
          });
        }

        setAnalyses(analysesWithImages);
        setIsLoading(false);
      } catch (error) {
        console.error(error);

        setError("Something went wrong while loading your history.");
        setIsLoading(false);
      }
    };

    loadHistory();
  }, []);

  const filteredAnalyses = analyses.filter((analysis) =>
    analysis.file_name.toLowerCase().includes(search.toLowerCase())
  );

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
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Research workspace
          </p>

          <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight">
                Analysis history
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                Access your previous SEM analyses and review AI-assisted
                preliminary results.
              </p>
            </div>

            <Link
              href="/analyze"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              <Sparkles className="h-4 w-4" />
              New analysis
            </Link>
          </div>
        </section>

        {/* Search */}
        {!isLoading && analyses.length > 0 && (
          <div className="mt-8">
            <div className="relative w-full max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

              <input
                type="text"
                placeholder="Search analyses by file name..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0b1727] pl-11 pr-12 text-sm text-white shadow-sm outline-none transition-all duration-200 placeholder:text-slate-600 hover:border-white/15 focus:border-cyan-300/40 focus:bg-[#0d1b2d] focus:ring-2 focus:ring-cyan-300/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/10 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-cyan-300" />

              <p className="text-sm text-slate-500">
                Loading your analysis history...
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {!isLoading && error && (
          <div className="mt-10 rounded-2xl border border-red-400/20 bg-red-400/5 px-5 py-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !error && analyses.length === 0 && (
          <div className="mt-10 flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/10 bg-cyan-300/5">
              <FileImage className="h-7 w-7 text-cyan-300" />
            </div>

            <h2 className="mt-6 text-xl font-semibold">
              No analyses yet
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
              Your completed SEM analyses will appear here automatically after
              you upload and analyze an image.
            </p>

            <Link
              href="/analyze"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              <Sparkles className="h-4 w-4" />
              Start your first analysis
            </Link>
          </div>
        )}

        {/* No search results */}
        {!isLoading &&
          !error &&
          analyses.length > 0 &&
          filteredAnalyses.length === 0 && (
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
              <Search className="mx-auto h-7 w-7 text-slate-600" />

              <p className="mt-4 text-sm text-slate-500">
                No analyses match your search.
              </p>

              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-4 text-sm text-cyan-300 transition hover:text-cyan-200"
              >
                Clear search
              </button>
            </div>
          )}

        {/* Analysis cards */}
        {!isLoading && !error && filteredAnalyses.length > 0 && (
          <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredAnalyses.map((analysis) => {
              const confidence =
                analysis.confidence !== null
                  ? Number(analysis.confidence)
                  : null;

              const createdDate = new Date(analysis.created_at);

              return (
                <Link
                  key={analysis.id}
                  href={`/analysis/${analysis.id}`}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-200 hover:-translate-y-1 hover:border-cyan-300/20 hover:bg-white/[0.045]"
                >
                  {/* Image */}
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-black/30">
                    {analysis.image_url ? (
                      <img
                        src={analysis.image_url}
                        alt={analysis.file_name}
                        className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <FileImage className="h-10 w-10 text-slate-700" />
                    )}

                    <div className="absolute right-3 top-3 rounded-full border border-emerald-400/20 bg-[#07111f]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-300 backdrop-blur">
                      {analysis.status}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <p className="truncate text-sm font-medium text-white">
                      {analysis.file_name}
                    </p>

                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-slate-600">
                          Prediction
                        </p>

                        <p className="mt-1 text-lg font-semibold text-cyan-300">
                          {analysis.prediction || "—"}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-wider text-slate-600">
                          Confidence
                        </p>

                        <p className="mt-1 text-sm font-medium text-slate-300">
                          {confidence !== null
                            ? `${confidence.toFixed(1)}%`
                            : "—"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-white/5 pt-4 text-xs text-slate-600">
                      <Clock3 className="h-3.5 w-3.5" />

                      {createdDate.toLocaleDateString()}{" "}
                      {createdDate.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>
        )}

        {/* Footer */}
        {!isLoading && analyses.length > 0 && (
          <p className="mt-10 text-center text-xs text-slate-700">
            {analyses.length}{" "}
            {analyses.length === 1 ? "analysis" : "analyses"} saved in your
            research workspace.
          </p>
        )}
      </div>
    </main>
  );
}