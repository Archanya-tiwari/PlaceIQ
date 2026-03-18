"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Sparkles, CheckCircle, XCircle, AlertTriangle, Download, BarChart3, Target, Award } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts";
import Footer from "@/components/layout/Footer";

const mockAnalysis = {
  score: 78,
  atsScore: 72,
  skills: ["React", "Node.js", "Python", "MongoDB", "TypeScript", "Git"],
  missingKeywords: ["Docker", "Kubernetes", "AWS", "CI/CD", "System Design"],
  strengths: [
    "Strong technical skills section with relevant technologies",
    "Quantified achievements in work experience",
    "Clean, well-structured format",
    "Good project descriptions with impact metrics",
  ],
  improvements: [
    "Add more industry-specific keywords for ATS optimization",
    "Include a summary/objective section at the top",
    "Add certifications section (AWS, Google Cloud)",
    "Quantify more project outcomes with metrics",
    "Include links to GitHub and live project demos",
  ],
  radarData: [
    { category: "Technical Skills", score: 88 },
    { category: "Experience", score: 72 },
    { category: "Education", score: 85 },
    { category: "Projects", score: 90 },
    { category: "Keywords", score: 58 },
    { category: "Formatting", score: 82 },
  ],
};

export default function ResumeAnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof mockAnalysis | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setResult(null);
    }
  };

  const analyze = () => {
    if (!file) return;
    setAnalyzing(true);
    setTimeout(() => {
      setResult(mockAnalysis);
      setAnalyzing(false);
    }, 2500);
  };

  const scoreColor = (s: number) => s >= 80 ? "#34d399" : s >= 60 ? "#fbbf24" : "#f87171";

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", paddingTop: "120px" }}>
      <div className="orb w-96 h-96 top-32 left-1/3 glow-pulse" style={{ background: "rgba(124,58,237,0.06)", filter: "blur(80px)" }} />

      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center flex flex-col items-center justify-center mb-12">
          <span className="chip chip-primary mb-4 inline-flex"><Sparkles size={12} /> AI Powered</span>
          <h1 className="text-5xl font-black mt-3 mb-4 text-center" style={{ fontFamily: "var(--font-poppins)" }}>
            AI Resume <span className="text-gradient">Analyzer</span>
          </h1>
          <p style={{ color: "var(--text-secondary)" }} className="text-center max-w-lg mx-auto">
            Upload your resume to get instant AI-powered feedback, ATS compatibility score, and actionable improvement suggestions
          </p>
        </motion.div>

        {/* Upload area */}
        {!result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="max-w-xl mx-auto mb-16">
            <div
              onClick={() => inputRef.current?.click()}
              className="glass-card p-12 text-center cursor-pointer group hover:border-indigo-500/40 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" style={{ background: "radial-gradient(circle, rgba(79,70,229,0.06), transparent 70%)" }} />
              <input ref={inputRef} type="file" accept=".pdf,.doc,.docx,.txt" onChange={handleUpload} className="hidden" />

              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform" style={{ background: "rgba(79,70,229,0.15)", border: "1px solid rgba(79,70,229,0.3)" }}>
                <Upload size={28} className="text-indigo-400" />
              </div>

              {file ? (
                <>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FileText size={16} className="text-indigo-400" />
                    <span className="font-semibold">{file.name}</span>
                  </div>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>{(file.size / 1024).toFixed(1)} KB</p>
                </>
              ) : (
                <>
                  <h3 className="font-bold text-lg mb-2">Drop your resume here</h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Supports PDF, DOC, DOCX, TXT · Max 5MB</p>
                </>
              )}
            </div>

            {file && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-center">
                <button onClick={analyze} disabled={analyzing} className="btn-primary px-8 py-3.5 text-base flex items-center gap-2 mx-auto">
                  {analyzing ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} /> Analyze Resume
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {/* Scores */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  { label: "Overall Score", value: result.score, icon: Award },
                  { label: "ATS Score", value: result.atsScore, icon: Target },
                  { label: "Skills Found", value: result.skills.length, icon: BarChart3, noPerc: true },
                ].map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${scoreColor(typeof s.value === "number" ? s.value : 80)}18` }}>
                        <Icon size={22} style={{ color: scoreColor(typeof s.value === "number" ? s.value : 80) }} />
                      </div>
                      <div className="text-4xl font-black mb-1" style={{ color: scoreColor(typeof s.value === "number" ? s.value : 80), fontFamily: "var(--font-poppins)" }}>
                        {s.value}{!s.noPerc && "%"}
                      </div>
                      <div className="text-sm" style={{ color: "var(--text-secondary)" }}>{s.label}</div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Radar */}
                <div className="glass-card p-6">
                  <h3 className="font-bold text-lg mb-4">Resume Breakdown</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <RadarChart data={result.radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.08)" />
                      <PolarAngleAxis dataKey="category" tick={{ fill: "var(--text-muted)", fontSize: 11 }} />
                      <Radar dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.3} strokeWidth={2} />
                      <Tooltip contentStyle={{ backgroundColor: "rgba(13,13,31,0.9)", border: "1px solid rgba(79,70,229,0.3)", borderRadius: "12px", color: "white" }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Skills */}
                <div className="glass-card p-6">
                  <h3 className="font-bold text-lg mb-4">Skills Detected</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {result.skills.map((s) => (
                      <span key={s} className="chip chip-green text-xs">{s}</span>
                    ))}
                  </div>
                  <h4 className="font-semibold text-sm mb-3" style={{ color: "#fbbf24" }}>Missing Keywords</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.missingKeywords.map((s) => (
                      <span key={s} className="chip text-xs" style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.3)", color: "#fbbf24" }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
                {/* Strengths */}
                <div className="glass-card p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><CheckCircle size={18} className="text-green-400" /> Strengths</h3>
                  <div className="space-y-3">
                    {result.strengths.map((s, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm">
                        <CheckCircle size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
                        <span style={{ color: "var(--text-secondary)" }}>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Improvements */}
                <div className="glass-card p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-yellow-400" /> Improvements</h3>
                  <div className="space-y-3">
                    {result.improvements.map((s, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm">
                        <AlertTriangle size={14} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                        <span style={{ color: "var(--text-secondary)" }}>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-center mb-16">
                <button onClick={() => { setResult(null); setFile(null); }} className="btn-ghost px-6 py-3">Analyze Another Resume</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}
