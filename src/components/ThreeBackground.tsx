"use client";

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// A cluster of floating interconnected-looking nodes (octahedrons)
function FloatingNodes() {
  const groupRef = useRef<THREE.Group>(null!);
  
  // Generate random stable properties for 80 discrete structural nodes
  const [nodes] = React.useState(() => {
    return new Array(80).fill(0).map(() => ({
      position: [
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
      ],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        0,
      ],
      scale: Math.random() * 0.3 + 0.05,
      isCyan: Math.random() > 0.5
    }));
  });

  // Slowly rotate the entire floating group
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.02;
      groupRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <mesh 
          key={i} 
          position={node.position as [number, number, number]} 
          rotation={node.rotation as [number, number, number]} 
          scale={node.scale}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial 
            color={node.isCyan ? "#00e5ff" : "#ff00ea"} 
            wireframe 
            transparent 
            opacity={0.3} 
          />
        </mesh>
      ))}
    </group>
  );
}

// An upgraded, intricate technical core
function TechShape() {
  const coreRef = useRef<THREE.Mesh>(null!);
  const shellRef = useRef<THREE.Mesh>(null!);
  const knotRef = useRef<THREE.Mesh>(null!);
  const outerRingRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    // Elegant opposing rotations for individual components
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.2;
      coreRef.current.rotation.y += delta * 0.3;
    }
    if (shellRef.current) {
      shellRef.current.rotation.x -= delta * 0.1;
      shellRef.current.rotation.y -= delta * 0.15;
    }
    if (knotRef.current) {
      knotRef.current.rotation.z += delta * 0.15;
      knotRef.current.rotation.y += delta * 0.05;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x -= delta * 0.05;
      outerRingRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Solid yet transparent bright inner core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.2, 0]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.15} />
      </mesh>
      
      {/* Wireframe precise shell representing structural integrity */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.8} />
      </mesh>
      
      {/* Intricate TorusKnot representing complex algorithms/data flow */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[2.8, 0.03, 160, 32]} />
        <meshBasicMaterial color="#ff00ea" transparent opacity={0.5} />
      </mesh>
      
      {/* Deep outer framing ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[4.5, 0.01, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

// Deeper, more expansive data particle field
function Particles() {
  const pointsRef = useRef<THREE.Points>(null!);
  
  const [positions] = React.useState(() => {
    const coords = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000 * 3; i++) {
        // distribute over a vast background radius
        coords[i] = (Math.random() - 0.5) * 150;
    }
    return coords;
  });

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.01;
      pointsRef.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <float32BufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      {/* Larger, brighter standard particles */}
      <pointsMaterial color="#ffffff" size={0.15} sizeAttenuation transparent opacity={0.6} />
    </points>
  );
}

// Advanced global mouse tracking rig for pronounced parallax effect
function MouseRig({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null!);
  const pointer = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      target.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Smooth dampening interpretation towards the mouse target
      pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, target.current.x, delta * 3);
      pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, target.current.y, delta * 3);
      
      const targetRotationX = (pointer.current.y * Math.PI) / 8;
      const targetRotationY = (pointer.current.x * Math.PI) / 8;
      
      // Update Rotations relative to smoothly transitioned pointers
      groupRef.current.rotation.x = targetRotationX;
      groupRef.current.rotation.y = targetRotationY;
      
      // Translate XYZ to create actual physical depth swaying
      groupRef.current.position.x = pointer.current.x * 0.5;
      groupRef.current.position.y = pointer.current.y * 0.5;
    }
  });
  
  return <group ref={groupRef}>{children}</group>;
}

export default function ThreeBackground() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.4,
      }}
    >
      {/* Increased Z distance to fit expansive geometries */}
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <MouseRig>
          <TechShape />
          <FloatingNodes />
          <Particles />
        </MouseRig>
      </Canvas>
    </div>
  );
}
