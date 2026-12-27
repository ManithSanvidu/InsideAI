"use client";

import { Canvas, useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useEffect, useRef, useState } from "react";

const PARTICLE_COUNT = 60;
const CONNECT_DISTANCE = 3.5;

function Particles() {
  const { scene } = useThree();
  const particlesRef = useRef<THREE.Points>(null!);
  const linesRef = useRef<THREE.LineSegments>(null!);
  const positionsRef = useRef<Float32Array>(null!);
  const velocitiesRef = useRef<Float32Array>(null!);
  const [size] = useState(() => Math.min(window.innerWidth, window.innerHeight));

  useEffect(() => {
    const count = PARTICLE_COUNT;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * size * 0.004;
      positions[i + 1] = (Math.random() - 0.5) * size * 0.004;
      positions[i + 2] = (Math.random() - 0.5) * 2;
      velocities[i] = (Math.random() - 0.5) * 0.4;
      velocities[i + 1] = (Math.random() - 0.5) * 0.4;
      velocities[i + 2] = (Math.random() - 0.5) * 0.2;
      const t = i / (count * 3);
      colors[i] = 0.4 + 0.3 * t;
      colors[i + 1] = 0.2 + 0.5 * t;
      colors[i + 2] = 0.6 + 0.3 * (1 - t);
    }

    positionsRef.current = positions;
    velocitiesRef.current = velocities;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    particlesRef.current = new THREE.Points(geo, mat);
    scene.add(particlesRef.current);

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(0), 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.15,
    });
    linesRef.current = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(linesRef.current);

    return () => {
      scene.remove(particlesRef.current);
      scene.remove(linesRef.current);
    };
  }, [scene, size]);

  useFrame((_state, delta) => {
    const positions = positionsRef.current;
    const velocities = velocitiesRef.current;
    if (!positions || !velocities) return;

    for (let i = 0; i < PARTICLE_COUNT * 3; i += 3) {
      positions[i] += velocities[i] * delta;
      positions[i + 1] += velocities[i + 1] * delta;
      positions[i + 2] += velocities[i + 2] * delta;
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;

    // Rebuild connector lines by proximity
    const vertices: number[] = [];
    const thresholdSq = CONNECT_DISTANCE * CONNECT_DISTANCE;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const jx = j * 3;
        const dx = positions[ix] - positions[jx];
        const dy = positions[ix + 1] - positions[jx + 1];
        const dz = positions[ix + 2] - positions[jx + 2];
        if (dx * dx + dy * dy + dz * dz < thresholdSq) {
          vertices.push(positions[ix], positions[ix + 1], positions[ix + 2]);
          vertices.push(positions[jx], positions[jx + 1], positions[jx + 2]);
        }
      }
    }
    const geo = linesRef.current.geometry as THREE.BufferGeometry;
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  });

  return null;
}

interface ParticleNetworkProps {
  className?: string;
}

export default function ParticleNetwork({ className }: ParticleNetworkProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Canvas
      className={className}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#a78bfa" />
      <Particles />
    </Canvas>
  );
}
