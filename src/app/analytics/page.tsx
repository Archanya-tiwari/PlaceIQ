"use client";
import { useRef, Suspense } from "react";
import { motion, useInView } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, LineChart, Line, Area, AreaChart } from "recharts";
import Footer from "@/components/layout/Footer";

const salaryData = [
  { dept: "CS", avg: 28, max: 48 },
  { dept: "ECE", avg: 22, max: 38 },
  { dept: "MBA", avg: 18, max: 35 },
  { dept: "ME", avg: 16, max: 28 },
  { dept: "Civil", avg: 12, max: 22 },
  { dept: "Data Sci", avg: 30, max: 52 },
];

const placementRate = [
  { name: "Placed", value: 87, color: "#4f46e5" },
  { name: "In Process", value: 9, color: "#06b6d4" },
  { name: "Not Applied", value: 4, color: "#7c3aed" },
];

const skillRadar = [
  { skill: "DSA", A: 85, full: 100 },
  { skill: "Web Dev", A: 72, full: 100 },
  { skill: "ML/AI", A: 88, full: 100 },
  { skill: "Cloud", A: 60, full: 100 },
  { skill: "DevOps", A: 45, full: 100 },
  { skill: "Mobile", A: 55, full: 100 },
];

const trendData = [
  { month: "Aug", placements: 12 },
  { month: "Sep", placements: 28 },
  { month: "Oct", placements: 45 },
  { month: "Nov", placements: 89 },
  { month: "Dec", placements: 134 },
  { month: "Jan", placements: 198 },
  { month: "Feb", placements: 256 },
  { month: "Mar", placements: 312 },
];

// 3D Bars
function BarMesh({ x, height, color }: { x: number; height: number; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const inView = useRef(false);
  const currentH = useRef(0);

  useFrame((_, delta) => {
    if (!inView.current) { inView.current = true; }
    if (currentH.current < height) {
      currentH.current = Math.min(currentH.current + delta * 2, height);
      if (meshRef.current) {
        meshRef.current.scale.y = currentH.current / height;
        meshRef.current.position.y = (currentH.current / height) * (height / 2) - height / 2;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={[x, -height / 2, 0]} scale={[1, 0.01, 1]}>
      <boxGeometry args={[0.5, height, 0.5]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} metalness={0.5} roughness={0.3} />
    </mesh>
  );
}

function ThreeDBarChart() {
  const colors = ["#4f46e5", "#06b6d4", "#7c3aed", "#34d399", "#fbbf24", "#f472b6"];
  return (
    <Canvas camera={{ position: [0, 3, 8], fov: 50 }} gl={{ alpha: true }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 8, 5]} intensity={1} color="#4f46e5" />
      <pointLight position={[-5, 5, 5]} intensity={0.5} color="#06b6d4" />
      {salaryData.map((d, i) => (
        <BarMesh key={i} x={(i - 2.5) * 1.2} height={d.avg / 10} color={colors[i]} />
      ))}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
    </Canvas>
  );
}

const CUSTOM_TOOLTIP_STYLE = {
  backgroundColor: "rgba(13,13,31,0.9)",
  border: "1px solid rgba(79,70,229,0.3)",
  borderRadius: "12px",
  color: "var(--text-primary)",
};

export default function AnalyticsPage() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", paddingTop: "120px" }}>
      <div className="orb w-96 h-96 top-32 left-1/4 glow-pulse" style={{ background: "rgba(6,182,212,0.05)", filter: "blur(80px)" }} />

      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center flex flex-col items-center justify-center mb-12">
          <span className="chip chip-accent mb-4 inline-flex">Data Dashboard</span>
          <h1 className="text-5xl font-black mt-3 mb-4 text-center" style={{ fontFamily: "var(--font-poppins)" }}>
            Placement <span className="text-gradient">Analytics</span>
          </h1>
          <p className="text-center max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>Real-time placement analytics and trend visualization</p>
        </motion.div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Placement Rate", value: "87%", color: "#4f46e5" },
            { label: "Avg Package", value: "₹12 LPA", color: "#06b6d4" },
            { label: "Highest Package", value: "₹48 LPA", color: "#7c3aed" },
            { label: "Companies Visited", value: "124", color: "#34d399" },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-5"
            >
              <div className="text-3xl font-black mb-1" style={{ color: s.color, fontFamily: "var(--font-poppins)" }}>{s.value}</div>
              <div className="text-sm" style={{ color: "var(--text-secondary)" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* 3D Bar chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <h3 className="font-bold text-lg mb-2">Salary by Department</h3>
            <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>Avg & Max packages (LPA) — 3D visualization</p>
            <div className="h-48">
              <Suspense fallback={null}>
                <ThreeDBarChart />
              </Suspense>
            </div>
            <div className="mt-4">
              <ResponsiveContainer width="100%" height={80}>
                <BarChart data={salaryData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="dept" tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                  <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                  <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                  <Bar dataKey="avg" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Avg (LPA)" />
                  <Bar dataKey="max" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Max (LPA)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie chart */}
          <div className="glass-card p-6 flex flex-col">
            <h3 className="font-bold text-lg mb-2">Placement Status</h3>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={placementRate} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                    {placementRate.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} formatter={(v) => [`${v}%`, ""]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {placementRate.map((r) => (
                <div key={r.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: r.color }} />
                    <span style={{ color: "var(--text-secondary)" }}>{r.name}</span>
                  </div>
                  <span className="font-semibold">{r.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {/* Trend */}
          <div className="glass-card p-6">
            <h3 className="font-bold text-lg mb-1">Placement Trend 2025-26</h3>
            <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>Cumulative placements over the academic year</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="placementGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }} />
                <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                <Area type="monotone" dataKey="placements" stroke="#4f46e5" fill="url(#placementGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Radar */}
          <div className="glass-card p-6">
            <h3 className="font-bold text-lg mb-1">Top Student Skills Distribution</h3>
            <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>Average proficiency across skill areas</p>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={skillRadar}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "var(--text-muted)", fontSize: 11 }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar name="Students" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.25} strokeWidth={2} />
                <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
