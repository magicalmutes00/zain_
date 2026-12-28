import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  fbm1D,
  getProceduralSurfaceMaps,
  getGaugeDialTexture,
  getHazardStripeTexture,
} from '../utils/proceduralNoise';

function useSurfaceMaterials() {
  return useMemo(() => {
    const powder = getProceduralSurfaceMaps('powder');
    const brushed = getProceduralSurfaceMaps('brushed');
    const concrete = getProceduralSurfaceMaps('concrete');
    const treadplate = getProceduralSurfaceMaps('treadplate');

    return {
      skidTreadplate: {
        color: '#1e293b',
        metalness: 0.85,
        roughness: 0.38,
        map: treadplate.map,
        bumpMap: treadplate.bumpMap,
        bumpScale: 0.006,
        roughnessMap: treadplate.roughnessMap,
      },
      steelDark: {
        color: '#1e293b',
        metalness: 0.85,
        roughness: 0.34,
        map: powder.map,
        bumpMap: powder.bumpMap,
        bumpScale: 0.004,
        roughnessMap: powder.roughnessMap,
      },
      steelBright: {
        color: '#cbd5e1',
        metalness: 0.92,
        roughness: 0.22,
        map: brushed.map,
        bumpMap: brushed.bumpMap,
        bumpScale: 0.0025,
        roughnessMap: brushed.roughnessMap,
      },
      chrome: {
        color: '#e2e8f0',
        metalness: 0.98,
        roughness: 0.1,
        bumpMap: brushed.bumpMap,
        bumpScale: 0.0015,
      },
      fireRed: {
        color: '#c81e1e',
        metalness: 0.45,
        roughness: 0.3,
        map: powder.map,
        bumpMap: powder.bumpMap,
        bumpScale: 0.0035,
        roughnessMap: powder.roughnessMap,
      },
      copper: {
        color: '#d97736',
        metalness: 0.92,
        roughness: 0.24,
        map: brushed.map,
        bumpMap: brushed.bumpMap,
        bumpScale: 0.002,
      },
      brass: {
        color: '#d4a73a',
        metalness: 0.88,
        roughness: 0.26,
        map: brushed.map,
        bumpMap: brushed.bumpMap,
        bumpScale: 0.002,
      },
      switchgearGray: {
        color: '#334155',
        metalness: 0.55,
        roughness: 0.44,
        map: powder.map,
        bumpMap: powder.bumpMap,
        bumpScale: 0.004,
        roughnessMap: powder.roughnessMap,
      },
      tankWhite: {
        color: '#e5e7eb',
        metalness: 0.3,
        roughness: 0.3,
        map: powder.map,
        bumpMap: powder.bumpMap,
        bumpScale: 0.003,
      },
      pumpBlue: {
        color: '#0284c7',
        metalness: 0.5,
        roughness: 0.28,
        map: powder.map,
        bumpMap: powder.bumpMap,
        bumpScale: 0.003,
      },
      gasYellow: {
        color: '#eab308',
        metalness: 0.45,
        roughness: 0.32,
        map: powder.map,
        bumpMap: powder.bumpMap,
        bumpScale: 0.003,
      },
      ceramicRed: { color: '#991b1b', metalness: 0.2, roughness: 0.15 },
      padConcrete: {
        color: '#0f172a',
        metalness: 0.65,
        roughness: 0.5,
        map: concrete.map,
        bumpMap: concrete.bumpMap,
        bumpScale: 0.006,
        roughnessMap: concrete.roughnessMap,
      },
    };
  }, []);
}

const MAT = {
  steelDark: { color: '#1e293b', metalness: 0.85, roughness: 0.3 },
  steelBright: { color: '#cbd5e1', metalness: 0.92, roughness: 0.18 },
  chrome: { color: '#e2e8f0', metalness: 0.98, roughness: 0.08 },
  fireRed: { color: '#c81e1e', metalness: 0.45, roughness: 0.28 },
  copper: { color: '#d97736', metalness: 0.92, roughness: 0.22 },
  brass: { color: '#d4a73a', metalness: 0.88, roughness: 0.24 },
  switchgearGray: { color: '#334155', metalness: 0.55, roughness: 0.42 },
  tankWhite: { color: '#e5e7eb', metalness: 0.3, roughness: 0.28 },
  pumpBlue: { color: '#0284c7', metalness: 0.5, roughness: 0.25 },
  gasYellow: { color: '#eab308', metalness: 0.45, roughness: 0.3 },
  ceramicRed: { color: '#991b1b', metalness: 0.2, roughness: 0.15 },
};

