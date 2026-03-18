"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/companies", label: "Companies" },
  { href: "/analytics", label: "Analytics" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/skill-map", label: "Skill Map" },
  { href: "/globe", label: "Globe" },
  { href: "/interview", label: "Interview Room" },
  { href: "/leaderboard", label: "Leaderboard" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(5, 5, 15, 0.85)"
            : "rgba(5, 5, 15, 0.4)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid rgba(79, 70, 229, 0.2)"
            : "1px solid rgba(255,255,255,0.05)",
          boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.4)" : "none",
        }}
      >
        <div
          className="max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-10 lg:px-16 py-3.5"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center pulse-glow-anim"
              style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
            >
              <Zap size={18} className="text-white" />
            </div>
            <span
              className="font-bold text-xl tracking-tight"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Place<span className="text-gradient">IQ</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 7).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 group"
                style={{
                  color: pathname === link.href ? "var(--accent-neon)" : "var(--text-secondary)",
                }}
              >
                {pathname === link.href && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: "rgba(79,70,229,0.15)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 group-hover:text-white transition-colors">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/login">
              <button className="btn-ghost text-sm py-2 px-4">Login</button>
            </Link>
            <Link href="/signup">
              <button className="btn-primary text-sm py-2 px-5 flex items-center gap-2">
                Get Started <ChevronRight size={14} />
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: "var(--text-primary)", background: "rgba(79,70,229,0.1)" }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 pt-24 px-4"
            style={{ background: "rgba(5, 5, 15, 0.97)", backdropFilter: "blur(20px)" }}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between p-4 rounded-xl text-lg font-medium transition-all"
                    style={{
                      background: pathname === link.href ? "rgba(79,70,229,0.2)" : "rgba(255,255,255,0.03)",
                      color: pathname === link.href ? "var(--accent-neon)" : "var(--text-primary)",
                    }}
                  >
                    {link.label}
                    <ChevronRight size={16} />
                  </Link>
                </motion.div>
              ))}
              <div className="flex gap-3 mt-8">
                <Link href="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <button className="btn-ghost w-full">Login</button>
                </Link>
                <Link href="/signup" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <button className="btn-primary w-full">Get Started</button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
