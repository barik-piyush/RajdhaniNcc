import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function TacticalTerrainMesh({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const radarRef = useRef<THREE.Group>(null);
  const sweepRef = useRef<THREE.Mesh>(null);

  const segments = isMobile ? 40 : 72;

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(20, 12, segments, segments);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const ridge =
        Math.sin(x * 0.42) * Math.cos(y * 0.44) * 0.95 +
        Math.sin((x - y) * 0.32) * 0.48 +
        Math.cos(x * 0.85 + y * 0.55) * 0.24;
      pos.setZ(i, ridge);
    }
    geo.computeVertexNormals();
    return geo;
  }, [segments]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(t * 0.07) * 0.045;
      meshRef.current.position.y = -1.45 + Math.sin(t * 0.22) * 0.06;
    }
    if (radarRef.current) {
      radarRef.current.rotation.z = t * 0.08;
      radarRef.current.rotation.x = 0.46 + Math.sin(t * 0.2) * 0.05;
    }
    if (sweepRef.current) {
      sweepRef.current.rotation.z = -t * 0.45;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[6, 7, 4]} intensity={1.3} color="#e0be68" />
      <pointLight position={[-4, 3, 3]} intensity={0.75} color="#6f8a5c" />

      {/* Tactical Combat Topographic Sector Wireframe */}
      <mesh
        ref={meshRef}
        geometry={geometry}
        position={[0.4, -1.45, -1.6]}
        rotation={[-1.08, 0.14, -0.16]}
      >
        <meshStandardMaterial color="#5e794a" wireframe transparent opacity={0.38} />
      </mesh>

      {/* Special-Ops Tactical Rangefinder & Azimuth Target Assembly */}
      <group ref={radarRef} position={[3.15, 0.5, -1.75]} rotation={[0.46, -0.32, 0]}>
        <mesh>
          <torusGeometry args={[2.25, 0.015, 12, isMobile ? 52 : 96]} />
          <meshStandardMaterial color="#d1ad56" metalness={0.75} roughness={0.28} transparent opacity={0.58} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 5]}>
          <torusGeometry args={[1.65, 0.012, 12, isMobile ? 44 : 76]} />
          <meshStandardMaterial color="#6f8a5c" metalness={0.55} roughness={0.42} transparent opacity={0.46} />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0.4, 0]}>
          <torusGeometry args={[2.65, 0.009, 10, isMobile ? 40 : 72]} />
          <meshStandardMaterial color="#d1ad56" metalness={0.6} roughness={0.35} transparent opacity={0.28} />
        </mesh>
        <mesh ref={sweepRef}>
          <ringGeometry args={[0.92, 0.96, isMobile ? 28 : 48, 1, 0, Math.PI * 0.65]} />
          <meshBasicMaterial color="#d1ad56" transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial color="#d1ad56" wireframe transparent opacity={0.75} />
        </mesh>
      </group>
    </>
  );
}

export default function HeroTopographyScene({ isMobile }: { isMobile: boolean }) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <TacticalTerrainMesh isMobile={isMobile} />
    </Canvas>
  );
}