function PressureGauge({ position, rotation = [0, 0, 0], scale = 1 }) {
  const dialMap = useMemo(() => getGaugeDialTexture(), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.03, 20]} />
        <meshStandardMaterial {...MAT.brass} />
      </mesh>
      <mesh position={[0, 0, 0.017]}>
        <circleGeometry args={[0.045, 24]} />
        <meshStandardMaterial map={dialMap} roughness={0.25} />
      </mesh>
      <mesh position={[0.008, 0.01, 0.021]} rotation={[0, 0, -0.6]}>
        <boxGeometry args={[0.006, 0.03, 0.003]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
    </group>
  );
}

function Handwheel({ position, rotation = [0, 0, 0], color = '#dc2626' }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <torusGeometry args={[0.075, 0.012, 10, 24]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.14, 8]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.008, 0.008, 0.14, 8]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function BoltRing({ radius = 0.075, count = 6, position = [0, 0, 0], rotation = [0, 0, 0], mat }) {
  const bolts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return [Math.cos(a) * radius, 0, Math.sin(a) * radius];
      }),
    [radius, count]
  );

  return (
    <group position={position} rotation={rotation}>
      {bolts.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <cylinderGeometry args={[0.008, 0.008, 0.016, 6]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      ))}
    </group>
  );
}

