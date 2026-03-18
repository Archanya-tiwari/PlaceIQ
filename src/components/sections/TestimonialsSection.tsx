"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", role: "SDE Intern @ Google", college: "IIT Delhi", text: "PlaceIQ's AI resume analyzer gave me actionable feedback in seconds. The 3D skill map helped me identify gaps I never knew I had. Got my Google internship in 3 weeks!", rating: 5, avatar: "PS", color: "#4285F4" },
  { name: "Arjun Mehta", role: "Full Stack Dev @ Microsoft", college: "NIT Trichy", text: "The AI job matching is uncanny. It found a Microsoft opening that perfectly matched my skills. The interview room with live coding really prepared me for the real thing.", rating: 5, avatar: "AM", color: "#00BCF2" },
  { name: "Sneha Patel", role: "Data Scientist @ Razorpay", college: "BITS Pilani", text: "The gamified skill tracking kept me motivated throughout my placement season. Loved the 3D globe — found remote opportunities I wouldn't have discovered otherwise.", rating: 5, avatar: "SP", color: "#635BFF" },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="section">
      <div className="orb w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-pulse" style={{ background: "rgba(124,58,237,0.04)", filter: "blur(80px)" }} />

      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center flex flex-col items-center justify-center"
          style={{ gap: '24px', marginBottom: '80px' }}
        >
          <span className="chip chip-primary inline-flex">Success Stories</span>
          <h2 className="text-4xl md:text-5xl font-bold text-center leading-tight" style={{ fontFamily: "var(--font-poppins)" }}>
            Placed with <span className="text-gradient">PlaceIQ</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card relative overflow-hidden group"
            >
              <Quote size={32} className="absolute top-8 right-8 opacity-10" style={{ color: t.color }} />

              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400" fill="currentColor" />
                ))}
              </div>

              <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: `${t.color}15`, border: `1px solid ${t.color}30`, color: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{t.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{t.role} · {t.college}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
