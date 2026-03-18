"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Globe, Code2, Trophy, Target, Zap } from "lucide-react";

const features = [
  { icon: Brain, title: "AI Resume Analyzer", description: "Upload your resume and get instant AI-powered feedback, ATS score, and improvement suggestions.", color: "#818cf8", href: "/resume-analyzer", tag: "AI Powered" },
  { icon: Target, title: "Smart Job Matching", description: "Our AI matches you to jobs with up to 95% accuracy using skill fingerprinting and semantic analysis.", color: "#06b6d4", href: "/opportunities", tag: "ML Model" },
  { icon: Globe, title: "Global Heatmap", description: "Explore a 3D interactive globe showing real-time hiring activity across countries and cities.", color: "#7c3aed", href: "/globe", tag: "3D Globe" },
  { icon: Code2, title: "Interview Room", description: "Practice with live coding challenges, AI feedback, and real interview simulations with Monaco editor.", color: "#34d399", href: "/interview", tag: "Live Coding" },
  { icon: Trophy, title: "Skill Universe", description: "Unlock skill orbs, earn badges, and climb the campus leaderboard in our gamified ecosystem.", color: "#fbbf24", href: "/leaderboard", tag: "Gamified" },
  { icon: Zap, title: "3D Skill Map", description: "Visualize your skill graph in 3D, see knowledge gaps, and get AI recommendations to upskill.", color: "#f472b6", href: "/skill-map", tag: "3D Graph" },
];

export default function FeatureHighlights() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="section">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, rgba(13,13,31,0.5) 50%, transparent)" }} />

      <div className="container-main relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center flex flex-col items-center justify-center"
          style={{ gap: '24px', marginBottom: '80px' }}
        >
          <span className="chip chip-accent inline-flex">Platform Features</span>
          <h2 className="text-4xl md:text-5xl font-bold text-center leading-tight" style={{ fontFamily: "var(--font-poppins)" }}>
            Everything You Need to <span className="text-gradient">Land Your Dream Job</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.a
                key={f.title}
                href={f.href}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card group cursor-pointer block relative overflow-hidden"
                style={{ textDecoration: "none" }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[20px]" style={{ background: `radial-gradient(circle at 0% 0%, ${f.color}08, transparent 60%)` }} />

                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${f.color}12`, border: `1px solid ${f.color}25` }}>
                    <Icon size={22} style={{ color: f.color }} />
                  </div>
                  <span className="chip" style={{ background: `${f.color}10`, border: `1px solid ${f.color}20`, color: f.color }}>
                    {f.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors" style={{ color: "var(--text-primary)" }}>
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                  {f.description}
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: f.color }}>
                  Explore <span>→</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