function LouverVent({ position, width = 0.18, slats = 4, mat }) {
  return (
    <group position={position}>
      {Array.from({ length: slats }, (_, i) => (
        <mesh key={i} position={[0, (i - (slats - 1) / 2) * 0.022, 0]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[width, 0.008, 0.014]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      ))}
    </group>
  );
}

export function EquipmentPad({ accentColor, isActive }) {
  const mats = useSurfaceMaterials();
  return (
    <group position={[0, -0.14, 0]}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[0.72, 0.78, 0.08, 8]} />
        <meshStandardMaterial {...mats.padConcrete} />
      </mesh>
      <BoltRing radius={0.67} count={8} position={[0, 0.044, 0]} mat={mats.steelBright} />
      <mesh position={[0, 0.042, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.62, 0.66, 32]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={isActive ? 0.95 : 0.45}
        />
      </mesh>
    </group>
  );
}

/* 1. FIRE DETECTION & PROTECTION — UL/FM Fire Pump Skid + Riser & Controller */
export function FireAssembly({ isActive }) {
  const rotorRef = useRef();
  const pumpGroupRef = useRef();
  const mats = useSurfaceMaterials();

  useFrame((state, delta) => {
    if (rotorRef.current) {
      rotorRef.current.rotation.z += delta * (isActive ? 6 : 2);
    }
    if (pumpGroupRef.current) {
      const t = state.clock.elapsedTime;
      const amp = isActive ? 0.0035 : 0.0012;
      pumpGroupRef.current.position.y = -0.06 + fbm1D(t * 14) * amp;
    }
  });

  return (
    <group ref={pumpGroupRef} position={[0, -0.06, 0]} scale={1.15}>
      {/* Structural Treadplate Steel Skid Base */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.06, 0.56]} />
        <meshStandardMaterial {...mats.skidTreadplate} />
      </mesh>

      {/* Electric Drive Motor (Left) with Cooling Fins */}
      <group position={[-0.2, 0.21, 0.05]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.34, 24]} />
          <meshStandardMaterial {...MAT.fireRed} />
        </mesh>
        {[-0.1, -0.04, 0.02, 0.08].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.152, 0.152, 0.015, 24]} />
            <meshStandardMaterial {...MAT.fireRed} />
          </mesh>
        ))}
        {/* Motor Junction Box */}
        <mesh position={[0, 0.16, 0]} castShadow>
          <boxGeometry args={[0.1, 0.06, 0.1]} />
          <meshStandardMaterial {...MAT.steelDark} />
        </mesh>
      </group>

      {/* Coupling Guard */}
      <mesh ref={rotorRef} position={[0.02, 0.21, 0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.065, 0.065, 0.12, 12]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* Centrifugal Volute Pump Casing (Right) */}
      <group position={[0.21, 0.21, 0.05]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.14, 24]} />
          <meshStandardMaterial {...MAT.fireRed} />
        </mesh>
        {/* Suction Flange + Bolt Ring */}
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 0.12, 16]} />
          <meshStandardMaterial {...mats.fireRed} />
        </mesh>
        <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.095, 0.095, 0.022, 16]} />
          <meshStandardMaterial {...mats.steelBright} />
        </mesh>
        <BoltRing radius={0.075} count={6} position={[0.21, 0, 0]} rotation={[0, 0, Math.PI / 2]} mat={mats.chrome} />
      </group>

      {/* Vertical Discharge Riser + Bolted Flanges + OS&Y Gate Valve */}
      <mesh position={[0.21, 0.48, 0.05]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.42, 16]} />
        <meshStandardMaterial {...mats.fireRed} />
      </mesh>
      <mesh position={[0.21, 0.34, 0.05]}>
        <cylinderGeometry args={[0.078, 0.078, 0.02, 16]} />
        <meshStandardMaterial {...mats.steelBright} />
      </mesh>
      <BoltRing radius={0.062} count={6} position={[0.21, 0.352, 0.05]} mat={mats.chrome} />
      <mesh position={[0.21, 0.46, 0.05]}>
        <cylinderGeometry args={[0.072, 0.072, 0.08, 16]} />
        <meshStandardMaterial {...mats.steelBright} />
      </mesh>
      <Handwheel position={[0.21, 0.46, 0.14]} rotation={[Math.PI / 2, 0, 0]} />
      <PressureGauge position={[0.21, 0.62, 0.11]} />

      {/* Auxiliary Vertical Jockey Pump (Back Right) */}
      <group position={[0.32, 0.22, -0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.052, 0.058, 0.28, 16]} />
          <meshStandardMaterial {...mats.steelBright} />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.12, 16]} />
          <meshStandardMaterial {...mats.fireRed} />
        </mesh>
      </group>

      {/* Armored Conduit Linking Motor to Controller */}
      <mesh position={[-0.18, 0.22, -0.07]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.24, 10]} />
        <meshStandardMaterial {...mats.steelBright} />
      </mesh>

      {/* Wall-Mounted Fire Pump Controller Cabinet (Back) */}
      <group position={[-0.16, 0.36, -0.19]}>
        <mesh castShadow>
          <boxGeometry args={[0.32, 0.48, 0.12]} />
          <meshStandardMaterial {...mats.fireRed} />
        </mesh>
        {/* Cabinet Door Seam & Chrome Latch */}
        <mesh position={[0.12, 0, 0.064]}>
          <boxGeometry args={[0.018, 0.07, 0.016]} />
          <meshStandardMaterial {...mats.chrome} />
        </mesh>
        <LouverVent position={[0, -0.14, 0.062]} width={0.2} slats={4} mat={mats.steelDark} />
        {/* Digital Display & Status LEDs */}
        <mesh position={[0, 0.09, 0.063]}>
          <boxGeometry args={[0.16, 0.09, 0.005]} />
          <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.45} />
        </mesh>
        <mesh position={[-0.06, -0.02, 0.063]}>
          <sphereGeometry args={[0.014, 10, 10]} />
          <meshBasicMaterial color="#22c55e" />
        </mesh>
        <mesh position={[0, -0.02, 0.063]}>
          <sphereGeometry args={[0.014, 10, 10]} />
          <meshBasicMaterial color="#f88a32" />
        </mesh>
        <mesh position={[0.06, -0.02, 0.063]}>
          <sphereGeometry args={[0.014, 10, 10]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
      </group>
    </group>
  );
}

