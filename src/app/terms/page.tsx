import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, Info, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/features/community-footer/components/site-footer";
import { OG_IMAGE, SITE_NAME } from "@/lib/site-config";

const TERMS_DESCRIPTION =
  "Terms and Conditions governing use of the Kings & Queens promotional website and ecosystem information.";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: TERMS_DESCRIPTION,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    type: "website",
    url: "/terms",
    title: `Terms & Conditions — ${SITE_NAME}`,
    description: TERMS_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms & Conditions — ${SITE_NAME}`,
    description: TERMS_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

interface TermsSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    id: "acceptance",
    number: "01",
    title: "Introduction & Acceptance of Terms",
    paragraphs: [
      "Welcome to the Kings & Queens website. By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using the website.",
      "These terms apply to all visitors, prospective PG residents, PG owners, service partners, and other individuals accessing this promotional website.",
    ],
  },
  {
    id: "scope",
    number: "02",
    title: "Website Purpose & Scope",
    paragraphs: [
      "This website serves as a public-facing promotional and informational showcase for the Kings & Queens PG Association ecosystem. It introduces planned and conceptual capabilities across PG discovery, owner operations, customer living experience, smart wallet workflows, marketplace concepts, employee and vendor coordination, daily procurement, financial support pathways, community initiatives, and membership.",
      "At this stage, this website does not operate as a live booking engine, payment gateway, loan portal, payroll system, or operational SaaS dashboard.",
    ],
  },
  {
    id: "usage",
    number: "03",
    title: "Website Usage & User Responsibilities",
    paragraphs: [
      "You agree to use this website solely for lawful, informational, and non-disruptive purposes. When browsing or submitting future enquiries, you are responsible for:",
    ],
    bullets: [
      "Providing accurate and truthful information in any communication or enquiry.",
      "Respecting the rights, privacy, and property of other visitors, PG owners, and third parties.",
      "Ensuring that your use of the website complies with all applicable local, state, and national laws.",
      "Independently verifying property, pricing, membership, or service details before making financial or legal commitments.",
    ],
  },
  {
    id: "listings",
    number: "04",
    title: "PG Listings, Visuals & Information",
    paragraphs: [
      "Accommodation images, interface mockups, 3D architectural scenes, room category chips, marketplace previews, employee directory layouts, and vendor network diagrams displayed on this website are illustrative promotional visuals.",
      "They do not represent live room availability, confirmed rent rates, binding property offers, active employee records, verified vendor contracts, or real customer transactions. Final property specifications, amenities, house rules, and availability are confirmed directly with the respective PG owner or operator.",
    ],
  },
  {
    id: "bookings",
    number: "05",
    title: "Bookings & Accommodation Arrangements",
    paragraphs: [
      "No binding PG booking, tenancy agreement, or bed reservation is created through this promotional website. Any future accommodation booking or stay arrangement will be governed by the specific written agreement, house rules, check-in requirements, and policies agreed directly between the resident and the PG property operator (or under finalized platform terms once live).",
    ],
  },
  {
    id: "payments",
    number: "06",
    title: "Payments, Smart Wallet & Financial Support",
    paragraphs: [
      "Descriptions of Smart Wallet workflows, rent collection, vendor payouts, digital statements, and financial support categories (such as property purchase, renovation, furniture/equipment, or operating expense assistance) are presented for informational purposes only.",
      "This website does not process online payments, hold customer or owner funds, connect directly to banking systems, issue loans, or guarantee loan approval, financing amounts, disbursement timelines, or interest rates. Any future financial or payment service will be subject to separate partner terms and applicable regulatory requirements.",
    ],
  },
  {
    id: "subscriptions",
    number: "07",
    title: "Membership, Subscriptions & Association Contributions",
    paragraphs: [
      "Membership in the Kings & Queens ecosystem separates digital platform subscription charges from PG owner association contributions and one-time onboarding/registration contributions.",
      "Specific fee amounts, billing cycles, applicable taxes, and payment schedules are not published on this website until confirmed against the finalized official schedule. Visitors are encouraged to request confirmed details directly through the Contact section.",
    ],
  },
  {
    id: "cancellations",
    number: "08",
    title: "Cancellations, Refunds & Modifications",
    paragraphs: [
      "Because this promotional website does not collect payments, process bookings, or execute subscriptions online, no automated cancellation or refund transaction occurs on this site.",
      "Where applicable to future accommodation stays, onboarding fees, subscriptions, or association contributions, exact cancellation notice periods, refund eligibility, and modification terms will be defined in the finalized service or membership agreement provided prior to payment.",
    ],
  },
  {
    id: "prohibited",
    number: "09",
    title: "Prohibited Activities",
    paragraphs: ["You agree not to engage in any of the following activities:"],
    bullets: [
      "Attempting to gain unauthorized access to website infrastructure, servers, or source systems.",
      "Introducing viruses, malware, automated scraping abuse, or denial-of-service traffic.",
      "Copying, reproducing, or redistributing proprietary branding, visuals, or written content for misleading or unlawful commercial use.",
      "Impersonating Kings & Queens, affiliated PG owners, association representatives, or third-party partners.",
      "Posting or transmitting unlawful, defamatory, fraudulent, or infringing material.",
    ],
  },
  {
    id: "ip",
    number: "10",
    title: "Intellectual Property & Branding",
    paragraphs: [
      "All original content displayed on this website — including the Kings & Queens name, logo, lion crest emblem, visual layouts, written copy, interface illustrations, and custom 3D scenes — is protected by applicable intellectual property rights and remains the property of its respective rights holders.",
      "Third-party open-source software, fonts, and licensed media assets referenced by this website remain subject to their respective open-source or commercial licenses. You may not use the Kings & Queens logo or branding without prior written permission.",
    ],
  },
  {
    id: "privacy",
    number: "11",
    title: "Privacy Reference",
    paragraphs: [
      "A dedicated Privacy Policy detailing how personal data, cookies, and enquiry details are handled for live platform services is pending publication. This promotional website currently does not require user accounts, authentication, or online payment submission.",
      "Please avoid sharing sensitive personal, financial, or identity information until the official Privacy Policy and secure communication channels are formally published.",
    ],
  },
  {
    id: "liability",
    number: "12",
    title: "Disclaimers & Limitation of Liability",
    paragraphs: [
      "This website is provided on an \"as is\" and \"as available\" basis without warranties of any kind, whether express or implied. While reasonable care is taken to present clear and accurate information, Kings & Queens does not guarantee that all promotional content, conceptual visuals, or third-party references will always be error-free, complete, or continuously available.",
      "Descriptions of legal, auditor, accounting, or consultation support pathways do not constitute legal, tax, or financial advice, nor do they guarantee any specific outcome. To the fullest extent permitted by applicable law, Kings & Queens shall not be liable for indirect, incidental, or consequential damages arising from reliance on illustrative website content.",
    ],
  },
  {
    id: "termination",
    number: "13",
    title: "Termination & Access Suspension",
    paragraphs: [
      "Kings & Queens reserves the right to restrict, suspend, or terminate access to this website (or any future associated service) at any time, without prior notice, for conduct believed to violate these Terms & Conditions, applicable law, or the safety and integrity of the ecosystem.",
    ],
  },
  {
    id: "amendments",
    number: "14",
    title: "Amendments to These Terms",
    paragraphs: [
      "We may revise or update these Terms & Conditions from time to time as platform features, association policies, and legal requirements evolve. Updated terms will be posted on this page with a revised update notice. Continued use of the website following publication of changes constitutes acceptance of the updated terms.",
    ],
  },
  {
    id: "contact",
    number: "15",
    title: "Contact & Support",
    paragraphs: [
      "For questions regarding these Terms & Conditions, PG owner membership details, or association support, please refer to the official contact channels listed once confirmed:",
    ],
    bullets: [
      "Official Email: [Official Association Email — To Be Confirmed]",
      "Official Contact Number: [Official Contact Number — To Be Confirmed]",
      "Registered Office Address: [Registered Office Address — To Be Confirmed]",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eef3f7] via-[#f5f8fa] to-white text-slate-900">
      {/* Compact Brand Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/88 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            aria-label="Kings & Queens Home"
            className="flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kq-logo.png"
              alt="Kings & Queens"
              width={1248}
              height={832}
              className="h-10 w-auto object-contain sm:h-11"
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
            <FileText className="h-3.5 w-3.5 text-teal-700" />
            <span>Legal Information</span>
          </span>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Terms &amp;{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              Conditions
            </span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            These Terms &amp; Conditions govern your access to and use of the
            Kings &amp; Queens promotional website and outline the scope of our
            PG accommodation and association ecosystem information.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-amber-200/80 bg-amber-50/75 px-3.5 py-2 text-xs text-amber-900">
            <Info className="h-4 w-4 shrink-0 text-amber-700" />
            <span>
              Notice: Official legal entity registration details, governing
              jurisdiction, and contact details are placeholders pending final
              confirmation before commercial launch.
            </span>
          </div>
        </div>

        {/* Two-Column Editorial Reading Layout */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Sticky Desktop Table of Contents */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200/85 bg-white/95 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
                <ShieldCheck className="h-4 w-4 text-teal-700" />
                <span>On This Page</span>
              </div>
              <nav
                aria-label="Terms table of contents"
                className="mt-4 max-h-[65vh] space-y-1.5 overflow-y-auto pr-1 text-xs"
              >
                {TERMS_SECTIONS.map((sec) => (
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

          {/* Terms Content Articles */}
          <div className="space-y-6 lg:col-span-8">
            {TERMS_SECTIONS.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_22px_rgba(15,23,42,0.035)] sm:p-7"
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
                Looking for membership details or general ecosystem information?
              </span>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
              >
                Go to Contact Section
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
