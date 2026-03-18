"use client";
import { motion } from "framer-motion";
import { Trophy, Medal, Crown, Star, TrendingUp, Zap, Award, ChevronUp, ChevronDown } from "lucide-react";
import Footer from "@/components/layout/Footer";

const leaderboard = [
  { rank: 1, name: "Priya Sharma", college: "IIT Delhi", xp: 12450, streak: 45, skills: 28, badge: "Diamond", avatar: "PS", change: 0 },
  { rank: 2, name: "Arjun Mehta", college: "NIT Trichy", xp: 11200, streak: 38, skills: 24, badge: "Platinum", avatar: "AM", change: 1 },
  { rank: 3, name: "Sneha Patel", college: "BITS Pilani", xp: 10800, streak: 42, skills: 26, badge: "Platinum", avatar: "SP", change: -1 },
  { rank: 4, name: "Rahul Kumar", college: "IIT Bombay", xp: 9950, streak: 30, skills: 22, badge: "Gold", avatar: "RK", change: 2 },
  { rank: 5, name: "Ananya Gupta", college: "DTU Delhi", xp: 9400, streak: 28, skills: 20, badge: "Gold", avatar: "AG", change: 0 },
  { rank: 6, name: "Vikram Singh", college: "IIT Madras", xp: 8800, streak: 25, skills: 19, badge: "Gold", avatar: "VS", change: -2 },
  { rank: 7, name: "Maya Reddy", college: "IIIT Hyderabad", xp: 8200, streak: 22, skills: 18, badge: "Silver", avatar: "MR", change: 1 },
  { rank: 8, name: "Karthik Nair", college: "VIT Vellore", xp: 7600, streak: 20, skills: 17, badge: "Silver", avatar: "KN", change: 3 },
  { rank: 9, name: "Deepika Joshi", college: "NIT Surathkal", xp: 7100, streak: 18, skills: 15, badge: "Silver", avatar: "DJ", change: -1 },
  { rank: 10, name: "Aditya Verma", college: "BITS Goa", xp: 6800, streak: 16, skills: 14, badge: "Bronze", avatar: "AV", change: 0 },
];

const badgeColors: Record<string, string> = {
  Diamond: "#b9f2ff",
  Platinum: "#e5e7eb",
  Gold: "#fbbf24",
  Silver: "#94a3b8",
  Bronze: "#cd7f32",
};

const rankIcons: Record<number, typeof Crown> = {
  1: Crown,
  2: Medal,
  3: Award,
};

const achievements = [
  { label: "First Interview", icon: "🎯", desc: "Complete your first mock interview", color: "#34d399" },
  { label: "Skill Master", icon: "⚡", desc: "Unlock 20 skills in your skill map", color: "#818cf8" },
  { label: "Code Warrior", icon: "⚔️", desc: "Solve 50 coding challenges", color: "#f472b6" },
  { label: "Globe Trotter", icon: "🌍", desc: "Apply to companies in 5+ countries", color: "#fbbf24" },
  { label: "Resume Pro", icon: "📄", desc: "Achieve 90%+ resume score", color: "#06b6d4" },
  { label: "30-Day Streak", icon: "🔥", desc: "Maintain a 30-day activity streak", color: "#f87171" },
];

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)", paddingTop: "120px" }}>
      <div className="orb w-80 h-80 top-40 right-1/4 glow-pulse" style={{ background: "rgba(251,191,36,0.06)", filter: "blur(80px)" }} />

      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center flex flex-col items-center justify-center mb-12">
          <span className="chip chip-primary mb-4 inline-flex">Hall of Fame</span>
          <h1 className="text-5xl font-black mt-3 mb-4 text-center" style={{ fontFamily: "var(--font-poppins)" }}>
            Campus <span className="text-gradient">Leaderboard</span>
          </h1>
          <p className="text-center max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>Earn XP, unlock skills, and compete with peers across campuses</p>
        </motion.div>

        {/* Top 3 Podium */}
        <div className="flex justify-center items-end gap-4 mb-12">
          {[leaderboard[1], leaderboard[0], leaderboard[2]].map((p, idx) => {
            const podiumHeight = idx === 1 ? "h-48" : idx === 0 ? "h-40" : "h-32";
            const rank = p.rank;
            const RankIcon = rankIcons[rank] || Star;
            const size = rank === 1 ? "w-20 h-20 text-2xl" : "w-16 h-16 text-xl";
            return (
              <motion.div key={p.name} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.15 }} className="flex flex-col items-center">
                <div className={`${size} rounded-2xl flex items-center justify-center font-bold mb-3 relative`} style={{ background: `${badgeColors[p.badge]}20`, border: `2px solid ${badgeColors[p.badge]}50`, color: badgeColors[p.badge] }}>
                  {p.avatar}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: rank === 1 ? "linear-gradient(135deg, #fbbf24, #f59e0b)" : rank === 2 ? "linear-gradient(135deg, #94a3b8, #64748b)" : "linear-gradient(135deg, #cd7f32, #a0522d)" }}>
                    <RankIcon size={12} className="text-white" />
                  </div>
                </div>
                <div className="text-sm font-bold mb-1">{p.name}</div>
                <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{p.college}</div>
                <div className="text-xs font-bold" style={{ color: badgeColors[p.badge] }}>{p.xp.toLocaleString()} XP</div>
                <div className={`${podiumHeight} w-28 mt-3 rounded-t-xl flex items-start justify-center pt-3`} style={{ background: `linear-gradient(to bottom, ${badgeColors[p.badge]}15, transparent)`, border: `1px solid ${badgeColors[p.badge]}25`, borderBottom: "none" }}>
                  <span className="text-3xl font-black" style={{ color: badgeColors[p.badge] }}>#{rank}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {/* Leaderboard Table */}
          <div className="lg:col-span-2">
            <div className="glass-card overflow-hidden">
              <div className="p-5 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <h3 className="font-bold text-lg">Top Performers</h3>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Updated in real-time</span>
              </div>
              {leaderboard.map((p, i) => (
                <motion.div key={p.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.02]" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <div className="w-8 text-center font-bold text-sm" style={{ color: i < 3 ? badgeColors[p.badge] : "var(--text-muted)" }}>
                    {i < 3 ? <span>#{p.rank}</span> : p.rank}
                  </div>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: `${badgeColors[p.badge]}18`, color: badgeColors[p.badge] }}>
                    {p.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">{p.name}</div>
                    <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{p.college}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm" style={{ color: badgeColors[p.badge] }}>{p.xp.toLocaleString()}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>XP</div>
                  </div>
                  <div className="w-6 flex items-center justify-center">
                    {p.change > 0 && <ChevronUp size={14} className="text-green-400" />}
                    {p.change < 0 && <ChevronDown size={14} className="text-red-400" />}
                    {p.change === 0 && <span className="text-xs" style={{ color: "var(--text-muted)" }}>—</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="font-bold text-lg mb-4">Collectible Achievements</h3>
            <div className="space-y-3">
              {achievements.map((a, i) => (
                <motion.div key={a.label} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ x: 4 }} className="glass-card p-4 flex items-center gap-3 cursor-default group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${a.color}15`, border: `1px solid ${a.color}25` }}>
                    {a.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{a.label}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{a.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