/* 2. CCTV & SECURITY — Dual PTZ Dome + Bullet Camera Mast with Volumetric Scan */
export function CCTVAssembly({ isActive }) {
  const ptzRef = useRef();
  const mats = useSurfaceMaterials();

  useFrame((state) => {
    if (ptzRef.current) {
      const t = state.clock.elapsedTime;
      ptzRef.current.rotation.y =
        Math.sin(t * 0.85) * 0.8 + fbm1D(t * 0.45) * 0.25;
    }
  });

  return (
    <group position={[0, -0.08, 0]} scale={1.15}>
      {/* Bolted Base Flange + Anchor Bolts */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.25, 0.05, 16]} />
        <meshStandardMaterial {...mats.steelDark} />
      </mesh>
      <BoltRing radius={0.19} count={6} position={[0, 0.058, 0]} mat={mats.chrome} />

      {/* Brushed Aluminum Mast + Mounting Collars */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.06, 0.72, 20]} />
        <meshStandardMaterial {...mats.steelBright} />
      </mesh>
      {[0.22, 0.48, 0.66].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.066, 0.066, 0.025, 16]} />
          <meshStandardMaterial {...mats.steelDark} />
        </mesh>
      ))}

      {/* Waterproof Junction Box */}
      <mesh position={[0, 0.34, 0.06]} castShadow>
        <boxGeometry args={[0.14, 0.16, 0.09]} />
        <meshStandardMaterial {...MAT.tankWhite} />
      </mesh>

      {/* Swan-Neck Mounting Arm */}
      <mesh position={[0.12, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.24, 14]} />
        <meshStandardMaterial {...MAT.tankWhite} />
      </mesh>

      {/* Motorized PTZ Speed-Dome Camera */}
      <group ref={ptzRef} position={[0.22, 0.56, 0]}>
        {/* Upper Weather Shroud */}
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.12, 0.11, 24]} />
          <meshStandardMaterial {...MAT.tankWhite} />
        </mesh>
        {/* Smoked Acrylic Dome */}
        <mesh position={[0, -0.01, 0]}>
          <sphereGeometry args={[0.11, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshPhysicalMaterial
            color="#020617"
            metalness={0.2}
            roughness={0.08}
            transmission={0.3}
            transparent
            opacity={0.9}
          />
        </mesh>
        {/* Internal Optical Lens + Cyan IR Ring */}
        <mesh position={[0, -0.03, 0.08]} rotation={[Math.PI / 2.4, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.038, 0.04, 16]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#38bdf8"
            emissiveIntensity={isActive ? 1.5 : 0.7}
          />
        </mesh>
        {/* Volumetric Scan Cone */}
        <mesh position={[0, -0.15, 0.38]} rotation={[Math.PI / 2.25, 0, 0]}>
          <coneGeometry args={[0.24, 0.68, 24, 1, true]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={isActive ? 0.26 : 0.12}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Secondary Fixed Bullet Camera with Sunshield Hood (Left) */}
      <group position={[-0.14, 0.58, 0.06]} rotation={[0.15, -0.45, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.18, 16]} />
          <meshStandardMaterial {...mats.tankWhite} />
        </mesh>
        {/* Top Weather Visor Hood */}
        <mesh position={[0, 0.036, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.052, 0.052, 0.2, 16, 1, false, -Math.PI * 0.45, Math.PI * 0.9]} />
          <meshStandardMaterial {...mats.steelDark} />
        </mesh>
        <mesh position={[0, 0, 0.095]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.015, 16]} />
          <meshStandardMaterial color="#020617" emissive="#38bdf8" emissiveIntensity={0.8} />
        </mesh>
      </group>
    </group>
  );
}

