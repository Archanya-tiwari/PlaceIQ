"use client";
import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Users, Building2, Briefcase, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, label: "Students Placed", value: 50000, prefix: "", suffix: "+", color: "#818cf8" },
  { icon: Building2, label: "Companies Hiring", value: 2000, prefix: "", suffix: "+", color: "#06b6d4" },
  { icon: Briefcase, label: "Internships Posted", value: 15000, prefix: "", suffix: "+", color: "#7c3aed" },
  { icon: TrendingUp, label: "Highest Package", value: 48, prefix: "₹", suffix: " LPA", color: "#34d399" },
];

function AnimatedCounter({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsub = springValue.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.round(v).toLocaleString()}${suffix}`;
      }
    });
    return unsub;
  }, [springValue, prefix, suffix]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="relative group cursor-default"
    >
      <div className="glass-card text-center relative overflow-hidden">
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[20px]"
          style={{ background: `radial-gradient(circle at 50% 50%, ${stat.color}08, transparent 70%)` }}
        />

        {/* Icon */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{ background: `${stat.color}12`, border: `1px solid ${stat.color}25` }}
        >
          <Icon size={24} style={{ color: stat.color }} />
        </div>

        {/* Value */}
        <div
          className="text-4xl font-black mb-3"
          style={{ color: stat.color, fontFamily: "var(--font-poppins)" }}
        >
          <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
        </div>

        {/* Label */}
        <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {stat.label}
        </div>
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="section">
      {/* Background glow */}
      <div className="orb w-[600px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-pulse" style={{ background: "rgba(79,70,229,0.04)", filter: "blur(80px)" }} />

      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center flex flex-col items-center justify-center"
          style={{ gap: '24px', marginBottom: '80px' }}
        >
          <span className="chip chip-primary inline-flex">Platform Stats</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-center leading-tight"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Numbers That <span className="text-gradient">Inspire</span>
          </h2>
          <p style={{ color: "var(--text-secondary)" }} className="text-lg text-center max-w-xl mx-auto leading-relaxed">
            Real-time insights from our growing network of placement partners
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
