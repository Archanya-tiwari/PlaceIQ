"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, Send, CheckCircle, Code2, Video, Monitor, Timer } from "lucide-react";
import dynamic from "next/dynamic";
import Footer from "@/components/layout/Footer";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const challenges = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    example: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]",
    starterCode: `function twoSum(nums, target) {
  // Your solution here
  
}`,
  },
  {
    id: 2,
    title: "Reverse Linked List",
    difficulty: "Medium",
    description: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    example: "Input: head = [1,2,3,4,5]\nOutput: [5,4,3,2,1]",
    starterCode: `function reverseList(head) {
  // Your solution here
  
}`,
  },
  {
    id: 3,
    title: "LRU Cache",
    difficulty: "Hard",
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
    example: "LRUCache(capacity) → put(key, val) → get(key)",
    starterCode: `class LRUCache {
  constructor(capacity) {
    // Initialize here
  }
  
  get(key) { }
  
  put(key, value) { }
}`,
  },
];

const difficultyColors: Record<string, string> = {
  Easy: "#34d399",
  Medium: "#fbbf24",
  Hard: "#f87171",
};

export default function InterviewPage() {
  const [selected, setSelected] = useState(challenges[0]);
  const [code, setCode] = useState(challenges[0].starterCode);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(1800); // 30 min

  const runCode = () => {
    setRunning(true);
    setOutput("");
    setTimeout(() => {
      try {
        const fn = new Function(`return (${code})`)();
        const result = fn([2, 7, 11, 15], 9);
        const correct = JSON.stringify(result) === JSON.stringify([0, 1]);
        setOutput(correct
          ? "✅ Test Passed!\nOutput: [0, 1]\nRuntime: 52ms | Memory: 42.3MB"
          : `❌ Wrong Answer\nYour output: ${JSON.stringify(result)}\nExpected: [0, 1]`
        );
      } catch (e: any) {
        setOutput(`❌ Error: ${e.message}`);
      }
      setRunning(false);
    }, 1000);
  };

  const mins = Math.floor(time / 60);
  const secs = time % 60;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--background)", paddingTop: "120px" }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between px-6 py-3 sticky top-16 z-30" style={{ background: "rgba(5,5,15,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-4">
          <span className="chip chip-primary">Interview Room</span>
          <div className="flex gap-2">
            {challenges.map((c) => (
              <button
                key={c.id}
                onClick={() => { setSelected(c); setCode(c.starterCode); setOutput(""); }}
                className="text-xs px-3 py-1.5 rounded-full font-semibold transition-all"
                style={{
                  background: selected.id === c.id ? `${difficultyColors[c.difficulty]}20` : "rgba(255,255,255,0.04)",
                  color: selected.id === c.id ? difficultyColors[c.difficulty] : "var(--text-muted)",
                  border: `1px solid ${selected.id === c.id ? difficultyColors[c.difficulty] + "40" : "rgba(255,255,255,0.08)"}`,
                }}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm font-mono" style={{ color: mins < 5 ? "#f87171" : "#34d399" }}>
            <Timer size={14} /> {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
          </div>
        </div>
      </motion.div>

      {/* Main layout */}
      <div className="flex flex-1 h-[calc(100vh-120px)] overflow-hidden">
        {/* Problem panel */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="w-80 flex-shrink-0 border-r overflow-y-auto p-5 custom-scroll" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(10,10,25,0.6)" }}>
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-bold text-lg">{selected.title}</h2>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: `${difficultyColors[selected.difficulty]}15`, color: difficultyColors[selected.difficulty] }}>
              {selected.difficulty}
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>{selected.description}</p>
          <div className="rounded-xl p-3 mb-4 font-mono text-xs whitespace-pre" style={{ background: "rgba(79,70,229,0.08)", border: "1px solid rgba(79,70,229,0.2)", color: "#a5b4fc" }}>
            {selected.example}
          </div>

          {/* AI hints */}
          <div className="rounded-xl p-3" style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)" }}>
            <div className="flex items-center gap-2 text-xs font-semibold mb-2" style={{ color: "#22d3ee" }}>
              <CheckCircle size={12} /> AI Hint
            </div>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              Consider using a HashMap for O(n) time complexity. For each element, check if (target - nums[i]) exists in the map.
            </p>
          </div>
        </motion.div>

        {/* Code editor */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2" style={{ background: "rgba(10,10,25,0.8)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
              <span>JavaScript</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setCode(selected.starterCode)} className="btn-ghost text-xs px-3 py-1.5 flex items-center gap-1.5"><RotateCcw size={12} /> Reset</button>
              <button onClick={runCode} disabled={running} className="btn-primary text-xs px-4 py-1.5 flex items-center gap-1.5">
                {running ? <><span className="w-3 h-3 border border-white/40 border-t-white rounded-full animate-spin" /> Running...</> : <><Play size={12} fill="currentColor" /> Run Code</>}
              </button>
            </div>
          </div>

          <div className="flex-1">
            <MonacoEditor
              value={code}
              onChange={(v) => setCode(v || "")}
              language="javascript"
              theme="vs-dark"
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                padding: { top: 16, bottom: 16 },
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                fontLigatures: true,
                lineNumbersMinChars: 3,
                scrollBeyondLastLine: false,
                wordWrap: "on",
              }}
            />
          </div>

          {/* Output */}
          {output && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 font-mono text-sm whitespace-pre-line" style={{ background: "rgba(10,10,25,0.9)", borderTop: "1px solid rgba(255,255,255,0.06)", color: output.startsWith("✅") ? "#34d399" : "#f87171" }}>
              {output}
            </motion.div>
          )}
        </div>

        {/* Video panel */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-64 flex-shrink-0 flex flex-col p-4 gap-4" style={{ background: "rgba(10,10,25,0.6)", borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
          <h3 className="font-semibold text-sm">Interview Panel</h3>
          {/* Simulated video box */}
          <div className="rounded-xl overflow-hidden relative" style={{ background: "rgba(79,70,229,0.1)", aspectRatio: "16/9", border: "1px solid rgba(79,70,229,0.2)" }}>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/30 flex items-center justify-center mb-2 text-xl font-bold">I</div>
              <div className="text-xs font-medium">Interviewer</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>John Smith · Google</div>
            </div>
            <div className="absolute bottom-2 right-2 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            </div>
          </div>

          <div className="rounded-xl overflow-hidden relative" style={{ background: "rgba(6,182,212,0.1)", aspectRatio: "16/9", border: "1px solid rgba(6,182,212,0.2)" }}>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-cyan-500/30 flex items-center justify-center mb-2 text-lg font-bold">Y</div>
              <div className="text-xs font-medium">You</div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 custom-scroll">
            <h4 className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>NOTES</h4>
            <textarea
              className="w-full text-xs rounded-xl p-3 outline-none resize-none"
              rows={8}
              placeholder="Take notes here..."
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "var(--text-primary)" }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
