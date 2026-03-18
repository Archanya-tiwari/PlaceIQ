"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float, Text3D } from "@react-three/drei";
import * as THREE from "three";
import * as random from "maath/random";

// Particle field
function StarField() {
  const ref = useRef<THREE.Points>(null!);
  const sphere = useMemo(
    () => random.inSphere(new Float32Array(5000 * 3), { radius: 15 }),
    []
  );
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20;
      ref.current.rotation.y -= delta / 25;
    }
  });
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere as Float32Array} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#818cf8"
          size={0.015}
          sizeAttenuation
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

// Floating job card mesh
function FloatingCard({ position, color, delay = 0 }: { position: [number, number, number]; color: string; delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3 + delay) * 0.05;
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2 + delay) * 0.08;
    }
  });
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[1.4, 0.9, 0.05]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.12}
        metalness={0.8}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

// Glowing sphere
function GlowSphere({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
    }
  });
  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.25, 32, 32]} />
      <meshStandardMaterial
        color="#06b6d4"
        emissive="#06b6d4"
        emissiveIntensity={2}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

// Orbiting ring
function OrbitRing() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.1;
    }
  });
  return (
    <mesh ref={meshRef} position={[0, 0, -2]}>
      <torusGeometry args={[3, 0.02, 8, 100]} />
      <meshStandardMaterial
        color="#4f46e5"
        emissive="#4f46e5"
        emissiveIntensity={0.8}
        transparent
        opacity={0.4}
      />
    </mesh>
  );
}

// Data node network
function DataNodes() {
  const groupRef = useRef<THREE.Group>(null!);
  const nodes = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      pos: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 4,
      ] as [number, number, number],
      color: ["#4f46e5", "#7c3aed", "#06b6d4", "#818cf8"][i % 4],
    }));
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={groupRef}>
      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial
            color={n.color}
            emissive={n.color}
            emissiveIntensity={2}
          />
        </mesh>
      ))}
    </group>
  );
}

// Camera parallax
function CameraRig() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.5,
      0.05
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.3 + 0.5,
      0.05
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <div className="three-canvas" style={{ pointerEvents: "none" }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#4f46e5" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#06b6d4" />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#7c3aed" />

        <StarField />
        <CameraRig />
        <OrbitRing />
        <DataNodes />

        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <FloatingCard position={[-3.5, 1, 0]} color="#4f46e5" delay={0} />
        </Float>
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.7}>
          <FloatingCard position={[3.5, 0.5, -1]} color="#7c3aed" delay={1} />
        </Float>
        <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
          <FloatingCard position={[-2, -1.5, -0.5]} color="#06b6d4" delay={2} />
        </Float>
        <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.4}>
          <FloatingCard position={[2.5, -2, 0.5]} color="#818cf8" delay={3} />
        </Float>

        <GlowSphere position={[-1.5, 2, 0]} />
        <GlowSphere position={[2, 1.5, -1]} />
        <GlowSphere position={[0, -2.5, 0.5]} />

        {/* Second orbit ring */}
        <mesh rotation={[Math.PI / 3, 0, 0]} position={[0, 0, -2]}>
          <torusGeometry args={[4, 0.015, 8, 100]} />
          <meshStandardMaterial
            color="#7c3aed"
            emissive="#7c3aed"
            emissiveIntensity={0.6}
            transparent
            opacity={0.3}
          />
        </mesh>
      </Canvas>
    </div>
  );
}
