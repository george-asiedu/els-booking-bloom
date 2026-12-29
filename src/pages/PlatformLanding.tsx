// The platform's own marketing page (the apex domain), in the
// studio-homepage-look layout. Each section lives in src/pages/landing/ and
// owns whatever state it needs.
import type { ReactNode } from "react";
import { NavSection } from "./landing/LandingNav";
import { useHideSplashWhen } from "@/lib/splash";
import { BackToTop } from "@/components/BackToTop";
import { StorefrontsSection } from "./landing/ShowcaseSections";
import { LoyaltyReviewsSection } from "./landing/ProductSections";
import { PlatformMetricsSection } from "./landing/TrustSections";
import { ServicesSection } from "./landing/ServicesSection";
import { StickySetupCta } from "./landing/StickySetupCta";
import { MarketplaceSection } from "./landing/MarketplaceSection";
import { PricingSection, TrainingSection, FaqSection, FooterSection } from "./landing/ClosingSections";
import {
  PhotoHero,
  WhyRow,
  ApproachSplit,
  FeaturedCards,
  DifferenceBand,
  TypesCarousel,
  StepsBand,
  PhotoCta,
  TestimonialsSection,
} from "./landing/HomeLook";

const MoreOnWider = ({ children }: { children: ReactNode }) => <div className="hidden md:block">{children}</div>;

const PlatformLanding = () => {
  // Everything above the fold is static, so the page is ready once it renders.
  useHideSplashWhen(true);
  return (
    <div className="landing-light min-h-screen bg-background text-foreground">
      <NavSection />
      <PhotoHero />
      <ServicesSection />
      <WhyRow />
      {/* On phones the page keeps what a visitor needs to decide: what it is, what
          they get, how it starts, the price and the answers. The longer
          storytelling sections show from tablet width up. */}
      <MoreOnWider><ApproachSplit /></MoreOnWider>
      <FeaturedCards />
      <MoreOnWider><DifferenceBand /></MoreOnWider>
      <MoreOnWider><TypesCarousel /></MoreOnWider>
      <MoreOnWider><StorefrontsSection /></MoreOnWider>
      <MarketplaceSection />
      <PlatformMetricsSection />
      <StepsBand />
      <MoreOnWider><LoyaltyReviewsSection /></MoreOnWider>
      <TestimonialsSection />
      <PricingSection />
      <MoreOnWider><TrainingSection /></MoreOnWider>
      <FaqSection />
      <PhotoCta />
      <FooterSection />
      {/* Room so the pinned button never covers the footer on phones. */}
      <div className="h-20 lg:hidden" aria-hidden />
      <BackToTop className="bottom-24 lg:bottom-6" />
      <StickySetupCta />
    </div>
  );
};

export default PlatformLanding;
