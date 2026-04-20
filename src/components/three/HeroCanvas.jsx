import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";
import { useRef } from "react";

function FloatingMesh() {
  const ref = useRef();
  useFrame((_, delta) => {
    ref.current.rotation.x += delta * 0.12;
    ref.current.rotation.y += delta * 0.18;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial
          color="#C9A84C"
          wireframe
          opacity={0.18}
          transparent
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const ref = useRef();
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.02;
  });
  return (
    <group ref={ref}>
      <Stars
        radius={80}
        depth={40}
        count={3000}
        factor={3}
        fade
        speed={0.6}
      />
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      frameloop="always"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 18], fov: 55 }}
      style={{ background: "transparent" }}
      gl={{ antialias: false, alpha: true }}
    >
      <ParticleField />
      <FloatingMesh />
      {/* Subtle ambient light for depth */}
      <ambientLight intensity={0.3} />
    </Canvas>
  );
}
