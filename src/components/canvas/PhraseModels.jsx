import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Tiny procedural 3D "icons" for the hero's "I build ___" line.
 * One model per domain; when the phrase changes, the current model
 * spins down and the next one spins up in its place.
 * Everything is built from three.js primitives: no files are downloaded.
 */

const BONE = "#EDEAE3";
const SIGNAL = "#FF5B1F";
const STEEL = "#9a968f";

const Metal = (props) => <meshStandardMaterial color={BONE} metalness={0.65} roughness={0.28} {...props} />;
const Glow = (props) => (
  <meshStandardMaterial color={SIGNAL} emissive={SIGNAL} emissiveIntensity={0.9} roughness={0.4} {...props} />
);

/* ---------- Banking: shield with keyhole + orbiting coins ---------- */
const Shield = () => {
  const coins = useRef();
  const geometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1);
    s.quadraticCurveTo(0.45, 0.86, 0.85, 0.86);
    s.lineTo(0.85, 0.1);
    s.quadraticCurveTo(0.8, -0.62, 0, -1.05);
    s.quadraticCurveTo(-0.8, -0.62, -0.85, 0.1);
    s.lineTo(-0.85, 0.86);
    s.quadraticCurveTo(-0.45, 0.86, 0, 1);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSize: 0.06,
      bevelThickness: 0.06,
      bevelSegments: 3,
      curveSegments: 24,
    });
    g.center();
    return g;
  }, []);

  useFrame((_, delta) => {
    coins.current.rotation.y += delta * 1.4;
  });

  return (
    <group scale={0.95}>
      <mesh geometry={geometry}>
        <Metal />
      </mesh>
      {/* keyhole */}
      <mesh position={[0, 0.18, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.06, 32]} />
        <Glow />
      </mesh>
      <mesh position={[0, -0.18, 0.2]}>
        <boxGeometry args={[0.14, 0.5, 0.06]} />
        <Glow />
      </mesh>
      {/* coins */}
      <group ref={coins} rotation={[0.35, 0, 0.2]}>
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35]} rotation={[Math.PI / 2, 0, a]}>
              <cylinderGeometry args={[0.2, 0.2, 0.05, 28]} />
              <meshStandardMaterial color={SIGNAL} metalness={0.8} roughness={0.25} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

/* ---------- Aerospace: jet-engine turbine ---------- */
const Turbine = () => {
  const fan = useRef();
  useFrame((_, delta) => {
    fan.current.rotation.z -= delta * 9;
  });
  const blades = 14;

  return (
    <group rotation={[0.25, -0.65, 0]} scale={0.95}>
      {/* nacelle */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.02, 0.9, 0.9, 48, 1, true]} />
        <Metal side={THREE.DoubleSide} />
      </mesh>
      {/* intake lip */}
      <mesh position={[0, 0, 0.45]}>
        <torusGeometry args={[1.02, 0.07, 12, 48]} />
        <Glow />
      </mesh>
      {/* fan */}
      <group ref={fan} position={[0, 0, 0.2]}>
        {Array.from({ length: blades }).map((_, i) => (
          <group key={i} rotation={[0, 0, (i / blades) * Math.PI * 2]}>
            <mesh position={[0, 0.52, 0]} rotation={[0, 0.55, 0]}>
              <boxGeometry args={[0.16, 0.78, 0.02]} />
              <meshStandardMaterial color={STEEL} metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        ))}
        {/* spinner */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.12]}>
          <coneGeometry args={[0.22, 0.45, 24]} />
          <Metal />
        </mesh>
      </group>
    </group>
  );
};

