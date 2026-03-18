"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";
import StatsSection from "@/components/sections/StatsSection";
import OpportunitiesSection from "@/components/sections/OpportunitiesSection";
import CompaniesPreview from "@/components/sections/CompaniesPreview";
import FeatureHighlights from "@/components/sections/FeatureHighlights";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import Footer from "@/components/layout/Footer";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function HomePage() {
  return (
    <div className="animated-bg grid-lines" style={{ overflowX: "hidden" }}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Ambient orbs */}
        <div className="orb w-96 h-96 top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 glow-pulse" style={{ background: "rgba(79,70,229,0.12)" }} />
        <div className="orb w-80 h-80 bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 glow-pulse" style={{ background: "rgba(6,182,212,0.1)", animationDelay: "1s" }} />
        <div className="orb w-64 h-64 top-1/3 right-1/3 glow-pulse" style={{ background: "rgba(124,58,237,0.1)", animationDelay: "2s" }} />

        {/* 3D Canvas */}
        <HeroScene />

        {/* Hero Content */}
        <div className="relative z-10 text-center w-full flex flex-col items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="chip chip-primary">
              <Sparkles size={12} /> AI-Powered Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-8 max-w-4xl"
            style={{ fontFamily: "var(--font-poppins)", letterSpacing: "-0.02em" }}
          >
            Your Gateway to{" "}
            <span className="text-gradient block">Internships &amp;</span>
            Dream Placements
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--text-secondary)", marginBottom: "60px" }}
          >
            Discover opportunities, analyze your resume with AI, and land your dream career.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{ marginBottom: "60px" }}
          >
            <Link href="/opportunities">
              <button
                className="btn-primary text-base px-8 py-4 flex items-center gap-2 group"
                style={{ fontSize: "16px" }}
              >
                Explore Opportunities
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </Link>
            <Link href="/resume-analyzer">
              <button className="btn-ghost text-base px-8 py-4 flex items-center gap-2 group">
                <Sparkles size={18} className="text-gradient" />
                Analyze Resume
              </button>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="flex flex-wrap justify-center gap-8"
            style={{ marginTop: "40px" }}
          >
            {[
              { label: "Students Placed", value: "50,000+" },
              { label: "Companies", value: "2,000+" },
              { label: "Avg Package", value: "₹12 LPA" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-gradient">{s.value}</div>
                <div className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: "var(--text-muted)" }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 rounded-full"
            style={{ background: "linear-gradient(to bottom, var(--primary), transparent)" }}
          />
        </motion.div>
      </section>

      {/* Sections */}
      <StatsSection />
      <OpportunitiesSection />
      <CompaniesPreview />
      <FeatureHighlights />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
