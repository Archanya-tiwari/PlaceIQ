"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MapPin, Clock, DollarSign, Bookmark, Star, ChevronDown } from "lucide-react";
import Tilt from "react-parallax-tilt";
import Footer from "@/components/layout/Footer";

const allJobs = [
  { id: 1, company: "Google", role: "Software Engineering Intern", type: "Internship", location: "Bangalore, India", salary: "₹80,000/mo", duration: "3 months", skills: ["Python", "ML", "TensorFlow"], match: 92, logo: "G", logoColor: "#4285F4", posted: "2 days ago", description: "Join Google's engineering team building next-gen ML infrastructure." },
  { id: 2, company: "Microsoft", role: "Full Stack Developer", type: "Full-time", location: "Hyderabad, India", salary: "₹32 LPA", duration: "Permanent", skills: ["React", "Node.js", "Azure"], match: 88, logo: "M", logoColor: "#00BCF2", posted: "1 day ago", description: "Build scalable cloud solutions with Microsoft Azure." },
  { id: 3, company: "Stripe", role: "Frontend Engineer", type: "Full-time", location: "Remote", salary: "₹45 LPA", duration: "Permanent", skills: ["React", "TypeScript", "CSS"], match: 95, logo: "S", logoColor: "#635BFF", posted: "5 hours ago", description: "Build beautiful financial UIs for millions of users worldwide." },
  { id: 4, company: "Razorpay", role: "Product Manager Intern", type: "Internship", location: "Bangalore, India", salary: "₹50,000/mo", duration: "6 months", skills: ["SQL", "Analytics", "Figma"], match: 79, logo: "R", logoColor: "#2D6CDF", posted: "3 days ago", description: "Drive product decisions for India's leading fintech platform." },
  { id: 5, company: "OpenAI", role: "ML Research Intern", type: "Internship", location: "Remote", salary: "$8,000/mo", duration: "4 months", skills: ["Python", "PyTorch", "LLMs"], match: 85, logo: "O", logoColor: "#10A37F", posted: "1 week ago", description: "Work on cutting-edge AI research with the OpenAI team." },
  { id: 6, company: "Flipkart", role: "Data Scientist", type: "Full-time", location: "Bangalore, India", salary: "₹28 LPA", duration: "Permanent", skills: ["Python", "Spark", "ML"], match: 81, logo: "F", logoColor: "#F9A825", posted: "4 days ago", description: "Analyze billions of transactions and build predictive models." },
  { id: 7, company: "Amazon", role: "SDE-1", type: "Full-time", location: "Hyderabad, India", salary: "₹28 LPA", duration: "Permanent", skills: ["Java", "AWS", "Systems"], match: 84, logo: "A", logoColor: "#FF9900", posted: "6 hours ago", description: "Build distributed systems at massive scale." },
  { id: 8, company: "Swiggy", role: "Backend Engineer Intern", type: "Internship", location: "Bangalore, India", salary: "₹60,000/mo", duration: "3 months", skills: ["Go", "Kafka", "MongoDB"], match: 76, logo: "Sw", logoColor: "#FC8019", posted: "2 days ago", description: "Build the backbone of India's fastest food delivery system." },
  { id: 9, company: "Notion", role: "Design Engineer", type: "Full-time", location: "Remote", salary: "₹40 LPA", duration: "Permanent", skills: ["React", "Figma", "CSS"], match: 90, logo: "N", logoColor: "#FFFFFF", posted: "3 days ago", description: "Shape the future of collaborative productivity tools." },
];

const filters = ["All", "Internship", "Full-time", "Remote"];

export default function OpportunitiesPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = allJobs.filter((j) => {
    const matchSearch = j.role.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = activeFilter === "All" || j.type === activeFilter ||
      (activeFilter === "Remote" && j.location === "Remote");
    return matchSearch && matchFilter;
  });

  return (
    <div className="min-h-screen pb-0" style={{ background: "var(--background)", paddingTop: "120px" }}>
      {/* Ambient glow */}
      <div className="orb w-96 h-96 top-32 left-1/4 glow-pulse" style={{ background: "rgba(79,70,229,0.07)", filter: "blur(80px)" }} />

      <div className="container-main pb-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center flex flex-col items-center justify-center mb-10">
          <span className="chip chip-primary mb-4 inline-flex">Live Opportunities</span>
          <h1 className="text-5xl font-black mt-3 mb-4 text-center" style={{ fontFamily: "var(--font-poppins)" }}>
            Find Your <span className="text-gradient">Dream Role</span>
          </h1>
          <p className="text-center max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>Browse {allJobs.length}+ curated opportunities from top companies</p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mb-10 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search roles, companies, skills..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm outline-none transition-all"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", color: "var(--text-primary)" }}
            />
          </div>
          <div className="flex gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-4 py-3 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: activeFilter === f ? "linear-gradient(135deg, #4f46e5, #7c3aed)" : "rgba(255,255,255,0.04)",
                  color: activeFilter === f ? "white" : "var(--text-secondary)",
                  border: "1px solid",
                  borderColor: activeFilter === f ? "transparent" : "rgba(255,255,255,0.08)",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        <div className="mb-6 text-sm" style={{ color: "var(--text-muted)" }}>
          Showing <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{filtered.length}</span> opportunities
        </div>

        {/* Job Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {filtered.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Tilt glareEnable glareMaxOpacity={0.04} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.01} transitionSpeed={600} glareBorderRadius="16px">
                <div className="glass-card p-6 h-full group cursor-pointer hover:border-indigo-500/40 transition-all duration-400 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" style={{ background: "radial-gradient(circle at 50% 0%, rgba(79,70,229,0.05), transparent 70%)" }} />

                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold" style={{ background: `${job.logoColor}18`, border: `1px solid ${job.logoColor}35`, color: job.logoColor }}>
                        {job.logo}
                      </div>
                      <div>
                        <div className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{job.company}</div>
                        <h3 className="font-bold text-base leading-tight">{job.role}</h3>
                      </div>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-white/5 transition-colors" style={{ color: "var(--text-muted)" }}><Bookmark size={15} /></button>
                  </div>

                  <p className="text-xs mb-4 leading-relaxed" style={{ color: "var(--text-muted)" }}>{job.description}</p>

                  <div className="flex flex-wrap gap-2.5 mb-4 text-xs" style={{ color: "var(--text-secondary)" }}>
                    <span className="flex items-center gap-1"><MapPin size={11} />{job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign size={11} />{job.salary}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{job.duration}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {job.skills.map((s) => <span key={s} className="chip chip-primary text-xs py-0.5 px-2">{s}</span>)}
                  </div>

                  <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="flex items-center gap-2">
                      <span className={`chip text-xs py-0.5 px-2.5 ${job.type === "Internship" ? "chip-accent" : "chip-green"}`}>{job.type}</span>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{job.posted}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-yellow-400" fill="currentColor" />
                      <span className="text-xs font-semibold text-yellow-400">{job.match}%</span>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
