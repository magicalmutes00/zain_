import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  Billboard,
  Text,
  Sparkles,
  Stars,
  Line,
  Environment,
  Lightformer,
} from '@react-three/drei';
import * as THREE from 'three';
import { fbm1D, getBuildingFacadeTextures } from '../utils/proceduralNoise';
import { SYSTEMS } from '../data/zainData';
import {
  EquipmentPad,
  FireAssembly,
  CCTVAssembly,
  ElectricalAssembly,
  PlumbingAssembly,
  LPGAssembly,
} from './SystemModels';

const OVERVIEW_CAMERA = new THREE.Vector3(7.6, 5.1, 8.8);
const OVERVIEW_TARGET = new THREE.Vector3(0, 1.35, 0);

const ASSEMBLY_MAP = {
  fire: FireAssembly,
  cctv: CCTVAssembly,
  electrical: ElectricalAssembly,
  plumbing: PlumbingAssembly,
  lpg: LPGAssembly,
};

function CameraRig({ activeSystem, controlsRef }) {
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const desiredPos = useRef(OVERVIEW_CAMERA.clone());
  const desiredTarget = useRef(OVERVIEW_TARGET.clone());

  useEffect(() => {
    if (activeSystem) {
      // Front-right 3/4 inspection angle so gauges, busbars, and valves face the camera
      const [sx, sy, sz] = activeSystem.position;
      desiredPos.current.set(sx + 1.65, sy + 1.25, sz + 2.45);
      desiredTarget.current.set(sx, sy + 0.25, sz);
    } else {
      desiredPos.current.copy(OVERVIEW_CAMERA);
      desiredTarget.current.copy(OVERVIEW_TARGET);
    }
    isTransitioning.current = true;
  }, [activeSystem]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-3.6 * delta);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.03 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
    ) {
      isTransitioning.current = false;
    }
  });

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const stopTransition = () => {
      isTransitioning.current = false;
    };
    controls.addEventListener('start', stopTransition);
    return () => controls.removeEventListener('start', stopTransition);
  }, [controlsRef]);

  return null;
}

