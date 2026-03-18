"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, DollarSign, ArrowRight, Bookmark, Star } from "lucide-react";
import Link from "next/link";
import Tilt from "react-parallax-tilt";

const jobs = [
  { id: 1, company: "Google", role: "Software Engineering Intern", type: "Internship", location: "Bangalore, India", salary: "₹80,000/mo", duration: "3 months", skills: ["Python", "ML", "TensorFlow"], match: 92, logo: "G", logoColor: "#4285F4", posted: "2 days ago" },
  { id: 2, company: "Microsoft", role: "Full Stack Developer", type: "Full-time", location: "Hyderabad, India", salary: "₹32 LPA", duration: "Permanent", skills: ["React", "Node.js", "Azure"], match: 88, logo: "M", logoColor: "#00BCF2", posted: "1 day ago" },
  { id: 3, company: "Stripe", role: "Frontend Engineer", type: "Full-time", location: "Remote", salary: "₹45 LPA", duration: "Permanent", skills: ["React", "TypeScript", "CSS"], match: 95, logo: "S", logoColor: "#635BFF", posted: "5 hours ago" },
  { id: 4, company: "Razorpay", role: "Product Manager Intern", type: "Internship", location: "Bangalore, India", salary: "₹50,000/mo", duration: "6 months", skills: ["SQL", "Analytics", "Figma"], match: 79, logo: "R", logoColor: "#2D6CDF", posted: "3 days ago" },
  { id: 5, company: "OpenAI", role: "ML Research Intern", type: "Internship", location: "Remote", salary: "$8,000/mo", duration: "4 months", skills: ["Python", "PyTorch", "LLMs"], match: 85, logo: "O", logoColor: "#10A37F", posted: "1 week ago" },
  { id: 6, company: "Flipkart", role: "Data Scientist", type: "Full-time", location: "Bangalore, India", salary: "₹28 LPA", duration: "Permanent", skills: ["Python", "Spark", "ML"], match: 81, logo: "F", logoColor: "#F9A825", posted: "4 days ago" },
];

function JobCard({ job, index }: { job: typeof jobs[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Tilt
        glareEnable
        glareMaxOpacity={0.04}
        glareColor="#818cf8"
        glarePosition="all"
        glareBorderRadius="20px"
        tiltMaxAngleX={4}
        tiltMaxAngleY={4}
        scale={1.01}
        transitionSpeed={600}
      >
        <div className="glass-card h-full group cursor-pointer relative overflow-hidden flex flex-col">

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg flex-shrink-0"
                style={{ background: `${job.logoColor}15`, border: `1px solid ${job.logoColor}30`, color: job.logoColor }}
              >
                {job.logo}
              </div>
              <div>
                <div className="text-sm mb-0.5" style={{ color: "var(--text-secondary)" }}>{job.company}</div>
                <h3 className="font-semibold text-[15px] leading-snug">{job.role}</h3>
              </div>
            </div>
            <button className="p-2 rounded-lg hover:bg-white/5 transition-colors opacity-40 group-hover:opacity-100" style={{ color: "var(--text-muted)" }}>
              <Bookmark size={16} />
            </button>
          </div>

          {/* Details */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6 text-[13px]" style={{ color: "var(--text-secondary)" }}>
            <span className="flex items-center gap-1.5"><MapPin size={13} /> {job.location}</span>
            <span className="flex items-center gap-1.5"><DollarSign size={13} /> {job.salary}</span>
            <span className="flex items-center gap-1.5"><Clock size={13} /> {job.duration}</span>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {job.skills.map((skill) => (
              <span key={skill} className="chip chip-primary">{skill}</span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-auto pt-5 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-3">
              <span className={`chip ${job.type === "Internship" ? "chip-accent" : "chip-green"}`}>
                {job.type}
              </span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>{job.posted}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star size={13} className="text-yellow-400" fill="currentColor" />
              <span className="text-xs font-semibold" style={{ color: "#fbbf24" }}>{job.match}%</span>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}

export default function OpportunitiesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true });

  return (
    <section className="section">
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center flex flex-col items-center mb-16">
          <motion.div
            className="flex flex-col items-center justify-center text-center"
            style={{ gap: '24px', marginBottom: '80px' }}
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="chip chip-accent inline-flex">Live Opportunities</span>
            <h2
              className="text-4xl md:text-5xl font-bold text-center leading-tight"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Trending <span className="text-gradient">Jobs & Internships</span>
            </h2>
            <p className="text-center max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>Curated roles from top companies, matched to your skills</p>
          </motion.div>
        </div>

        {/* Grid — 3 col desktop, 2 col tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-24 lg:gap-10">
          {jobs.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="flex justify-center w-full"
          style={{ marginTop: '80px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Link href="/opportunities">
            <button className="btn-ghost flex items-center justify-center gap-2 mx-auto">
              View All <ArrowRight size={16} />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
