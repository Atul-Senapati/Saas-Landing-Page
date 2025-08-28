"use client";
import { TopNavbar } from "@/components/landingPage/topNavnar";
import HeroSection from "@/components/landingPage/HeroSection";
import { ReactLenis } from "lenis/react";
import Features from "@/components/landingPage/Features";
import DeepPages from "@/components/landingPage/OverviewSections/DeepPages";
import OptionMenu from "@/components/landingPage/OverviewSections/OptionMenu";
import FAQ from "@/components/landingPage/FAQ";
import Footer from "@/components/landingPage/Footer";
import CallToAction from "@/components/landingPage/CallToAction";
import BlogSection from "@/components/landingPage/BlogSection";
// import { NestedFeatures } from "@/components/landingPage/NestedFeatures";
import FlowDiagram from "@/components/landingPage/PixieFlow/FlowGrid";
export default function LandingPage() {
  const customScrollbarStyles = `
    ::-webkit-scrollbar {
      width: 10px;
    }
    ::-webkit-scrollbar-track {
       padding-right: 5px;
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background-color: black;
      border-radius: 100px;
    }
  `;
  return (
    <ReactLenis root>
      <div className="overflow-y-auto h-fit overflow-x-hidden bg-slate-100 font-poppins -ml-16">
        <style>{customScrollbarStyles}</style>
        <TopNavbar />
        <HeroSection />
        <Features />
        <DeepPages />
        <OptionMenu />
        <FlowDiagram />
        {/* <NestedFeatures /> */}
        <BlogSection />
        <FAQ />
        <CallToAction />
        <Footer />
      </div>
    </ReactLenis>
  );
}