/* 3. ELECTRICAL ENGINEERING — LV Main Switchgear (MDB) + Copper Busbars & Transformer */
export function ElectricalAssembly({ isActive }) {
  const mats = useSurfaceMaterials();
  const hazardTex = useMemo(() => getHazardStripeTexture(), []);
  return (
    <group position={[0, -0.08, 0]} scale={1.12}>
      {/* Plinth Base */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.06, 0.48]} />
        <meshStandardMaterial {...mats.skidTreadplate} />
      </mesh>

      {/* Left Bay: Main Incoming Breaker Cabinet */}
      <group position={[-0.22, 0.36, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.62, 0.42]} />
          <meshStandardMaterial {...mats.switchgearGray} />
        </mesh>
        {/* Digital Power Meter */}
        <mesh position={[-0.07, 0.18, 0.215]}>
          <boxGeometry args={[0.11, 0.08, 0.01]} />
          <meshStandardMaterial color="#020617" emissive="#38bdf8" emissiveIntensity={0.6} />
        </mesh>
        {/* R-Y-B Phase Indicator Lights */}
        {[
          { x: 0.06, color: '#ef4444' },
          { x: 0.1, color: '#eab308' },
          { x: 0.14, color: '#3b82f6' },
        ].map((led) => (
          <mesh key={led.x} position={[led.x, 0.18, 0.215]}>
            <sphereGeometry args={[0.012, 10, 10]} />
            <meshBasicMaterial color={led.color} />
          </mesh>
        ))}
        {/* Rotary Breaker Handle + Louver Vents + Hazard Plaque */}
        <mesh position={[0.11, -0.02, 0.22]}>
          <boxGeometry args={[0.03, 0.09, 0.025]} />
          <meshStandardMaterial {...mats.chrome} />
        </mesh>
        <LouverVent position={[0, -0.18, 0.214]} width={0.24} slats={4} mat={mats.steelDark} />
        <mesh position={[-0.08, 0.02, 0.214]}>
          <boxGeometry args={[0.07, 0.045, 0.006]} />
          <meshStandardMaterial map={hazardTex} metalness={0.25} roughness={0.35} />
        </mesh>
      </group>

      {/* Right Bay: Windowed Copper Busbar Section */}
      <group position={[0.21, 0.36, 0]}>
        {/* Back & Side Enclosure */}
        <mesh position={[0, 0, -0.06]} castShadow>
          <boxGeometry args={[0.4, 0.62, 0.28]} />
          <meshStandardMaterial {...MAT.switchgearGray} />
        </mesh>
        {/* 3 Solid Copper Busbars */}
        {[-0.1, 0, 0.1].map((x) => (
          <group key={x} position={[x, 0, 0.1]}>
            <mesh castShadow>
              <boxGeometry args={[0.036, 0.48, 0.018]} />
              <meshStandardMaterial
                {...MAT.copper}
                emissive="#facc15"
                emissiveIntensity={isActive ? 0.35 : 0.1}
              />
            </mesh>
            {/* Red Ceramic Insulator Stand-offs */}
            {[-0.16, 0.16].map((y) => (
              <mesh key={y} position={[0, y, -0.03]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.022, 0.022, 0.04, 12]} />
                <meshStandardMaterial {...MAT.ceramicRed} />
              </mesh>
            ))}
          </group>
        ))}
        {/* Protective Glass Viewing Door */}
        <mesh position={[0, 0, 0.17]}>
          <boxGeometry args={[0.38, 0.56, 0.01]} />
          <meshPhysicalMaterial
            color="#94a3b8"
            transmission={0.75}
            transparent
            opacity={0.35}
            roughness={0.08}
          />
        </mesh>
      </group>
    </group>
  );
}

