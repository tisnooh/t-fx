import React from "react";
import Header from "@/components/tfx/Header";
import Hero from "@/components/tfx/Hero";
import ProblemSection from "@/components/tfx/ProblemSection";
import SolutionSection from "@/components/tfx/SolutionSection";
import IndicatorSection from "@/components/tfx/IndicatorSection";
import MethodSection from "@/components/tfx/MethodSection";
import PricingSection from "@/components/tfx/PricingSection";
import ForWhoSection from "@/components/tfx/ForWhoSection";
import HowItWorks from "@/components/tfx/HowItWorks";
import TransparencySection from "@/components/tfx/TransparencySection";
import FaqSection from "@/components/tfx/FaqSection";
import RiskWarning from "@/components/tfx/RiskWarning";
import FinalCta from "@/components/tfx/FinalCta";
import Footer from "@/components/tfx/Footer";

export default function Landing() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-[#F8FAFC] overflow-x-hidden" data-testid="tfx-landing">
      {/* Ambient background blobs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="tfx-blob bg-blue-600" style={{ top: "-10%", left: "-10%", width: "520px", height: "520px" }} />
        <div className="tfx-blob bg-cyan-500" style={{ top: "30%", right: "-15%", width: "480px", height: "480px", opacity: 0.22 }} />
        <div className="tfx-blob bg-blue-500" style={{ bottom: "-15%", left: "20%", width: "560px", height: "560px", opacity: 0.18 }} />
      </div>

      <Header />
      <main className="relative z-10">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <IndicatorSection />
        <MethodSection />
        <PricingSection />
        <ForWhoSection />
        <HowItWorks />
        <TransparencySection />
        <FaqSection />
        <RiskWarning />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
