import { LoadingVideoOverlay } from "@/components/loading-video-overlay";
import { BusinessEcosystemSection } from "@/features/business-ecosystem";
import { CommunityFooterSection } from "@/features/community-footer";
import { CustomerExperienceSection } from "@/features/customer-experience";
import { ExplorePgsSection } from "@/features/explore-pgs";
import { HeroSection } from "@/features/hero";
import { OperationsSupportSection } from "@/features/operations-support";
import { PgOwnersSection } from "@/features/pg-owners";
import { SmartWalletSection } from "@/features/smart-wallet";

export default function HomePage() {
  return (
    <>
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
