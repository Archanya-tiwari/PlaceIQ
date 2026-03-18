"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useRef, Suspense, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { MapPin, Users, Globe, ArrowRight, ExternalLink } from "lucide-react";
import Footer from "@/components/layout/Footer";

const companies = [
  { name: "Google", color: "#4285F4", openings: 23, founded: "1998", employees: "180,000+", hq: "California, USA" },
  { name: "Microsoft", color: "#00BCF2", openings: 18, founded: "1975", employees: "220,000+", hq: "Washington, USA" },
  { name: "Amazon", color: "#FF9900", openings: 31, founded: "1994", employees: "1,500,000+", hq: "Washington, USA" },
  { name: "Meta", color: "#0866FF", openings: 15, founded: "2004", employees: "86,000+", hq: "California, USA" },
  { name: "Stripe", color: "#635BFF", openings: 9, founded: "2010", employees: "8,000+", hq: "San Francisco, USA" },
  { name: "Razorpay", color: "#2D6CDF", openings: 17, founded: "2014", employees: "3,000+", hq: "Bangalore, India" },
  { name: "Zomato", color: "#E23744", openings: 20, founded: "2010", employees: "14,000+", hq: "Gurugram, India" },
  { name: "OpenAI", color: "#10A37F", openings: 14, founded: "2015", employees: "1,500+", hq: "San Francisco, USA" },
  { name: "Figma", color: "#FF7262", openings: 6, founded: "2012", employees: "1,000+", hq: "San Francisco, USA" },
  { name: "Notion", color: "#555", openings: 5, founded: "2016", employees: "400+", hq: "San Francisco, USA" },
  { name: "CRED", color: "#A855F7", openings: 11, founded: "2018", employees: "1,000+", hq: "Bangalore, India" },
  { name: "PhonePe", color: "#5F259F", openings: 13, founded: "2015", employees: "5,000+", hq: "Bangalore, India" },
];

// Orbiting logo sphere
function OrbitingLogos({ onSelect }: { onSelect: (c: typeof companies[0]) => void }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={groupRef}>
      {/* Central sphere */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} transparent opacity={0.6} />
      </mesh>

      {companies.map((c, i) => {
        const phi = Math.acos(-1 + (2 * i) / companies.length);
        const theta = Math.sqrt(companies.length * Math.PI) * phi;
        const radius = 3.2;
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);

        return (
          <group key={c.name} position={[x, y, z]}>
            <mesh onClick={() => onSelect(c)}>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshStandardMaterial color={c.color} emissive={c.color} emissiveIntensity={1.2} />
            </mesh>
          </group>
        );
      })}

      {/* Orbit rings */}
      {[2.8, 3.2, 3.6].map((r, i) => (
        <mesh key={i} rotation={[i * 0.4, 0, i * 0.3]}>
          <torusGeometry args={[r, 0.008, 8, 80]} />
          <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={0.4} transparent opacity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

export default function CompaniesPage() {
  const [selected, setSelected] = useState<typeof companies[0] | null>(null);

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", paddingTop: "120px" }}>
      <div className="orb w-96 h-96 top-32 right-1/4 glow-pulse" style={{ background: "rgba(124,58,237,0.07)", filter: "blur(80px)" }} />

      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center flex flex-col items-center justify-center mb-12">
          <span className="chip chip-primary mb-4 inline-flex">Top Recruiters</span>
          <h1 className="text-5xl font-black mt-3 mb-4 text-center" style={{ fontFamily: "var(--font-poppins)" }}>
            3D Company <span className="text-gradient">Universe</span>
          </h1>
          <p className="text-center max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>Partner with world-class companies actively hiring from top campuses</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* 3D Sphere */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="glass-card h-96 lg:h-[500px] relative overflow-hidden">
            <Canvas camera={{ position: [0, 0, 7], fov: 60 }} gl={{ alpha: true }} style={{ background: "transparent" }}>
              <ambientLight intensity={0.3} />
              <pointLight position={[5, 5, 5]} intensity={1} color="#4f46e5" />
              <pointLight position={[-5, -5, 5]} intensity={0.5} color="#06b6d4" />
              <Suspense fallback={null}>
                <OrbitingLogos onSelect={setSelected} />
              </Suspense>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs" style={{ color: "var(--text-muted)" }}>
              Click a node to explore company
            </div>
          </motion.div>

          {/* Company Info Panel */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            {selected ? (
              <div className="glass-card p-8 h-full" style={{ borderColor: `${selected.color}30` }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black mb-6" style={{ background: `${selected.color}18`, border: `1px solid ${selected.color}40`, color: selected.color }}>
                  {selected.name[0]}
                </div>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-poppins)" }}>{selected.name}</h2>
                <div className="chip chip-primary mb-6">{selected.openings} open positions</div>

                <div className="space-y-4 mb-8">
                  {[
                    { icon: MapPin, label: "HQ", value: selected.hq },
                    { icon: Users, label: "Employees", value: selected.employees },
                    { icon: Globe, label: "Founded", value: selected.founded },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${selected.color}15` }}>
                        <Icon size={14} style={{ color: selected.color }} />
                      </div>
                      <div>
                        <div className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</div>
                        <div className="text-sm font-medium">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="btn-primary w-full flex items-center justify-center gap-2">
                  View All Openings <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div className="glass-card p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6" style={{ background: "rgba(79,70,229,0.1)", border: "1px solid rgba(79,70,229,0.2)" }}>
                  <Globe size={32} style={{ color: "var(--primary)" }} />
                </div>
                <h3 className="text-xl font-bold mb-2">Explore the Universe</h3>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Click any glowing node in the sphere to discover company details and open positions</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Company Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
          {companies.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.04, y: -4 }}
              onClick={() => setSelected(c)}
              className="glass-card p-5 cursor-pointer transition-all duration-300"
              style={{ borderColor: selected?.name === c.name ? `${c.color}50` : "" }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold mb-3" style={{ background: `${c.color}18`, color: c.color }}>
                {c.name[0]}
              </div>
              <div className="font-semibold text-sm">{c.name}</div>
              <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{c.openings} openings</div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
