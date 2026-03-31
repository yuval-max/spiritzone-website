"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function EnergySphere() {
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 3) * 0.08);
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = t * 0.4;
      wireRef.current.rotation.x = t * 0.2;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.15;
      outerRef.current.rotation.z = t * 0.1;
      outerRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.03);
    }
  });

  return (
    <group>
      {/* Bright inner core — blue glow, not white */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={5}
          transparent
          opacity={0.5}
        />
      </mesh>
      {/* Mid glow layer */}
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#4f46e5"
          emissiveIntensity={2}
          transparent
          opacity={0.15}
        />
      </mesh>
      {/* Wireframe sphere */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={2}
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Outer glow shell */}
      <mesh ref={outerRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#6366f1"
          emissiveIntensity={1.2}
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}

function EnergyRing({
  radius,
  speed,
  tiltX,
  tiltY,
  color,
  thickness = 0.02,
  opacity = 0.6,
}: {
  radius: number;
  speed: number;
  tiltX: number;
  tiltY: number;
  color: string;
  thickness?: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed;
      ref.current.rotation.x = tiltX + Math.sin(clock.getElapsedTime() * 0.3) * 0.05;
    }
  });

  return (
    <mesh ref={ref} rotation={[tiltX, tiltY, 0]}>
      <torusGeometry args={[radius, thickness, 16, 128]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

function OrbitingDots({
  count,
  radius,
  speed,
  tiltX,
  size = 0.035,
}: {
  count: number;
  radius: number;
  speed: number;
  tiltX: number;
  size?: number;
}) {
  const ref = useRef<THREE.Group>(null);

  const dots = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      arr.push([Math.cos(angle) * radius, Math.sin(angle) * radius, 0] as [number, number, number]);
    }
    return arr;
  }, [count, radius]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed;
    }
  });

  return (
    <group ref={ref} rotation={[tiltX, 0, 0]}>
      {dots.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[size, 8, 8]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={3}
          />
        </mesh>
      ))}
    </group>
  );
}

function StarField({ count = 400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#6366f1"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

function HUDRings() {
  const rings = useMemo(() => {
    return [2.5, 3.0, 3.5].map((radius) => {
      const pts: THREE.Vector3[] = [];
      const segments = 80;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: "#3b82f6",
        transparent: true,
        opacity: 0.08,
      });
      return new THREE.Line(geo, mat);
    });
  }, []);

  return (
    <>
      {rings.map((ring, i) => (
        <primitive key={i} object={ring} />
      ))}
    </>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.2,
        0.02
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.1,
        0.02
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 4]} intensity={5} color="#3b82f6" distance={12} />
      <pointLight position={[3, 2, 2]} intensity={2} color="#8b5cf6" distance={10} />
      <pointLight position={[-2, -2, 1]} intensity={1} color="#06b6d4" distance={8} />
      <pointLight position={[0, 0, 0]} intensity={4} color="#60a5fa" distance={5} />

      <group ref={groupRef}>
        <EnergySphere />

        {/* Inner rings - fast, thick, bright */}
        <EnergyRing radius={1.4} speed={0.6} tiltX={1.2} tiltY={0.3} color="#3b82f6" thickness={0.035} opacity={0.7} />
        <EnergyRing radius={1.4} speed={-0.45} tiltX={0.4} tiltY={1.0} color="#8b5cf6" thickness={0.03} opacity={0.5} />

        {/* Mid rings */}
        <EnergyRing radius={1.8} speed={0.28} tiltX={1.5} tiltY={0.2} color="#06b6d4" thickness={0.025} opacity={0.45} />
        <EnergyRing radius={2.1} speed={-0.2} tiltX={0.7} tiltY={0.8} color="#3b82f6" thickness={0.022} opacity={0.35} />

        {/* Outer rings - slow */}
        <EnergyRing radius={2.5} speed={0.12} tiltX={1.0} tiltY={0.5} color="#8b5cf6" thickness={0.018} opacity={0.2} />
        <EnergyRing radius={2.9} speed={-0.08} tiltX={0.3} tiltY={1.2} color="#06b6d4" thickness={0.015} opacity={0.12} />

        {/* Orbiting dots */}
        <OrbitingDots count={10} radius={1.3} speed={0.6} tiltX={1.2} />
        <OrbitingDots count={8} radius={1.7} speed={0.25} tiltX={1.5} size={0.025} />
        <OrbitingDots count={14} radius={2.0} speed={-0.18} tiltX={0.7} size={0.02} />

        {/* HUD circles */}
        <HUDRings />
      </group>

      <StarField count={500} />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0.3, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