function CentralFacility({ activeSystem }) {
  const ringRef = useRef();
  const coreRef = useRef();
  const accentColor = activeSystem ? activeSystem.color : '#F88A32';
  const facadeTex = useMemo(() => getBuildingFacadeTextures(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (0.25 + fbm1D(t * 0.6) * 0.08);
    }
    if (coreRef.current) {
      coreRef.current.position.y =
        2.0 + Math.sin(t * 1.4) * 0.08 + fbm1D(t * 1.9) * 0.045;
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x = fbm1D(t * 0.8) * 0.14;
    }
  });

  const floors = [0.45, 1.15, 1.85, 2.55, 3.25];

  return (
    <group position={[0, 0, 0]}>
      {/* Base Foundation Platform */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <cylinderGeometry args={[4.6, 4.9, 0.2, 48]} />
        <meshStandardMaterial color="#0a1020" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.45, 4.55, 64]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.45} />
      </mesh>

      {/* Main Glass Tower with Architectural Curtain-Wall Texture + Emissive Window Lights */}
      <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 3.6, 2.3]} />
        <meshPhysicalMaterial
          color="#1e293b"
          map={facadeTex.map}
          emissive="#ffffff"
          emissiveMap={facadeTex.emissiveMap}
          emissiveIntensity={0.85}
          metalness={0.35}
          roughness={0.16}
          transmission={0.22}
          transparent
          opacity={0.86}
          ior={1.45}
        />
      </mesh>

      {/* Architectural Wireframe Cage */}
      <mesh position={[0, 1.85, 0]}>
        <boxGeometry args={[2.34, 3.64, 2.34]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Floor Plates */}
      {floors.map((y, idx) => (
        <group key={y} position={[0, y, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.46, 0.06, 2.46]} />
            <meshStandardMaterial
              color="#16223b"
              metalness={0.75}
              roughness={0.28}
              emissive={idx === 2 ? accentColor : '#0f172a'}
              emissiveIntensity={idx === 2 ? 0.35 : 0.1}
            />
          </mesh>
        </group>
      ))}

      {/* Upper Penthouse / Mechanical Tier + Rooftop HVAC Chillers */}
      <mesh position={[0, 3.88, 0]} castShadow>
        <boxGeometry args={[1.55, 0.45, 1.55]} />
        <meshStandardMaterial color="#111b33" metalness={0.85} roughness={0.22} />
      </mesh>
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 4.18, -0.35]} castShadow>
          <boxGeometry args={[0.42, 0.16, 0.52]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Exterior Structural Corner Columns */}
      {[
        [-1.16, -1.16],
        [1.16, -1.16],
        [-1.16, 1.16],
        [1.16, 1.16],
      ].map(([cx, cz], idx) => (
        <mesh key={idx} position={[cx, 1.85, cz]} castShadow>
          <boxGeometry args={[0.1, 3.66, 0.1]} />
          <meshStandardMaterial color="#1e293b" metalness={0.88} roughness={0.24} />
        </mesh>
      ))}

      {/* Central Life-Safety Energy Core */}
      <mesh ref={coreRef} position={[0, 2.0, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.6}
          metalness={0.4}
          roughness={0.15}
        />
      </mesh>

      {/* Orbital Telemetry Ring */}
      <mesh
        ref={ringRef}
        position={[0, 0.04, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[2.8, 2.86, 64]} />
        <meshBasicMaterial color="#F88A32" transparent opacity={0.35} />
      </mesh>

      {/* Rooftop Beacon */}
      <mesh position={[0, 4.28, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.45, 12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 4.54, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={accentColor} />
      </mesh>
    </group>
  );
}

function SystemNode({ system, isActive, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const pulseRef = useRef();
  const AssemblyComponent = ASSEMBLY_MAP[system.id];

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state) => {
    if (pulseRef.current) {
      const s =
        1 + Math.sin(state.clock.elapsedTime * 2.8) * (isActive ? 0.1 : 0.04);
      pulseRef.current.scale.set(s, s, 1);
    }
  });

  const conduitPoints = useMemo(() => {
    const start = new THREE.Vector3(0, -0.05, 0);
    const mid = new THREE.Vector3(
      -system.position[0] * 0.45,
      -system.position[1] * 0.35,
      -system.position[2] * 0.45
    );
    const end = new THREE.Vector3(
      -system.position[0] * 0.72,
      -system.position[1] + 0.55,
      -system.position[2] * 0.72
    );
    return [start, mid, end];
  }, [system.position]);

  return (
    <group position={system.position}>
      {/* Conduit Line to Central Building */}
      <Line
        points={conduitPoints}
        color={system.color}
        lineWidth={isActive ? 2.6 : 1.25}
        transparent
        opacity={isActive ? 0.92 : 0.36}
      />

      {/* Outer Telemetry Pulse Ring */}
      <mesh
        ref={pulseRef}
        position={[0, -0.17, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.78, 0.84, 36]} />
        <meshBasicMaterial
          color={system.color}
          transparent
          opacity={isActive || hovered ? 0.88 : 0.32}
        />
      </mesh>

      {/* Machined Octagonal Industrial Pad */}
      <EquipmentPad accentColor={system.color} isActive={isActive || hovered} />

      {/* Realistic Multi-Part 3D Equipment Assembly */}
      <group
        scale={isActive ? 1.14 : hovered ? 1.07 : 1}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(system.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {/* Invisible hit volume for smooth pointer interaction */}
        <mesh position={[0, 0.25, 0]} visible={false}>
          <sphereGeometry args={[0.85, 12, 12]} />
          <meshBasicMaterial />
        </mesh>

        {AssemblyComponent && <AssemblyComponent isActive={isActive} />}
      </group>

      {/* Crisp 3D WebGL Label (no DOM portal, zero unmount race) */}
      {!isActive && (
        <Billboard position={[0, 1.05, 0]} follow>
          <Text
            fontSize={0.18}
            color="#f8fafc"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.025}
            outlineColor="#05070d"
          >
            {system.shortName.toUpperCase()}
          </Text>
        </Billboard>
      )}
    </group>
  );
}

export default function ZainScene({ activeSystemId, onSelectSystem }) {
  const controlsRef = useRef();
  const activeSystem = useMemo(
    () => SYSTEMS.find((s) => s.id === activeSystemId) || null,
    [activeSystemId]
  );

  return (
    <div
      className="scene-wrapper"
      aria-label="Interactive 3D Building Systems Scene"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [7.6, 5.1, 8.8], fov: 44, near: 0.1, far: 120 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        onPointerMissed={() => onSelectSystem(null)}
      >
        <color attach="background" args={['#05070d']} />
        <fog attach="fog" args={['#05070d', 15, 36]} />

        {/* Studio PBR Environment Reflections (procedural, zero external fetch) */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              position={[0, 5, -9]}
              scale={[12, 6, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[-6, 3, 4]}
              scale={[8, 4, 1]}
              color="#38bdf8"
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              position={[6, 2, 4]}
              scale={[8, 4, 1]}
              color="#f88a32"
            />
            <Lightformer
              form="ring"
              intensity={1.2}
              position={[0, 8, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 10, 1]}
              color="#e2e8f0"
            />
          </group>
        </Environment>

        {/* Key, Rim & Local Accent Lighting */}
        <ambientLight intensity={0.35} />
        <directionalLight
          castShadow
          position={[8, 12, 7]}
          intensity={1.6}
          color="#fff7ed"
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
        />
        <directionalLight
          position={[-8, 6, -6]}
          intensity={0.75}
          color="#38bdf8"
        />
        <pointLight
          position={[0, 3.2, 0]}
          intensity={2.0}
          distance={13}
          color={activeSystem ? activeSystem.color : '#F88A32'}
        />

        {/* Space Atmosphere */}
        <Stars
          radius={45}
          depth={35}
          count={1600}
          factor={3}
          saturation={0.2}
          fade
          speed={0.6}
        />
        <Sparkles
          count={75}
          scale={[14, 7, 14]}
          size={1.6}
          speed={0.35}
          opacity={0.45}
          color={activeSystem ? activeSystem.color : '#F88A32'}
        />

        {/* Perspective Engineering Grid */}
        <gridHelper
          args={[36, 36, '#1e293b', '#0d1526']}
          position={[0, -0.21, 0]}
        />

        {/* Central Facility + 5 Realistic System Assemblies */}
        <CentralFacility activeSystem={activeSystem} />
        {SYSTEMS.map((system) => (
          <SystemNode
            key={system.id}
            system={system}
            isActive={system.id === activeSystemId}
            onSelect={(id) => onSelectSystem(id === activeSystemId ? null : id)}
          />
        ))}

        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minDistance={2.8}
          maxDistance={15.5}
          maxPolarAngle={Math.PI / 2 - 0.08}
          minPolarAngle={0.25}
          autoRotate={!activeSystem}
          autoRotateSpeed={0.45}
        />
        <CameraRig activeSystem={activeSystem} controlsRef={controlsRef} />
      </Canvas>
    </div>
  );
}
