import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info, Lock, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/features/community-footer/components/site-footer";
import { OG_IMAGE, SITE_NAME } from "@/lib/site-config";

const PRIVACY_DESCRIPTION =
  "Privacy Policy explaining how Kings & Queens approaches information handling for this promotional website and ecosystem.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: PRIVACY_DESCRIPTION,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    type: "website",
    url: "/privacy-policy",
    title: `Privacy Policy — ${SITE_NAME}`,
    description: PRIVACY_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy — ${SITE_NAME}`,
    description: PRIVACY_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction & Policy Scope",
    paragraphs: [
      "Kings & Queens respects your privacy. This Privacy Policy describes how information may be handled when you visit this public-facing promotional website and outlines the intended principles for future platform services described on the site.",
      "This website currently operates as an informational and promotional showcase. It does not require user accounts, authentication, online bookings, or online payment submissions.",
    ],
  },
  {
    id: "information-collected",
    number: "02",
    title: "Information Collected",
    paragraphs: [
      "Because this promotional website does not currently include active registration forms, login portals, or payment processing, we do not directly collect account profiles, identity documents, or payment credentials through this site.",
      "If you interact with future live services or contact us through confirmed official communication channels, limited information may be processed as described in the sections below.",
    ],
  },
  {
    id: "user-provided",
    number: "03",
    title: "Information Provided by Users",
    paragraphs: [
      "If you voluntarily reach out to Kings & Queens for enquiries, PG owner membership details, or association support once official contact channels are active, you may choose to share basic contact details such as your name, email address, phone number, property inquiry notes, or message content.",
      "Please avoid sharing sensitive personal, financial, or government-issued identity details through informal channels.",
    ],
  },
  {
    id: "account-registration",
    number: "04",
    title: "Account & Registration Information",
    paragraphs: [
      "No user accounts or sign-in workflows are currently active on this website. Should live customer or PG owner portals be introduced in the future, registration details, preferences, and account credentials will be governed by an updated version of this policy presented prior to onboarding.",
    ],
  },
  {
    id: "ecosystem-roles",
    number: "05",
    title: "PG Owner, Employee & Customer Information",
    paragraphs: [
      "Visuals on this website illustrating PG owner dashboards, tenant KYC workflows, employee directories, attendance records, vendor networks, and smart wallet views are purely conceptual mockups.",
      "No real PG owner, resident, employee, or vendor personal records are stored, displayed, or processed by this promotional website. Any future operational platform handling such records will publish role-specific collection notices and agreements before use.",
    ],
  },
  {
    id: "technical-info",
    number: "06",
    title: "Device, Browser & Technical Information",
    paragraphs: [
      "When you access any website over the internet, standard web hosting infrastructure and browsers may exchange basic technical metadata necessary to deliver the page, such as:",
    ],
    bullets: [
      "Browser type, version, and viewport/device dimensions used for responsive layout rendering.",
      "Operating system and general technical request headers (such as IP address transmitted to the hosting server).",
      "Standard server access or error logs generated for operational stability and troubleshooting.",
    ],
  },
  {
    id: "how-used",
    number: "07",
    title: "How Information Is Used",
    paragraphs: ["Any information relevant to this website is intended strictly to:"],
    bullets: [
      "Deliver, render, and maintain the website reliably across desktop and mobile devices.",
      "Respond to voluntary enquiries once official contact channels are published.",
      "Diagnose technical issues, browser compatibility errors, or performance bottlenecks.",
      "Maintain the security, availability, and lawful operation of the website.",
    ],
  },
  {
    id: "cookies",
    number: "08",
    title: "Cookies & Similar Technologies",
    paragraphs: [
      "This promotional website does not currently implement advertising trackers, behavioral profiling pixels, or third-party ad-network cookies. Essential browser capabilities (such as local viewport checks, media query preferences like reduced motion, or standard Next.js routing state) may be used locally on your device to render the experience correctly.",
      "If analytics or preference cookies are introduced in the future, this policy will be updated accordingly.",
    ],
  },
  {
    id: "sharing",
    number: "09",
    title: "Information Sharing & Service Providers",
    paragraphs: [
      "Kings & Queens does not sell personal information collected through this website. Basic technical request data may be processed by hosting, content-delivery, or font-delivery infrastructure strictly as required to serve the website and its static assets.",
      "If formal service providers, payment partners, or association tools are integrated into live platform modules in the future, their roles will be documented in updated privacy disclosures.",
    ],
  },
  {
    id: "security",
    number: "10",
    title: "Data Storage & Security",
    paragraphs: [
      "Because this website is a static promotional showcase with no active database or user-submitted records, it does not store personal user profiles or payment data. Standard platform practices are intended to keep site code and delivery maintained responsibly.",
      "We do not make unverified claims regarding specific security certifications, independent audits, or compliance standards. No internet transmission can be guaranteed to be completely risk-free.",
    ],
  },
  {
    id: "retention",
    number: "11",
    title: "Data Retention & Deletion",
    paragraphs: [
      "This promotional website does not retain user accounts, bookings, or transaction databases. Basic hosting logs, where generated by deployment infrastructure, follow the retention practices of the respective hosting provider.",
      "For future live enquiries or platform services, retention periods and deletion procedures will be published alongside the finalized operational terms.",
    ],
  },
  {
    id: "rights",
    number: "12",
    title: "User Privacy Rights & Requests",
    paragraphs: [
      "Depending on applicable law in your jurisdiction, you may have rights regarding personal information you choose to share with an organization — such as requesting information about what is held, asking for corrections, or requesting deletion where legally applicable.",
      "Once official Kings & Queens contact channels are confirmed, privacy-related questions or requests may be submitted through those channels for review in accordance with applicable requirements.",
    ],
  },
  {
    id: "third-party",
    number: "13",
    title: "Third-Party Websites & Services",
    paragraphs: [
      "This website may load standard technical resources (such as web fonts) or, in the future, link to external partner websites or services. Kings & Queens is not responsible for the privacy practices, content, or security of third-party websites. Please review the privacy notices of any external site you visit.",
    ],
  },
  {
    id: "children",
    number: "14",
    title: "Children's Privacy",
    paragraphs: [
      "This website is intended for adults, prospective PG residents, PG owners, employees, and service partners evaluating accommodation and ecosystem information. It is not directed toward children, and we do not knowingly seek personal information from children through this promotional site.",
    ],
  },
  {
    id: "updates",
    number: "15",
    title: "Policy Updates",
    paragraphs: [
      "We may update this Privacy Policy from time to time as website features, live platform services, association processes, or applicable legal requirements evolve. Revisions will be posted on this page. Continued use of the website after updates are published indicates awareness of the revised policy.",
    ],
  },
  {
    id: "contact",
    number: "16",
    title: "Contact & Privacy-Related Requests",
    paragraphs: [
      "For questions about this Privacy Policy or privacy-related requests, please use the official contact channels listed below once confirmed:",
    ],
    bullets: [
      "Official Email: [Official Association Email — To Be Confirmed]",
      "Official Contact Number: [Official Contact Number — To Be Confirmed]",
      "Registered Office Address: [Registered Office Address — To Be Confirmed]",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eef3f7] via-[#f5f8fa] to-white text-slate-900">
      {/* Compact Brand Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            aria-label="Kings & Queens Home"
            className="relative z-10 flex h-full shrink-0 items-center py-2 transition-opacity hover:opacity-90"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kq-logo.png"
              alt="Kings & Queens"
              width={1248}
              height={832}
              className="h-13 w-auto max-h-full object-contain sm:h-15"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Hero Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/20 bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-800 shadow-sm">
            <Lock className="h-3.5 w-3.5 text-teal-700" />
            <span>Privacy &amp; Data Handling</span>
          </span>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Privacy{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              Policy
            </span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            This Privacy Policy explains how Kings &amp; Queens approaches
            information handling across this promotional website and outlines
            clear boundaries for conceptual ecosystem previews.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-teal-200/80 bg-teal-50/70 px-3.5 py-2 text-xs text-teal-900">
            <Info className="h-4 w-4 shrink-0 text-teal-700" />
            <span>
              Notice: Official legal entity details and contact channels are
              placeholders pending final confirmation before commercial launch.
            </span>
          </div>
        </div>

        {/* Two-Column Editorial Reading Layout */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Sticky Desktop Table of Contents */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-26 rounded-2xl border border-slate-200/85 bg-white/95 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
                <ShieldCheck className="h-4 w-4 text-teal-700" />
                <span>On This Page</span>
              </div>
              <nav
                aria-label="Privacy policy table of contents"
                className="mt-4 max-h-[65vh] space-y-1.5 overflow-y-auto pr-1 text-xs"
              >
                {PRIVACY_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-800"
                  >
                    <span className="font-mono text-[10px] font-semibold text-teal-700/80">
                      {sec.number}
                    </span>
                    <span className="leading-snug">{sec.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Privacy Content Articles */}
          <div className="space-y-6 lg:col-span-8">
            {PRIVACY_SECTIONS.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-26 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_22px_rgba(15,23,42,0.035)] sm:p-7"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-teal-700">
                    {sec.number}
                  </span>
                  <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                    {sec.title}
                  </h2>
                </div>

                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && (
                  <ul className="mt-3.5 space-y-2 border-t border-slate-100 pt-3.5 text-sm leading-relaxed text-slate-600">
                    {sec.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-teal-200/70 bg-teal-50/60 p-5 text-sm text-teal-900">
              <span>
                Also review the terms governing use of this website.
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/terms"
                  className="inline-flex items-center rounded-full border border-teal-300 bg-white px-4 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-50"
                >
                  Terms &amp; Conditions
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
