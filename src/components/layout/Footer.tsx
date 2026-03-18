"use client";
import Link from "next/link";
import { Zap, Twitter, Github, Linkedin, Mail, ArrowRight } from "lucide-react";

const links = {
  platform: [
    { label: "Opportunities", href: "/opportunities" },
    { label: "Companies", href: "/companies" },
    { label: "Analytics", href: "/analytics" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  features: [
    { label: "AI Resume Analyzer", href: "/resume-analyzer" },
    { label: "Skill Map", href: "/skill-map" },
    { label: "Interview Room", href: "/interview" },
    { label: "Leaderboard", href: "/leaderboard" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

export default function Footer() {
  return (
    <>
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)", marginTop: "80px" }} />

      {/* CTA Strip */}
      <div style={{ paddingTop: "140px", paddingBottom: "140px" }}>
        <div className="container-main max-w-7xl mx-auto px-4">
          <div className="p-10 md:py-12 md:px-16 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden" style={{ background: "rgba(79,70,229,0.05)", border: "1px solid rgba(79,70,229,0.1)" }}>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 opacity-50 pointer-events-none" />
            <div className="relative z-10 text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold mb-3">Ready to land your <span className="text-gradient">dream job?</span></h3>
              <p className="text-lg" style={{ color: "var(--text-secondary)" }}>Join thousands of students getting hired by top companies.</p>
            </div>
            <Link href="/opportunities" className="relative z-10">
              <button className="btn-primary flex items-center gap-2 whitespace-nowrap text-lg px-6 py-3">
                Explore Opportunities <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </div>
      </div>

      <footer className="relative pb-20 px-4 overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "80px" }}>
        <div className="orb w-96 h-64 bottom-0 left-1/4 glow-pulse" style={{ background: "rgba(79,70,229,0.04)", filter: "blur(60px)" }} />

        <div className="container-main max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}>
                <Zap size={18} className="text-white" />
              </div>
              <span className="font-bold text-xl" style={{ fontFamily: "var(--font-poppins)" }}>
                Place<span className="text-gradient">IQ</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "var(--text-secondary)" }}>
              The next-generation AI-powered placement and internship portal. Connecting students with dream opportunities through intelligent matching.
            </p>
            <div className="flex gap-3">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-muted)" }}>
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{section}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm transition-colors hover:text-white" style={{ color: "var(--text-secondary)" }}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © 2026 PlaceIQ. Built with ❤️ for students everywhere.
          </p>
          <div className="flex gap-6 text-xs" style={{ color: "var(--text-muted)" }}>
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
      </footer>
    </>
  );
}
