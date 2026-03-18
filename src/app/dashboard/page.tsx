"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Clock, CheckCircle, XCircle, Bell, BookOpen, TrendingUp, Zap, Target, Award, ArrowRight, ChevronRight } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts";
import Footer from "@/components/layout/Footer";

const applications = [
  { company: "Google", role: "SDE Intern", status: "Interview", date: "Mar 15", color: "#4285F4", step: 3 },
  { company: "Stripe", role: "Frontend Eng", status: "Applied", date: "Mar 12", color: "#635BFF", step: 1 },
  { company: "Microsoft", role: "Full Stack Dev", status: "OA Pending", date: "Mar 10", color: "#00BCF2", step: 2 },
  { company: "OpenAI", role: "ML Intern", status: "Offer 🎉", date: "Mar 8", color: "#10A37F", step: 4 },
  { company: "Razorpay", role: "PM Intern", status: "Rejected", date: "Mar 5", color: "#2D6CDF", step: 0 },
];

const skillMatchData = [
  { skill: "React", value: 90 },
  { skill: "Node.js", value: 80 },
  { skill: "Python", value: 85 },
  { skill: "DSA", value: 75 },
  { skill: "System Design", value: 60 },
  { skill: "Cloud", value: 55 },
];

const recommendations = [
  { company: "Figma", role: "Design Engineer", match: 94, color: "#FF7262", skills: ["React", "CSS", "Figma"] },
  { company: "Notion", role: "Frontend Dev", match: 91, color: "#555", skills: ["React", "TypeScript"] },
  { company: "Vercel", role: "DX Engineer", match: 88, color: "#FFFFFF", skills: ["Next.js", "Node.js"] },
];

const STEPS = ["Applied", "OA", "Interview", "Offer"];

function PipelineCard({ app }: { app: typeof applications[0] }) {
  const isRejected = app.status === "Rejected";
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card p-5 relative overflow-hidden group"
      style={{ borderColor: isRejected ? "rgba(239,68,68,0.2)" : `${app.color}25` }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" style={{ background: `radial-gradient(circle at 0% 0%, ${app.color}06, transparent)` }} />

      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold" style={{ background: `${app.color}20`, color: app.color }}>
            {app.company[0]}
          </div>
          <div>
            <div className="font-bold text-sm">{app.role}</div>
            <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{app.company} · {app.date}</div>
          </div>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isRejected ? "bg-red-500/15 text-red-400" : app.step === 4 ? "bg-green-500/15 text-green-400" : "chip-primary"}`}>
          {app.status}
        </span>
      </div>

      {/* Progress */}
      {!isRejected && (
        <div className="flex items-center gap-1">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-1 flex-1">
              <div className="flex-1 h-1 rounded-full" style={{ background: i < app.step ? app.color : "rgba(255,255,255,0.08)" }} />
              {i === STEPS.length - 1 && (
                <div className="w-2 h-2 rounded-full" style={{ background: app.step >= 4 ? app.color : "rgba(255,255,255,0.1)" }} />
              )}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen pb-16" style={{ background: "var(--background)", overflowX: "hidden", paddingTop: "120px" }}>
      <div className="orb w-80 h-80 top-32 right-1/4 glow-pulse" style={{ background: "rgba(79,70,229,0.07)", filter: "blur(80px)" }} />

      <div className="container-main">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-lg font-bold text-white">A</div>
            <div className="text-left">
              <h1 className="text-3xl font-black" style={{ fontFamily: "var(--font-poppins)" }}>Welcome back, <span className="text-gradient">Arjun</span></h1>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>IIT Delhi · Computer Science · 2026</p>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button className="btn-ghost text-sm px-4 py-2.5 flex items-center gap-2"><Bell size={15} /> <span>Notifications</span> <span className="w-5 h-5 rounded-full bg-indigo-500 text-xs flex items-center justify-center text-white">3</span></button>
            <button className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2"><Zap size={15} /> AI Suggestions</button>
          </div>
        </motion.div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
          {[
            { icon: BookOpen, label: "Applied", value: "12", color: "#818cf8" },
            { icon: Clock, label: "In Interview", value: "3", color: "#06b6d4" },
            { icon: CheckCircle, label: "Offers", value: "1", color: "#34d399" },
            { icon: Target, label: "Profile Score", value: "87%", color: "#fbbf24" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: `${s.color}18` }}>
                  <Icon size={18} style={{ color: s.color }} />
                </div>
                <div className="text-2xl font-black" style={{ color: s.color, fontFamily: "var(--font-poppins)" }}>{s.value}</div>
                <div className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{s.label}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-14">
          {/* Application Pipeline */}
          <div className="lg:col-span-2">
            <h2 className="font-bold text-xl mb-6">Application Pipeline</h2>
            <div className="space-y-5">
              {applications.map((app, i) => (
                <motion.div key={app.company} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                  <PipelineCard app={app} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skill Radar */}
          <div>
            <h2 className="font-bold text-xl mb-6">Your Skill Profile</h2>
            <div className="glass-card mb-6">
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={skillMatchData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                  <Radar dataKey="value" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.3} strokeWidth={2} />
                  <Tooltip contentStyle={{ backgroundColor: "rgba(13,13,31,0.9)", border: "1px solid rgba(79,70,229,0.3)", borderRadius: "12px", color: "white" }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Profile completion */}
            <div className="glass-card">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-sm">Profile Completion</span>
                <span className="text-sm font-bold text-indigo-400">87%</span>
              </div>
              <div className="h-2 rounded-full mb-4" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="h-full rounded-full" style={{ width: "87%", background: "linear-gradient(90deg, #4f46e5, #06b6d4)" }} />
              </div>
              <div className="space-y-2 text-xs" style={{ color: "var(--text-muted)" }}>
                <div className="flex items-center gap-2">
                  <CheckCircle size={12} className="text-green-400" />Resume uploaded
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={12} className="text-green-400" />Skills added (12)
                </div>
                <div className="flex items-center gap-2">
                  <XCircle size={12} className="text-red-400" />GitHub connected
                </div>
                <div className="flex items-center gap-2">
                  <XCircle size={12} className="text-red-400" />Projects portfolio
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-xl flex items-center gap-2"><Zap size={18} className="text-indigo-400" /> AI Recommended for You</h2>
            <button className="btn-ghost text-sm px-4 py-2 flex items-center gap-1">View All <ChevronRight size={14} /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((r, i) => (
              <motion.div key={r.company} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} className="glass-card cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold" style={{ background: `${r.color}20`, color: r.color }}>{r.company[0]}</div>
                  <div className="flex items-center gap-1 text-xs font-bold text-yellow-400">
                    <Award size={12} fill="currentColor" /> {r.match}% match
                  </div>
                </div>
                <h3 className="font-semibold text-sm mb-1">{r.role}</h3>
                <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>{r.company}</p>
                <div className="flex flex-wrap gap-1.5">
                  {r.skills.map((s) => <span key={s} className="chip chip-primary text-xs py-0.5 px-2">{s}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
