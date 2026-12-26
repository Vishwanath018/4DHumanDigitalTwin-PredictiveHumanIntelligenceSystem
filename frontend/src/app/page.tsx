"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Activity,
  Box,
  BrainCircuit,
  Upload,
  Video,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 500 * 1024 * 1024;
const ACCEPTED_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

export default function HomePage() {
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  function handleFile(selectedFile?: File) {
    if (!selectedFile) return;

    if (!ACCEPTED_TYPES.includes(selectedFile.type)) {
      setError("Please select an MP4, WebM or MOV video.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Video size must be 500 MB or less.");
      return;
    }

    setError("");
    setFile(selectedFile);
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#080d18] text-white">
        <video
          className="landing-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/human-poster.jpg"
        >
          <source src="/videos/human-digital-twin.mp4" type="video/mp4" />
        </video>

        <div className="landing-overlay" />

        <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-7 md:px-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
              <Activity size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.16em]">4D HUMAN</p>
              <p className="text-[10px] tracking-[0.22em] text-white/55">
                DIGITAL TWIN
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-3 md:flex">
            <Link href="/digital-twin" className={`rounded-lg border px-5 py-2.5 text-sm transition duration-200 ${pathname === "/digital-twin" ? "border-blue-400/60 bg-blue-500/20 text-white" : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:bg-white/10 hover:text-white"}`}>
              Digital Twin
            </Link>
            <Link href="/research" className={`rounded-lg border px-5 py-2.5 text-sm transition duration-200 ${pathname === "/digital-twin" ? "border-blue-400/60 bg-blue-500/20 text-white" : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:bg-white/10 hover:text-white"}`}>
              Research
            </Link>
            <Link href="/dashboard" className={`rounded-lg border px-5 py-2.5 text-sm transition duration-200 ${pathname === "/digital-twin" ? "border-blue-400/60 bg-blue-500/20 text-white" : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:bg-white/10 hover:text-white"}`}>
              Dashboard
            </Link>
          </nav>

          <Link
            href="/digital-twin"
            className="flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm transition hover:bg-white hover:text-slate-950"
          >
            Open Studio <ArrowRight size={15} />
          </Link>
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-6 pb-20 pt-12 md:px-12">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/75 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                HUMAN MOVEMENT INTELLIGENCE PLATFORM
              </div>

              <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[76px]">
                Understand Human Movement
                <span className="mt-2 block text-white/55">
                  in Four Dimensions.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/65 md:text-lg">
                Reconstruct human motion in 3D, understand movement over time,
                and explore what happens next through predictive intelligence.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/digital-twin"
                  className="flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
                >
                  Explore Digital Twin <ArrowRight size={17} />
                </Link>
                <Link
                  href="/research"
                  className="rounded-lg border border-white/25 px-6 py-3.5 text-sm text-white transition hover:bg-white/10"
                >
                  Explore Research
                </Link>
              </div>

              <div className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-7">
                <div>
                  <Box size={19} className="mb-3 text-white/65" />
                  <p className="text-sm font-medium">3D Reconstruction</p>
                  <p className="mt-1 text-xs text-white/45">Human body modelling</p>
                </div>
                <div>
                  <Activity size={19} className="mb-3 text-white/65" />
                  <p className="text-sm font-medium">Motion Intelligence</p>
                  <p className="mt-1 text-xs text-white/45">Temporal analysis</p>
                </div>
                <div>
                  <BrainCircuit size={19} className="mb-3 text-white/65" />
                  <p className="text-sm font-medium">Prediction</p>
                  <p className="mt-1 text-xs text-white/45">Future movement</p>
                </div>
              </div>
            </div>

            <div className="w-full max-w-md justify-self-center lg:justify-self-end">
              <div className="rounded-2xl border border-white/15 bg-[#080d18]/90 p-6 shadow-2xl backdrop-blur-xl">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Start with a video</p>
                    <p className="mt-1 text-xs text-white/50">
                      Upload a human movement recording
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-2.5">
                    <Video size={20} />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="flex min-h-48 w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/25 bg-white/[0.04] px-5 text-center transition hover:border-white/60 hover:bg-white/[0.08]"
                >
                  <div className="mb-4 rounded-full bg-white/10 p-4">
                    <Upload size={23} />
                  </div>
                  <span className="text-sm font-medium">
                    {file ? file.name : "Choose a video to upload"}
                  </span>
                  <span className="mt-2 text-xs text-white/45">
                    MP4, WebM or MOV Ã‚Â· Maximum 500 MB
                  </span>
                </button>

                <input
                  ref={inputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={(event) => handleFile(event.target.files?.[0])}
                />

                {error && (
                  <p className="mt-3 text-xs text-red-300">{error}</p>
                )}

                {file && (
                  <div className="mt-4 flex items-center justify-between rounded-lg bg-white/10 px-3 py-2">
                    <span className="truncate text-xs text-white/75">
                      {(file.size / (1024 * 1024)).toFixed(1)} MB selected
                    </span>
                    <button
                      type="button"
                      aria-label="Remove selected video"
                      onClick={() => {
                        setFile(null);
                        setError("");
                        if (inputRef.current) inputRef.current.value = "";
                      }}
                      className="rounded p-1 text-white/60 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}

                <Link
                  href="/digital-twin"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Open Digital Twin Studio <ArrowRight size={16} />
                </Link>

                <p className="mt-4 text-center text-[11px] leading-5 text-white/40">
                  Video selection is available in this interface. Backend
                  reconstruction processing will be integrated separately.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-6 py-5 text-[11px] text-white/40 md:px-12">
          <span>4D HUMAN DIGITAL TWIN</span>
          <span>RESEARCH Ã‚Â· RECONSTRUCTION Ã‚Â· PREDICTION</span>
        </div>
      </section>
    </main>
  );
}

