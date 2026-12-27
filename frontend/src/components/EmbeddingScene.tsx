"use client";

import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import type { EmbeddingItem } from "../lib/api";

interface Props {
  items: EmbeddingItem[];
  selected: number;
  onSelect: (index: number) => void;
}

export default function EmbeddingScene({
  items,
  selected,
  onSelect,
}: Props) {
  return (
    <Canvas
      camera={{ position: [4, 3, 5], fov: 50 }}
      className="rounded-xl border border-border bg-surface shadow-sm"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <gridHelper args={[8, 8, "#e5e5ea", "#f2f2f7"]} />
      <axesHelper args={[3]} />

      {items.map((item, i) => (
        <mesh
          key={i}
          position={[
            item.coordinates[0] * 3,
            item.coordinates[1] * 3,
            item.coordinates[2] * 3,
          ]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(i);
          }}
        >
          <sphereGeometry args={[i === selected ? 0.14 : 0.09, 24, 24]} />
          <meshStandardMaterial
            color={`hsl(${(i * 67) % 360}, 55%, 55%)`}
          />
          <Html distanceFactor={8} style={{ pointerEvents: "none" }}>
            <span
              className={`whitespace-nowrap text-xs font-medium px-1.5 py-0.5 rounded bg-surface/90 backdrop-blur border border-border ${
                i === selected ? "text-accent shadow" : "text-text-secondary"
              }`}
            >
              {item.text}
            </span>
          </Html>
        </mesh>
      ))}
      <OrbitControls />
    </Canvas>
  );
}
