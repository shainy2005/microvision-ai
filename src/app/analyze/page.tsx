"use client";

import { ChangeEvent, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  FileImage,
  Loader2,
  Microscope,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AnalyzePage() {
  const router = useRouter();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "image/webp",
      "image/tiff",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please upload a valid SEM image in JPG, PNG, WEBP, or TIFF format."
      );
      return;
    }

    const maxSize = 20 * 1024 * 1024;

    if (file.size > maxSize) {
      setError("Please upload an image smaller than 20 MB.");
      return;
    }

    setSelectedFile(file);

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    setError("");
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setError("");
    setIsAnalyzing(true);

    try {
      const supabase = createClient();

      // Get the currently logged-in user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setError("Your session has expired. Please sign in again.");
        setIsAnalyzing(false);
        return;
      }

      /*
       * Create a unique analysis ID.
       *
       * We use the same ID for:
       * 1. The Storage filename
       * 2. The database record
       */
      const analysisId = crypto.randomUUID();

      const fileExtension =
        selectedFile.name.split(".").pop()?.toLowerCase() || "jpg";

      const storagePath = `${user.id}/${analysisId}.${fileExtension}`;

      // Upload image to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("analysis-images")
        .upload(storagePath, selectedFile, {
          cacheControl: "3600",
          upsert: false,
          contentType: selectedFile.type || "image/jpeg",
        });

      if (uploadError) {
        console.error(uploadError);
        setError(`Image upload failed: ${uploadError.message}`);
        setIsAnalyzing(false);
        return;
      }

      /*
       * Save the analysis information.
       *
       * These are currently MOCK AI values.
       * Later your real ML API will replace them.
       */
      const { error: databaseError } = await supabase
        .from("analyses")
        .insert({
          id: analysisId,
          user_id: user.id,
          file_name: selectedFile.name,
          image_path: storagePath,
          prediction: "CR30",
          confidence: 94.2,
          status: "completed",
        });

      if (databaseError) {
        console.error(databaseError);

        // If database saving fails, remove the uploaded image
        await supabase.storage
          .from("analysis-images")
          .remove([storagePath]);

        setError(
          `Unable to save the analysis record: ${databaseError.message}`
        );
        setIsAnalyzing(false);
        return;
      }

      /*
       * Store the analysis ID temporarily so the result page
       * knows which database record to display.
       */
      sessionStorage.setItem(
        "microvision_current_analysis_id",
        analysisId
      );

      router.push(`/analysis/${analysisId}`);
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong while uploading your image. Please try again."
      );

      setIsAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <div className="mx-auto min-h-screen max-w-6xl px-6 py-8">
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

        {/* Main */}
        <section className="mx-auto mt-16 max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              New analysis
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
              Upload your SEM image
            </h1>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
              Upload a microscopy image to begin an AI-assisted preliminary
              analysis of your composite material.
            </p>
          </div>

          {/* Upload area */}
          <div className="mt-10">
            {!selectedFile ? (
              <label className="group flex min-h-[360px] cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.025] px-6 text-center transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.02]">
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.tif,.tiff,image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 transition group-hover:scale-105">
                  <Upload className="h-7 w-7 text-cyan-300" />
                </div>

                <h2 className="mt-6 text-lg font-semibold">
                  Drop your SEM image here
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  or click to browse from your computer
                </p>

                <div className="mt-6 flex items-center gap-2 text-xs text-slate-600">
                  <FileImage className="h-4 w-4" />
                  JPG, PNG, WEBP or TIFF • Maximum 20 MB
                </div>
              </label>
            ) : (
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10">
                      <FileImage className="h-5 w-5 text-cyan-300" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {selectedFile.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRemove}
                    className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-400/10 hover:text-red-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex min-h-[400px] items-center justify-center bg-black/20 p-6">
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Selected SEM image"
                      className="max-h-[520px] max-w-full rounded-xl object-contain"
                    />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm leading-6 text-red-300">
              {error}
            </div>
          )}

          {/* Analyze button */}
          {selectedFile && (
            <div className="mt-6">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading & preparing analysis...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Analyze image
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs text-slate-600">
                Your image will be securely saved to your research workspace.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}