import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#eef3f7] via-[#f5f8fa] to-white px-5 py-16 text-slate-900">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/85 bg-white/95 p-8 text-center shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/kq-logo-trimmed.png"
          alt="Kings & Queens"
          width={785}
          height={830}
          className="mx-auto h-24 w-auto object-contain"
        />

        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
          404
        </p>

        <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-900">
          Page not found
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you requested does not exist or may have moved.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800"
          >
            Back to Home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex h-10 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
