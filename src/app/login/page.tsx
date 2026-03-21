"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight, Github, ChromeIcon } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to sign in");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col w-full relative" style={{ background: "var(--background)" }}>
      {/* 80px absolute spacer block reserving the fixed header's space */}
      <div className="h-[80px] w-full shrink-0" />

      {/* Primary centered layout area */}
      <div className="flex-1 w-full flex items-center justify-center px-4 py-12 relative overflow-y-auto">
        {/* Ambient orbs */}
        <div className="orb w-96 h-96 top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 glow-pulse pointer-events-none" style={{ background: "rgba(79,70,229,0.1)" }} />
        <div className="orb w-80 h-80 bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 glow-pulse pointer-events-none" style={{ background: "rgba(6,182,212,0.08)", animationDelay: "1s" }} />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-10 md:p-12 w-full max-w-md relative z-50 flex flex-col gap-8"
          style={{ boxShadow: "0 20px 80px rgba(0,0,0,0.4)" }}
        >
        {/* Header Block */}
        <div>
          <div className="flex items-center gap-3 justify-center mb-6">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}>
              <Zap size={24} className="text-white" />
            </div>
            <span className="font-bold text-3xl" style={{ fontFamily: "var(--font-poppins)" }}>
              Place<span className="text-gradient">IQ</span>
            </span>
          </div>

          <h2 className="text-3xl font-bold text-center mb-3" style={{ fontFamily: "var(--font-poppins)" }}>Welcome Back</h2>
          <p className="text-center text-base" style={{ color: "var(--text-secondary)" }}>Sign in to your account to continue</p>
        </div>

        {/* Social login */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-medium transition-all hover:bg-white/[0.06]" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
            Google
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-medium transition-all hover:bg-white/[0.06]" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Github size={18} />
            GitHub
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
          <span className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>or continue with email</span>
          <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          {error && <div className="text-red-400 text-sm font-medium text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</div>}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pr-4 py-3.5 rounded-xl text-base outline-none transition-all focus:border-indigo-500/50"
                style={{ paddingLeft: "3rem", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", color: "var(--text-primary)" }}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pr-12 py-3.5 rounded-xl text-base outline-none transition-all focus:border-indigo-500/50"
                style={{ paddingLeft: "3rem", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", color: "var(--text-primary)" }}
              />
              <button onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

        <div className="flex items-center justify-between mt-[-8px]">
          <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-white transition-colors" style={{ color: "var(--text-secondary)" }}>
            <input type="checkbox" className="rounded border-gray-600 bg-transparent" /> Remember me
          </label>
          <a href="#" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">Forgot password?</a>
        </div>

        <div className="flex flex-col gap-6 mt-2">
          <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 disabled:opacity-70 disabled:cursor-not-allowed">
            {loading ? "Signing In..." : "Sign In"} {!loading && <ArrowRight size={18} />}
          </button>

          <p className="text-center text-sm" style={{ color: "var(--text-secondary)" }}>
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">Sign up</Link>
          </p>
        </div>
        </form>
      </motion.div>
      </div>
    </div>
  );
}
