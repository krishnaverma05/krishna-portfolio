import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

/**
 * Distributes text labels on a sphere surface using Fibonacci sphere algorithm.
 */
function fibonacci(n) {
  const points = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  for (let i = 0; i < n; i++) {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / n);
    const phi = (2 * Math.PI * i) / goldenRatio;
    points.push([
      Math.sin(theta) * Math.cos(phi),
      Math.sin(theta) * Math.sin(phi),
      Math.cos(theta),
    ]);
  }
  return points;
}

function TagLabel({ text, position, color }) {
  return (
    <Text
      position={position}
      fontSize={0.22}
      color={color}
      anchorX="center"
      anchorY="middle"
      font="https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hjQ.woff2"
      fillOpacity={0.7}
    >
      {text}
    </Text>
  );
}

function RotatingSphere({ skills }) {
  const groupRef = useRef();
  const points = useMemo(() => fibonacci(skills.length), [skills.length]);
  const radius = 3;

  useFrame((_, delta) => {
    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.rotation.x += delta * 0.05;
  });

  const colors = ["#C9A84C", "#2DBFA0", "#C4607A", "#6366F1", "#E8C97A"];

  return (
    <group ref={groupRef}>
      {/* Wireframe sphere */}
      <mesh>
        <sphereGeometry args={[radius * 0.95, 16, 16]} />
        <meshBasicMaterial
          color="#C9A84C"
          wireframe
          opacity={0.06}
          transparent
        />
      </mesh>
      {/* Skill labels */}
      {skills.map((skill, i) => (
        <TagLabel
          key={skill}
          text={skill}
          position={points[i].map((p) => p * radius)}
          color={colors[i % colors.length]}
        />
      ))}
    </group>
  );
}

export default function SkillOrb({ skills = [] }) {
  return (
    <Canvas
      frameloop="always"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ background: "transparent" }}
      gl={{ antialias: false, alpha: true }}
    >
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <RotatingSphere skills={skills} />
      </Float>
      <ambientLight intensity={0.5} />
    </Canvas>
  );
}
