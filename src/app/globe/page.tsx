"use client";
import dynamic from "next/dynamic";
import { useState, Suspense, useRef } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { MapPin, Building2, Users, ArrowRight } from "lucide-react";
import Footer from "@/components/layout/Footer";

const globeData = [
  { country: "India", companies: ["Google", "Microsoft", "Amazon", "Razorpay", "Zomato"], openings: 234, lat: 20, lng: 77, color: "#4f46e5" },
  { country: "USA", companies: ["OpenAI", "Stripe", "Figma", "Netflix", "Meta"], openings: 456, lat: 39, lng: -98, color: "#06b6d4" },
  { country: "UK", companies: ["DeepMind", "Revolut", "Monzo", "ARM"], openings: 123, lat: 52, lng: -1, color: "#7c3aed" },
  { country: "Germany", companies: ["SAP", "Siemens", "BMW Tech", "Zalando"], openings: 89, lat: 51, lng: 10, color: "#34d399" },
  { country: "Singapore", companies: ["Sea Group", "Grab", "Shopee", "ByteDance"], openings: 167, lat: 1, lng: 103, color: "#fbbf24" },
  { country: "Canada", companies: ["Shopify", "Wattpad", "Hootsuite"], openings: 78, lat: 56, lng: -106, color: "#f472b6" },
];

// Simple sphere globe visual
function GlobeMesh({ onSelect }: { onSelect: (d: typeof globeData[0]) => void }) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.15;
  });

  return (
    <group>
      {/* Earth sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshStandardMaterial
          color="#0d1a3a"
          emissive="#0d1a3a"
          emissiveIntensity={0.3}
          metalness={0.1}
          roughness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Grid lines */}
      <mesh>
        <sphereGeometry args={[2.52, 18, 18]} />
        <meshBasicMaterial color="#4f46e5" wireframe transparent opacity={0.08} />
      </mesh>

      {/* Data points */}
      {globeData.map((d, i) => {
        const phi = (90 - d.lat) * (Math.PI / 180);
        const theta = (d.lng + 180) * (Math.PI / 180);
        const r = 2.6;
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.cos(phi);
        const z = r * Math.sin(phi) * Math.sin(theta);
        return (
          <mesh key={d.country} position={[x, y, z]} onClick={() => onSelect(d)}>
            <sphereGeometry args={[0.08 + d.openings / 5000, 8, 8]} />
            <meshStandardMaterial color={d.color} emissive={d.color} emissiveIntensity={2} />
          </mesh>
        );
      })}

      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshStandardMaterial color="#4f46e5" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

export default function GlobePage() {
  const [selected, setSelected] = useState<typeof globeData[0] | null>(null);

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", paddingTop: "120px" }}>
      <div className="orb w-96 h-96 top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-pulse" style={{ background: "rgba(6,182,212,0.05)", filter: "blur(100px)" }} />

      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center flex flex-col items-center justify-center mb-10">
          <span className="chip chip-accent mb-4 inline-flex">Global Opportunities</span>
          <h1 className="text-5xl font-black mt-3 mb-4 text-center" style={{ fontFamily: "var(--font-poppins)" }}>
            Placement <span className="text-gradient">Heatmap Globe</span>
          </h1>
          <p className="text-center max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>See hiring activity across the globe in real-time 3D</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Globe */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="lg:col-span-2 glass-card relative overflow-hidden" style={{ height: "500px" }}>
            <Canvas camera={{ position: [0, 0, 7], fov: 50 }} gl={{ alpha: true }}>
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#4f46e5" />
              <pointLight position={[-10, -10, 10]} intensity={0.5} color="#06b6d4" />
              <Suspense fallback={null}>
                <GlobeMesh onSelect={setSelected} />
              </Suspense>
              <OrbitControls enableZoom autoRotate autoRotateSpeed={0.5} />
            </Canvas>
            <div className="absolute bottom-4 left-4 text-xs" style={{ color: "var(--text-muted)" }}>
              Drag to rotate · Click node to explore
            </div>
          </motion.div>

          {/* Info panel */}
          <div className="space-y-4">
            {selected ? (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6" style={{ borderColor: `${selected.color}30` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-4 h-4 rounded-full" style={{ background: selected.color, boxShadow: `0 0 10px ${selected.color}` }} />
                  <h3 className="text-xl font-bold">{selected.country}</h3>
                </div>
                <div className="text-3xl font-black mb-1" style={{ color: selected.color }}>{selected.openings}+</div>
                <div className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>Open positions</div>
                <h4 className="font-semibold text-sm mb-3">Top Companies</h4>
                <div className="space-y-2">
                  {selected.companies.map((c) => (
                    <div key={c} className="flex items-center justify-between p-2.5 rounded-xl text-sm" style={{ background: "rgba(255,255,255,0.03)" }}>
                      <span>{c}</span>
                      <ArrowRight size={13} style={{ color: "var(--text-muted)" }} />
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="glass-card p-6 text-center">
                <MapPin size={40} className="mx-auto mb-4 opacity-30" />
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Click a glowing dot on the globe to explore hiring activity for that region</p>
              </div>
            )}

            {/* Legend */}
            <div className="glass-card p-5">
              <h4 className="font-semibold text-sm mb-3">Hiring Hotspots</h4>
              <div className="space-y-2">
                {globeData.map((d) => (
                  <div key={d.country} onClick={() => setSelected(d)} className="flex items-center justify-between cursor-pointer hover:bg-white/5 rounded-lg p-2 transition-colors">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                      <span>{d.country}</span>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: d.color }}>{d.openings}+</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
