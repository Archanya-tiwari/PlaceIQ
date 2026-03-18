"use client";
import dynamic from "next/dynamic";
import { useState, useRef, Suspense } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Info, ZoomIn, Network } from "lucide-react";
import Footer from "@/components/layout/Footer";

// 3D Skill network nodes
const skillNodes = [
  { id: "React", x: 0, y: 0, z: 0, owned: true, color: "#61DAFB", connections: ["JavaScript", "TypeScript", "Next.js", "CSS"] },
  { id: "JavaScript", x: 2.5, y: 0.5, z: 0, owned: true, color: "#F7DF1E", connections: ["Node.js", "TypeScript"] },
  { id: "TypeScript", x: 2, y: -1.5, z: 0.5, owned: true, color: "#3178C6", connections: ["Next.js"] },
  { id: "Node.js", x: -2, y: 1, z: 0, owned: true, color: "#339933", connections: ["MongoDB", "Express"] },
  { id: "MongoDB", x: -3, y: -0.5, z: 0, owned: true, color: "#47A248", connections: [] },
  { id: "Next.js", x: 1.5, y: 2, z: 0, owned: true, color: "#FFFFFF", connections: [] },
  { id: "Python", x: 0, y: -2.5, z: 0, owned: true, color: "#3776AB", connections: ["ML/AI", "FastAPI"] },
  { id: "CSS", x: -1.5, y: 2, z: 0, owned: true, color: "#1572B6", connections: [] },
  { id: "Express", x: -3.5, y: -1.5, z: 0, owned: false, color: "#000000", connections: [] },
  { id: "ML/AI", x: 1, y: -3.5, z: 0, owned: false, color: "#FF6F00", connections: ["Docker"] },
  { id: "FastAPI", x: -1, y: -3.5, z: 0.5, owned: false, color: "#009688", connections: [] },
  { id: "Docker", x: 2, y: -4, z: 0, owned: false, color: "#2496ED", connections: ["Kubernetes"] },
  { id: "Kubernetes", x: 3.5, y: -3, z: 0, owned: false, color: "#326CE5", connections: [] },
  { id: "GraphQL", x: 3.5, y: 2, z: 0, owned: false, color: "#E10098", connections: [] },
];

function SkillNode({ node }: { node: typeof skillNodes[0] }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = node.y + Math.sin(state.clock.elapsedTime * 0.5 + node.x) * 0.1;
      meshRef.current.scale.setScalar(hovered ? 1.4 : 1);
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={[node.x, node.y, node.z]}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <sphereGeometry args={[node.owned ? 0.22 : 0.16, 16, 16]} />
      <meshStandardMaterial
        color={node.owned ? node.color : "#333355"}
        emissive={node.owned ? node.color : "#2a2a4a"}
        emissiveIntensity={node.owned ? (hovered ? 2 : 1) : 0.3}
        transparent
        opacity={node.owned ? 0.9 : 0.4}
      />
    </mesh>
  );
}

function ConnectionLine({ from, to, bright }: { from: [number, number, number]; to: [number, number, number]; bright: boolean }) {
  const ref = useRef<THREE.BufferGeometry>(null!);
  const positions = new Float32Array([...from, ...to]);
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color={bright ? "#4f46e5" : "#2a2a4a"}
        transparent
        opacity={bright ? 0.5 : 0.2}
      />
    </lineSegments>
  );
}

function ConnectionLines() {
  const pairs: { from: [number, number, number]; to: [number, number, number]; bright: boolean; key: string }[] = [];
  skillNodes.forEach((node) => {
    node.connections.forEach((targetId) => {
      const target = skillNodes.find((n) => n.id === targetId);
      if (!target) return;
      pairs.push({
        from: [node.x, node.y, node.z],
        to: [target.x, target.y, target.z],
        bright: node.owned && target.owned,
        key: `${node.id}-${targetId}`,
      });
    });
  });
  return <>{pairs.map((p) => <ConnectionLine key={p.key} from={p.from} to={p.to} bright={p.bright} />)}</>;
}

export default function SkillMapPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)", paddingTop: "120px" }}>
      <div className="orb w-80 h-80 top-40 left-1/3 glow-pulse" style={{ background: "rgba(79,70,229,0.08)", filter: "blur(80px)" }} />

      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center flex flex-col items-center justify-center mb-8">
          <span className="chip chip-primary mb-4 inline-flex">3D Visualization</span>
          <h1 className="text-5xl font-black mt-3 mb-4 text-center" style={{ fontFamily: "var(--font-poppins)" }}>
            Your Skill <span className="text-gradient">Universe</span>
          </h1>
          <p className="text-center max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>Explore your skills as interactive 3D nodes with AI-powered insights</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-16">
          {/* 3D graph */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-3 glass-card relative overflow-hidden" style={{ height: "520px" }}>
            <Canvas camera={{ position: [0, 0, 12], fov: 55 }} gl={{ alpha: true }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[5, 5, 5]} intensity={1} color="#4f46e5" />
              <pointLight position={[-5, -5, 5]} intensity={0.5} color="#06b6d4" />
              <Suspense fallback={null}>
                {skillNodes.map((node) => <SkillNode key={node.id} node={node} />)}
                <ConnectionLines />
              </Suspense>
              <OrbitControls enableZoom autoRotate autoRotateSpeed={0.8} />
            </Canvas>
            <div className="absolute bottom-4 right-4 flex gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" />Owned</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-white/20 inline-block" />To Learn</span>
            </div>
          </motion.div>

          {/* Skill list */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
            <h3 className="font-bold text-lg mb-2">Your Skills</h3>
            {skillNodes.filter((n) => n.owned).map((n) => (
              <div key={n.id} className="glass-card p-3 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: n.color }} />
                <span className="text-sm font-medium">{n.id}</span>
              </div>
            ))}

            <h3 className="font-bold text-lg mt-6 mb-2" style={{ color: "var(--text-muted)" }}>Suggested</h3>
            {skillNodes.filter((n) => !n.owned).slice(0, 4).map((n) => (
              <div key={n.id} className="glass-card p-3 flex items-center gap-3 opacity-60">
                <div className="w-3 h-3 rounded-full flex-shrink-0 border border-white/20" style={{}} />
                <span className="text-sm">{n.id}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
