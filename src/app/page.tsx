import type { Metadata } from "next";
import { LoadingVideoOverlay } from "@/components/loading-video-overlay";
import { BusinessEcosystemSection } from "@/features/business-ecosystem";
import { CommunityFooterSection } from "@/features/community-footer";
import { OFFICIAL_CONTACTS } from "@/features/community-footer/data/community-data";
import { CustomerExperienceSection } from "@/features/customer-experience";
import { ExplorePgsSection } from "@/features/explore-pgs";
import { HeroSection } from "@/features/hero";
import { OperationsSupportSection } from "@/features/operations-support";
import { PgOwnersSection } from "@/features/pg-owners";
import { SmartWalletSection } from "@/features/smart-wallet";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/kq-logo-trimmed.png`,
      contactPoint: OFFICIAL_CONTACTS.map((contact) => ({
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: contact.telHref.replace(/^tel:/, ""),
      })),
    },
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <LoadingVideoOverlay />
      <main>
        <HeroSection />
        <ExplorePgsSection />
        <PgOwnersSection />
        <CustomerExperienceSection />
        <SmartWalletSection />
        <BusinessEcosystemSection />
        <OperationsSupportSection />
        <CommunityFooterSection />
      </main>
    </>
  );
}
