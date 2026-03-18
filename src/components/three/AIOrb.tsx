"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFrame, Canvas } from "@react-three/fiber";
import { X, Send, Bot, User, Sparkles } from "lucide-react";
import * as THREE from "three";

function OrbMesh({ active }: { active: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      meshRef.current.scale.setScalar(active ? scale * 1.3 : scale);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.015;
      ringRef.current.rotation.x += 0.008;
    }
  });

  return (
    <>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial
          color={active ? "#06b6d4" : "#4f46e5"}
          emissive={active ? "#06b6d4" : "#4f46e5"}
          emissiveIntensity={active ? 1.5 : 0.8}
          metalness={0.6}
          roughness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.2, 0.02, 8, 60]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#818cf8"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
      <pointLight color={active ? "#06b6d4" : "#4f46e5"} intensity={2} distance={5} />
    </>
  );
}

const initialMessages = [
  { role: "bot", text: "Hi! I'm your AI Career Assistant. Ask me anything about jobs, resume tips, or interview prep! 🚀" },
];

const quickPrompts = [
  "Analyze my skills",
  "Resume tips",
  "Mock interview",
  "Top companies hiring",
];

export default function AIOrb() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string> = {
        default: "Great question! Based on your profile, I'd recommend focusing on your top skills and applying to companies that align with your interests. Would you like me to show you personalized job recommendations?",
        resume: "For a strong resume: 1) Quantify achievements, 2) Use ATS-friendly keywords, 3) Keep it to 1 page, 4) Add a skills section. Want me to analyze yours?",
        interview: "For interviews: Practice STAR method, study system design, and do 2-3 mock interviews weekly. The PlaceIQ interview room has live coding challenges!",
        companies: "Top companies hiring right now: Google (23 openings), Amazon (31), Microsoft (18), Razorpay (17). Want details?",
      };
      const key = input.toLowerCase().includes("resume") ? "resume"
        : input.toLowerCase().includes("interview") ? "interview"
        : input.toLowerCase().includes("compan") ? "companies"
        : "default";

      setMessages((prev) => [...prev, { role: "bot", text: responses[key] }]);
      setLoading(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Orb Button */}
      <motion.button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl overflow-hidden ${open ? "opacity-0 pointer-events-none" : ""}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{ boxShadow: "0 0 30px rgba(79,70,229,0.5), 0 0 60px rgba(79,70,229,0.2)" }}
      >
        <Canvas camera={{ position: [0, 0, 3] }} gl={{ alpha: true }} style={{ background: "transparent" }}>
          <ambientLight intensity={0.3} />
          <OrbMesh active={false} />
        </Canvas>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-6 right-6 z-50 w-[400px] sm:w-[420px] h-[520px] max-h-[calc(100vh-100px)] flex flex-col rounded-2xl overflow-hidden"
            style={{
              background: "rgba(10, 10, 25, 0.95)",
              border: "1px solid rgba(79,70,229,0.3)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.5), 0 0 20px rgba(79,70,229,0.15)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0" style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}>
                  <Canvas camera={{ position: [0, 0, 3] }} gl={{ alpha: true }} style={{ background: "transparent" }}>
                    <ambientLight intensity={0.5} />
                    <OrbMesh active />
                  </Canvas>
                </div>
                <div>
                  <div className="font-semibold text-[15px] flex items-center gap-1.5" style={{ color: "var(--text-primary)" }}>
                    <Sparkles size={13} className="text-indigo-400" /> AI Career Assistant
                  </div>
                  <div className="text-xs flex items-center gap-1.5 mt-0.5" style={{ color: "#34d399" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" /> Online
                  </div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors" style={{ color: "var(--text-muted)" }}>
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 custom-scroll">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "bot" ? "bg-indigo-500/20" : "bg-cyan-500/20"}`}>
                    {msg.role === "bot" ? <Bot size={14} className="text-indigo-400" /> : <User size={14} className="text-cyan-400" />}
                  </div>
                  <div
                    className="px-4 py-2.5 text-[14px] max-w-[80%] leading-relaxed"
                    style={{
                      background: msg.role === "bot" ? "rgba(79,70,229,0.12)" : "rgba(6,182,212,0.15)",
                      color: "var(--text-primary)",
                      borderRadius: msg.role === "bot" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                    }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-indigo-500/20">
                    <Bot size={14} className="text-indigo-400" />
                  </div>
                  <div className="rounded-[16px] px-4 py-3" style={{ background: "rgba(79,70,229,0.12)" }}>
                    <div className="flex gap-1.5 mt-1 mb-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span key={i} className="w-2 h-2 rounded-full bg-indigo-400" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div className="px-6 pb-5 flex gap-2.5 flex-wrap shrink-0">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => { setInput(p); }}
                  className="text-[13px] px-3.5 py-1.5 rounded-full transition-all hover:scale-105"
                  style={{ background: "rgba(79,70,229,0.12)", border: "1px solid rgba(79,70,229,0.25)", color: "#818cf8" }}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-6 py-4 flex gap-3 shrink-0 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask anything..."
                className="flex-1 rounded-xl px-4 py-2.5 text-sm outline-none"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-primary)" }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-all hover:scale-105 disabled:opacity-40"
                style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