/* 4. PLUMBING & WATER NETWORKS — Twin Multistage Booster Pumps + Pressure Vessel & Brass Valves */
export function PlumbingAssembly({ isActive }) {
  const skidRef = useRef();
  const mats = useSurfaceMaterials();

  useFrame((state) => {
    if (skidRef.current) {
      const amp = isActive ? 0.0028 : 0.001;
      skidRef.current.position.y = -0.08 + fbm1D(state.clock.elapsedTime * 16) * amp;
    }
  });

  return (
    <group ref={skidRef} position={[0, -0.08, 0]} scale={1.15}>
      {/* Stainless Treadplate Skid Base */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.05, 0.52]} />
        <meshStandardMaterial {...mats.skidTreadplate} />
      </mesh>

      {/* Twin Vertical Multistage Pumps with Machined Impeller Stage Rings */}
      {[-0.22, 0.04].map((x) => (
        <group key={x} position={[x, 0.06, 0.06]}>
          {/* Pump Base & Stainless Impeller Stack */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.085, 0.24, 20]} />
            <meshStandardMaterial {...mats.chrome} />
          </mesh>
          {[0.06, 0.1, 0.14, 0.18, 0.22].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[0.084, 0.084, 0.01, 20]} />
              <meshStandardMaterial {...mats.steelDark} />
            </mesh>
          ))}
          {/* Upper Blue Electric Motor + Cooling Fins */}
          <mesh position={[0, 0.35, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.2, 20]} />
            <meshStandardMaterial {...mats.pumpBlue} />
          </mesh>
          {/* Motor Top Fan Cowl */}
          <mesh position={[0, 0.47, 0]}>
            <cylinderGeometry args={[0.065, 0.08, 0.05, 18]} />
            <meshStandardMaterial {...mats.steelDark} />
          </mesh>
        </group>
      ))}

      {/* Blue Diaphragm Pressure Expansion Tank (Right) */}
      <group position={[0.28, 0.28, -0.05]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.11, 0.24, 12, 20]} />
          <meshStandardMaterial {...MAT.pumpBlue} />
        </mesh>
        <PressureGauge position={[0, 0.25, 0.04]} />
      </group>

      {/* Copper / Stainless Discharge Manifold Header */}
      <mesh position={[-0.08, 0.16, 0.19]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.56, 16]} />
        <meshStandardMaterial
          {...MAT.copper}
          emissive="#2dd4bf"
          emissiveIntensity={isActive ? 0.25 : 0.05}
        />
      </mesh>

      {/* Brass Isolation Valves */}
      {[-0.22, 0.04].map((x) => (
        <group key={x} position={[x, 0.16, 0.19]}>
          <mesh>
            <boxGeometry args={[0.06, 0.06, 0.06]} />
            <meshStandardMaterial {...MAT.brass} />
          </mesh>
          <mesh position={[0, 0.05, 0.02]} rotation={[0, 0.4, 0]}>
            <boxGeometry args={[0.08, 0.015, 0.02]} />
            <meshStandardMaterial {...MAT.fireRed} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* 5. LPG GAS SYSTEMS — Horizontal ASME Bullet Tank + Yellow Piping, Solenoid & Twin Cylinders */
export function LPGAssembly({ isActive }) {
  const mats = useSurfaceMaterials();
  return (
    <group position={[0, -0.08, 0]} scale={1.12}>
      {/* Concrete / Treadplate Foundation Pad */}
      <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.05, 0.56]} />
        <meshStandardMaterial {...mats.skidTreadplate} />
      </mesh>

      {/* Twin Steel Saddle Supports */}
      {[-0.2, 0.12].map((x) => (
        <mesh key={x} position={[x, 0.11, -0.06]} castShadow>
          <boxGeometry args={[0.07, 0.14, 0.28]} />
          <meshStandardMaterial {...MAT.steelDark} />
        </mesh>
      ))}

      {/* Horizontal Pressurized ASME LPG Bullet Tank + Welded Stiffening Rings */}
      <group position={[-0.04, 0.29, -0.06]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.17, 0.44, 16, 28]} />
          <meshStandardMaterial {...mats.tankWhite} />
        </mesh>
        {[-0.16, 0.16].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.176, 0.176, 0.022, 24]} />
            <meshStandardMaterial {...mats.steelBright} />
          </mesh>
        ))}
        {/* Top Multi-Valve Turret */}
        <mesh position={[0, 0.19, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.06, 0.08, 16]} />
          <meshStandardMaterial {...mats.brass} />
        </mesh>
        <PressureGauge position={[0.07, 0.22, 0.04]} />
      </group>

      {/* Gas Leak Detector Sensor Head */}
      <group position={[0.31, 0.46, -0.06]}>
        <mesh castShadow>
          <boxGeometry args={[0.06, 0.08, 0.05]} />
          <meshStandardMaterial {...mats.steelDark} />
        </mesh>
        <mesh position={[0, 0.015, 0.028]}>
          <sphereGeometry args={[0.01, 10, 10]} />
          <meshBasicMaterial color={isActive ? '#fb7185' : '#22c55e'} />
        </mesh>
      </group>

      {/* Yellow High-Pressure LPG Manifold Pipe */}
      <mesh position={[-0.04, 0.51, -0.06]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.52, 12]} />
        <meshStandardMaterial
          {...MAT.gasYellow}
          emissive="#fb7185"
          emissiveIntensity={isActive ? 0.35 : 0.08}
        />
      </mesh>

      {/* Emergency Solenoid Shutoff Valve */}
      <mesh position={[0.18, 0.51, -0.06]}>
        <boxGeometry args={[0.07, 0.08, 0.07]} />
        <meshStandardMaterial {...MAT.fireRed} />
      </mesh>

      {/* Twin Backup 45kg LPG Cylinders (Front Right) */}
      {[0.24, 0.38].map((x) => (
        <group key={x} position={[x, 0.21, 0.14]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.32, 18]} />
            <meshStandardMaterial color="#dc2626" metalness={0.4} roughness={0.35} />
          </mesh>
          {/* Protective Valve Collar */}
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.05, 14]} />
            <meshStandardMaterial {...MAT.brass} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
