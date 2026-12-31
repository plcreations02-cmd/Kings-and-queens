import Link from "next/link";
import {
  FOOTER_PLATFORM_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_SUPPORT_LINKS,
} from "../data/community-data";
import type { FooterLinkItem } from "../types";
import { OfficialContactList } from "./contact-actions";

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: FooterLinkItem[];
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
        {heading}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((item) => (
          <li key={item.label}>
            {item.href ? (
              item.href.startsWith("/") ? (
                <Link
                  href={item.href}
                  className="text-slate-300 transition-colors hover:text-teal-300"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className="text-slate-300 transition-colors hover:text-teal-300"
                >
                  {item.label}
                </a>
              )
            ) : (
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <span>{item.label}</span>
                {item.note && (
                  <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-400">
                    {item.note}
                  </span>
                )}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-teal-900/60 bg-[#081c21] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Kings & Queens Home"
              className="relative z-10 inline-flex shrink-0 items-center transition-transform hover:scale-[1.03]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/kq-logo-trimmed.png"
                alt="Kings & Queens"
                width={785}
                height={830}
                loading="lazy"
                decoding="async"
                className="h-28 w-auto object-contain sm:h-36"
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              A connected ecosystem designed to simplify PG operations, strengthen
              the PG owner association, and elevate everyday PG living.
            </p>

            <p className="mt-4 inline-flex items-center rounded-full border border-teal-700/50 bg-teal-950/60 px-3 py-1 text-[11px] font-medium text-teal-200">
              Kings &amp; Queens PG Association Ecosystem
            </p>

            <div className="mt-5 max-w-sm">
              <OfficialContactList variant="dark" />
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <FooterColumn heading="Quick Links" links={FOOTER_QUICK_LINKS} />
          </div>

          <div className="lg:col-span-3">
            <FooterColumn heading="Platform" links={FOOTER_PLATFORM_LINKS} />
          </div>

          <div className="lg:col-span-2">
            <FooterColumn heading="Support" links={FOOTER_SUPPORT_LINKS} />
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/90 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Kings &amp; Queens. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy-policy"
              className="text-slate-300 underline-offset-4 transition-colors hover:text-teal-300 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-slate-300 underline-offset-4 transition-colors hover:text-teal-300 hover:underline"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
