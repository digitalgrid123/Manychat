"use client";
import { useState } from "react";
import { HeroSection } from "./Hero";
import TestimonialsSection from "./TestimonialsSection/TestimonialsSection";
import InstagramGrowthSection from "./InstagramGrowthSection/InstagramGrowthSection";
import FeaturesCarousel from "./FeaturesCarousel/FeaturesCarousel";
import InstagramWorkTimeSection from "./InstagramWorkTimeSection/InstagramWorkTimeSection";
import InstagramTodayGrowthSection from "./InstagramTodayGrowthSection/InstagramTodayGrowthSection";
import InteractiveTemplateSection from "./InteractiveTemplateSection/InteractiveTemplateSection";
import InstagramSteps from "./InstagramSteps/InstagramSteps";
import FAQAccordion from "./FAQAccordion/FAQAccordion";
import { PrivacyBanner } from "../common/PrivacyBanner/PrivacyBanner";

export default function Landing() {
  const [showPrivacy, setShowPrivacy] = useState(true);

  const handleClosePrivacyBanner = () => {
    setShowPrivacy(false);
  };

  return (
    <div className="relative min-h-screen">
      <HeroSection />
      <TestimonialsSection />
      <InstagramGrowthSection />
      <FeaturesCarousel />
      <InstagramWorkTimeSection />
      <InstagramTodayGrowthSection />
      <InteractiveTemplateSection />
      <InstagramSteps />
      <FAQAccordion />

      <PrivacyBanner
        isVisible={showPrivacy}
        onClose={handleClosePrivacyBanner}
      />
    </div>
  );
}
