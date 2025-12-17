import React, { Suspense, lazy } from "react";

const Header = lazy(() => import("@/components/Header"));
const Hero = lazy(() => import("@/components/Hero"));
const MedicalAreas = lazy(() => import("@/components/MedicalAreas"));
const FeaturedCarousel = lazy(() => import("@/components/FeaturedCarousel"));
const LatestUpdates = lazy(() => import("@/components/LatestUpdates"));
const QuickUpdate = lazy(() => import("@/components/QuickUpdate"));
const InteractiveFeed = lazy(() => import("@/components/InteractiveFeed"));
const Community = lazy(() => import("@/components/Community"));
const PricingPlans = lazy(() => import("@/components/PricingPlans"));
const AboutUs = lazy(() => import("@/components/AboutUs"));
const Supporters = lazy(() => import("@/components/Supporters"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  return (
    <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Carregando...</div>}>
      <div className="min-h-screen">
        <Header />
        <Hero />
        <MedicalAreas />
        <FeaturedCarousel />
        <LatestUpdates />
        <QuickUpdate />
        <InteractiveFeed />
        <Community />
        <PricingPlans />
        <AboutUs />
        <Supporters />
        <Footer />
      </div>
    </Suspense>
  );
};

export default Index;