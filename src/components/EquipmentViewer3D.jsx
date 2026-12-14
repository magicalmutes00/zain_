import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import {
  EquipmentPad,
  FireAssembly,
  CCTVAssembly,
  ElectricalAssembly,
  PlumbingAssembly,
  LPGAssembly,
} from './SystemModels';

const ASSEMBLY_MAP = {
  fire: FireAssembly,
  cctv: CCTVAssembly,
  electrical: ElectricalAssembly,
  plumbing: PlumbingAssembly,
  lpg: LPGAssembly,
};

export default function EquipmentViewer3D({ systemId, accentColor = '#F88A32', height = '360px' }) {
  const AssemblyComponent = ASSEMBLY_MAP[systemId];

  return (
    <div className="solo-viewer" style={{ height }}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [1.55, 1.15, 2.15], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.18,
        }}
      >
        <color attach="background" args={['#060913']} />

        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="rect" intensity={2.6} position={[0, 5, -8]} scale={[10, 6, 1]} color="#ffffff" />
            <Lightformer form="rect" intensity={1.6} position={[-5, 3, 4]} scale={[8, 4, 1]} color="#38bdf8" />
            <Lightformer form="rect" intensity={1.8} position={[5, 2, 4]} scale={[8, 4, 1]} color={accentColor} />
          </group>
        </Environment>

        <ambientLight intensity={0.4} />
        <directionalLight castShadow position={[5, 8, 5]} intensity={1.6} color="#fff7ed" />
        <pointLight position={[0, 1.5, 1.5]} intensity={1.4} color={accentColor} />

        <Sparkles count={28} scale={[3, 2, 3]} size={1.2} speed={0.25} opacity={0.35} color={accentColor} />

        <group position={[0, -0.18, 0]}>
          <EquipmentPad accentColor={accentColor} isActive />
          {AssemblyComponent && <AssemblyComponent isActive />}
        </group>

        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={1.35}
          maxDistance={3.8}
          maxPolarAngle={Math.PI / 2 - 0.05}
          autoRotate
          autoRotateSpeed={1.2}
        />
      </Canvas>
      <span className="solo-viewer__hint">Drag to rotate 360° · Scroll to zoom</span>
    </div>
  );
}
