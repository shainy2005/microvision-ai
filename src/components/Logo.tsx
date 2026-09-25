import { Microscope } from "lucide-react";
import Link from "next/link";

type LogoProps = {
  showTagline?: boolean;
};

export default function Logo({ showTagline = true }: LogoProps) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
        <Microscope className="h-5 w-5 text-cyan-300" />
      </div>

      <div>
        <p className="text-lg font-semibold tracking-tight">
          MicroVision<span className="text-cyan-300"> AI</span>
        </p>

        {showTagline && (
          <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
            SEM Intelligence
          </p>
        )}
      </div>
    </Link>
  );
}