"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const companies = [
  { name: "Google", color: "#4285F4", logo: "G", openings: 23 },
  { name: "Microsoft", color: "#00BCF2", logo: "M", openings: 18 },
  { name: "Amazon", color: "#FF9900", logo: "A", openings: 31 },
  { name: "Meta", color: "#0866FF", logo: "f", openings: 15 },
  { name: "Apple", color: "#555555", logo: "", openings: 8 },
  { name: "Netflix", color: "#E50914", logo: "N", openings: 12 },
  { name: "Stripe", color: "#635BFF", logo: "S", openings: 9 },
  { name: "Figma", color: "#FF7262", logo: "F", openings: 6 },
  { name: "OpenAI", color: "#10A37F", logo: "O", openings: 14 },
  { name: "Notion", color: "#FFFFFF", logo: "N", openings: 5 },
  { name: "Zomato", color: "#E23744", logo: "Z", openings: 20 },
  { name: "Razorpay", color: "#2D6CDF", logo: "R", openings: 17 },
];

export default function CompaniesPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="section">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, transparent, rgba(79,70,229,0.02) 50%, transparent)" }}
      />

      <div className="container-main">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center flex flex-col items-center justify-center"
          style={{ gap: '24px', marginBottom: '80px' }}
        >
          <span className="chip chip-primary inline-flex">Top Recruiters</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-center leading-tight"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            World-Class <span className="text-gradient">Companies</span>
          </h2>
          <p style={{ color: "var(--text-secondary)" }} className="text-lg text-center max-w-xl mx-auto leading-relaxed">
            Partner with leading global and Indian companies actively recruiting from your campus
          </p>
        </motion.div>

        {/* Company Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8 mb-24">
          {companies.map((company, i) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ scale: 1.06, y: -4 }}
              className="group"
            >
              <div
                className="glass-card flex flex-col items-center gap-4 text-center cursor-pointer"
                style={{ borderColor: `${company.color}20` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${company.color}12`, border: `1px solid ${company.color}25`, color: company.color }}
                >
                  {company.logo}
                </div>
                <div>
                  <div className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{company.name}</div>
                  <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{company.openings} openings</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex justify-center"
          style={{ marginTop: '80px' }}
        >
          <Link href="/companies">
            <button className="btn-primary flex items-center gap-2">
              Explore All Companies <ArrowRight size={16} />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
