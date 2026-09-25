import {
  ArrowRight,
  BrainCircuit,
  Microscope,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Logo />

        <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#technology" className="transition hover:text-white">
            Technology
          </a>

          <a href="#about" className="transition hover:text-white">
            About
          </a>
        </div>

        <Link
          href="/login"
          className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-white/10"
        >
          Sign In
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-28">
          {/* Left Content */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              AI-assisted SEM analysis
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              See beyond the{" "}
              <span className="text-cyan-300">microscopic.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              MicroVision AI helps researchers analyze scanning electron
              microscopy images of composite materials through intelligent,
              AI-assisted image analysis.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login"
                className="group flex items-center justify-center gap-2 rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Start Analysis

                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>

              <a
                href="#technology"
                className="rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-center text-sm font-medium text-white transition hover:bg-white/10"
              >
                Explore Platform
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-cyan-300" />
                Research focused
              </span>

              <span className="flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-cyan-300" />
                AI-assisted insights
              </span>

              <span className="flex items-center gap-2">
                <ScanSearch className="h-4 w-4 text-cyan-300" />
                Image-based analysis
              </span>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="relative mx-auto aspect-square max-w-[500px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-2xl shadow-cyan-950/30">
              {/* Grid */}
              <div className="absolute inset-0 opacity-20">
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(103,232,249,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,0.12) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                  }}
                />
              </div>

              {/* Inner Scientific Visual */}
              <div className="absolute inset-10 rounded-[1.5rem] border border-cyan-300/10 bg-gradient-to-br from-cyan-300/[0.08] via-transparent to-blue-500/[0.06]">
                <div className="absolute left-[18%] top-[25%] h-28 w-28 rounded-full border border-cyan-300/30 bg-cyan-300/[0.06] blur-[1px]" />

                <div className="absolute right-[18%] top-[20%] h-20 w-20 rounded-full border border-blue-300/20 bg-blue-300/[0.05]" />

                <div className="absolute bottom-[18%] left-[25%] h-32 w-32 rounded-full border border-cyan-300/20 bg-cyan-300/[0.04]" />

                <div className="absolute bottom-[24%] right-[20%] h-16 w-16 rounded-full border border-cyan-200/20 bg-cyan-200/[0.04]" />

                <div className="absolute left-8 right-8 top-1/2 h-px bg-cyan-300/20" />

                <div className="absolute bottom-8 left-1/2 top-8 w-px bg-cyan-300/10" />

                <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-cyan-300/30 bg-slate-950/60 backdrop-blur">
                  <Microscope className="h-8 w-8 text-cyan-300" />
                </div>
              </div>

              {/* Input Badge */}
              <div className="absolute left-6 top-6 rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur-xl">
                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                  Input
                </p>

                <p className="mt-1 text-sm font-medium">SEM Image</p>
              </div>

              {/* Analysis Badge */}
              <div className="absolute bottom-6 right-6 rounded-xl border border-cyan-300/15 bg-slate-950/80 px-4 py-3 backdrop-blur-xl">
                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                  Analysis
                </p>

                <p className="mt-1 text-sm font-medium text-cyan-200">
                  AI-assisted
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section
        id="technology"
        className="border-t border-white/5 bg-[#091522] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Built for research
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              From microscopic imagery to meaningful insight.
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              A focused platform designed to make SEM image analysis more
              accessible, consistent, and efficient for composite-material
              research.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:bg-white/[0.04]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10">
                <ScanSearch className="h-5 w-5 text-cyan-300" />
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                Image Analysis
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Upload SEM imagery and prepare it for AI-assisted analysis.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:bg-white/[0.04]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10">
                <BrainCircuit className="h-5 w-5 text-cyan-300" />
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                AI Insights
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Generate preliminary material-characterization insights from
                image data.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:bg-white/[0.04]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10">
                <ShieldCheck className="h-5 w-5 text-cyan-300" />
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                Research Workflow
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Keep analysis organized while researchers remain in control
                of interpretation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="about"
        className="border-t border-white/5 px-6 py-8 lg:px-10"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 MicroVision AI</p>

          <p>AI-assisted SEM analysis for composite materials</p>
        </div>
      </footer>
    </main>
  );
}