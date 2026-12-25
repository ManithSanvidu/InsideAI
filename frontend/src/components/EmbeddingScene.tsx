"use client";

import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import type { EmbeddingItem } from "../lib/api";

interface Props{
    items:EmbeddingItem[];
    selected:number;
    onSelect:(index:number)=>void;
}

export default function EmbeddingScene({items,selected,onSelect}:Props){
    return(
        <Canvas camera={{position:[4,3,5], fov:50}}>
            <ambientLight intensity={0.8}/>
            <directionalLight position={[5,5,5]}/>
            <gridHelper args={[8, 8, "#444", "#222"]} />
            <axesHelper args={[3]} />

            {items.map((item, i) => (
                <mesh
                    key={i}
                    position={[
                        item.coordinates[0]*3,
                        item.coordinates[1]*3,
                        item.coordinates[2]*3,
                    ]}
                    onClick={(e)=>{
                        e.stopPropagation();
                        onSelect(i);
                    }}
                >
                    <sphereGeometry args={[i===selected?0.14:0.09,24,24]}/>
                    <meshStandardMaterial color={`hsl(${(i*67)%360},75%,60%)`}/>
                    <Html distanceFactor={8} style={{pointerEvents:"none"}}>
                        <span className="whitespace-nowrap text-xs text-white">{item.text}</span>
                    </Html>
                </mesh>
            ))}
            <OrbitControls/>
        </Canvas>


    )
}