/* ---------- Healthcare: DNA double helix ---------- */
const Dna = () => {
  const { a, b, rungs } = useMemo(() => {
    const n = 18;
    const pa = [];
    const pb = [];
    const segs = [];
    for (let i = 0; i < n; i += 1) {
      const t = (i / (n - 1)) * Math.PI * 3;
      const y = -1.15 + (2.3 * i) / (n - 1);
      const r = 0.6;
      const p1 = new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r);
      const p2 = new THREE.Vector3(-Math.cos(t) * r, y, -Math.sin(t) * r);
      pa.push(p1);
      pb.push(p2);
      segs.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(segs, 3));
    return { a: pa, b: pb, rungs: g };
  }, []);

  return (
    <group rotation={[0, 0, 0.35]}>
      {a.map((p, i) => (
        <mesh key={`a${i}`} position={p}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <Metal />
        </mesh>
      ))}
      {b.map((p, i) => (
        <mesh key={`b${i}`} position={p}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <Glow />
        </mesh>
      ))}
      <lineSegments geometry={rungs}>
        <lineBasicMaterial color={BONE} transparent opacity={0.45} />
      </lineSegments>
    </group>
  );
};

/* ---------- Multi-tenant: floating stacked layers ---------- */
const Layers = () => {
  const refs = useRef([]);
  const box = useMemo(() => new THREE.BoxGeometry(1.6, 0.12, 1.1), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(box), [box]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (m) m.position.y = (i - 1) * 0.55 + Math.sin(t * 2 + i * 1.2) * 0.08;
    });
  });

  return (
    <group rotation={[0.55, 0.6, 0]}>
      {[0, 1, 2].map((i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)}>
          <mesh geometry={box}>
            {i === 2 ? <Glow transparent opacity={0.9} /> : <Metal transparent opacity={0.85} />}
          </mesh>
          <lineSegments geometry={edges}>
            <lineBasicMaterial color={i === 2 ? BONE : SIGNAL} />
          </lineSegments>
        </group>
      ))}
    </group>
  );
};

/* ---------- Agentic AI: core with orbiting agents ---------- */
const Core = () => {
  const orbits = useRef();
  useFrame((_, delta) => {
    orbits.current.children.forEach((o, i) => {
      o.rotation.z += delta * (1.2 + i * 0.4);
    });
  });
  const tilts = [
    [0.4, 0, 0],
    [-0.6, 0.8, 0],
    [1.2, -0.5, 0],
  ];

  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.75, 1]} />
        <meshBasicMaterial color={BONE} wireframe transparent opacity={0.55} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <Glow flatShading />
      </mesh>
      <group ref={orbits}>
        {tilts.map((r, i) => (
          <group key={i} rotation={r}>
            <mesh>
              <torusGeometry args={[1.2, 0.008, 6, 64]} />
              <meshBasicMaterial color={BONE} transparent opacity={0.3} />
            </mesh>
            <mesh position={[1.2, 0, 0]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <Glow />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

const MODELS = { shield: Shield, turbine: Turbine, dna: Dna, layers: Layers, core: Core };

// Spins the current model out and the next one in whenever `model` changes.
const Morph = ({ model }) => {
  const group = useRef();
  const scale = useRef(0);
  const [shown, setShown] = useState(model);

  useFrame((state, delta) => {
    const leaving = shown !== model;
    scale.current = THREE.MathUtils.damp(scale.current, leaving ? 0 : 1, leaving ? 16 : 7, delta);
    if (leaving && scale.current < 0.04) setShown(model);

    const s = scale.current;
    group.current.scale.setScalar(s);
    // spin faster while swapping, gently otherwise
    group.current.rotation.y += delta * (0.7 + (1 - s) * 10);
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.9) * 0.12;
  });

  const Model = MODELS[shown] || Core;
  return (
    <group ref={group}>
      <Model />
    </group>
  );
};

const PhraseModelCanvas = ({ model, paused = false }) => (
  <Canvas
    dpr={[1, 2]}
    camera={{ position: [0, 0, 3.9], fov: 40 }}
    frameloop={paused ? "never" : "always"}
    gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
  >
    <ambientLight intensity={0.55} />
    <directionalLight position={[3, 4, 5]} intensity={1.6} />
    <pointLight position={[-3, -2, 2]} intensity={2.2} color={SIGNAL} />
    <Morph model={model} />
  </Canvas>
);

export default PhraseModelCanvas;
