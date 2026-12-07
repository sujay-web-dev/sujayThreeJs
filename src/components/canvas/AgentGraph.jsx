import React, { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

/*
 * "Agent graph": a glowing AI core linked to the tech stack orbiting it.
 * Signal pulses travel from the core to each node, like an agent dispatching
 * work across the stack. Used as the opening shot of the World scene.
 */

const BONE = "#EDEAE3";
const SIGNAL = "#FF5B1F";

const STACK = [
  "React",
  "TypeScript",
  "Node.js",
  "Remix.js",
  "Devin · AI",
  "Azure",
  "Redis",
  "Playwright",
  "MongoDB",
  "Auth · MFA",
];

let glowTexture;
const getGlowTexture = () => {
  if (glowTexture) return glowTexture;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.5)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  glowTexture = new THREE.CanvasTexture(canvas);
  return glowTexture;
};

const fibonacciSphere = (count, radius) => {
  const points = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius * 0.72, Math.sin(theta) * r * radius));
  }
  return points;
};

const Core = ({ glow }) => {
  const shell = useRef();
  const inner = useRef();
  useFrame((state, delta) => {
    shell.current.rotation.y += delta * 0.25;
    shell.current.rotation.x += delta * 0.08;
    inner.current.rotation.y -= delta * 0.4;
    inner.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.05);
  });

  return (
    <group>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color={BONE} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#3a1405" emissive={SIGNAL} emissiveIntensity={1.1} flatShading metalness={0.3} roughness={0.4} />
      </mesh>
      <sprite scale={[3.4, 3.4, 1]}>
        <spriteMaterial map={glow} color={SIGNAL} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
      </sprite>
    </group>
  );
};

const StackNode = ({ position, label, glow, showLabel }) => {
  const [hovered, setHovered] = useState(false);
  const group = useRef();
  const labelRef = useRef();
  const world = useMemo(() => new THREE.Vector3(), []);
  const center = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const s = hovered ? 1.8 : 1;
    group.current.scale.lerp(target.set(s, s, s), 0.15);
    if (labelRef.current) {
      // fade labels on the far side of the graph for depth
      group.current.getWorldPosition(world);
      group.current.parent.parent.getWorldPosition(center);
      const depth = THREE.MathUtils.clamp((world.z - center.z + 2.6) / 5.2, 0, 1);
      labelRef.current.style.opacity = String(hovered ? 1 : 0.2 + depth * 0.8);
    }
  });

  return (
    <group position={position}>
      <group
        ref={group}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <mesh>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color={hovered ? SIGNAL : BONE} />
        </mesh>
        <sprite scale={[0.6, 0.6, 1]}>
          <spriteMaterial map={glow} color={hovered ? SIGNAL : BONE} transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
        </sprite>
      </group>
      {showLabel && (
        <Html center position={[0, 0.3, 0]} style={{ pointerEvents: "none" }} zIndexRange={[2, 0]}>
          <span ref={labelRef} className={`scene-label${hovered ? " scene-label--active" : ""}`}>
            {label}
          </span>
        </Html>
      )}
    </group>
  );
};

const Links = ({ points }) => {
  const geometry = useMemo(() => {
    const segments = [];
    points.forEach((p, i) => {
      segments.push(0, 0, 0, p.x, p.y, p.z);
      let nearest = null;
      let best = Infinity;
      points.forEach((q, j) => {
        if (i === j) return;
        const d = p.distanceToSquared(q);
        if (d < best) {
          best = d;
          nearest = q;
        }
      });
      if (nearest) segments.push(p.x, p.y, p.z, nearest.x, nearest.y, nearest.z);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
    return g;
  }, [points]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={BONE} transparent opacity={0.16} />
    </lineSegments>
  );
};

const Pulses = ({ points, glow }) => {
  const refs = useRef([]);
  const offsets = useMemo(() => points.map(() => Math.random()), [points]);
  const speeds = useMemo(() => points.map(() => 0.25 + Math.random() * 0.2), [points]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    points.forEach((p, i) => {
      const sprite = refs.current[i];
      if (!sprite) return;
      const k = (t * speeds[i] + offsets[i]) % 1;
      sprite.position.set(p.x * k, p.y * k, p.z * k);
      const s = 0.08 + Math.sin(k * Math.PI) * 0.3;
      sprite.scale.set(s, s, 1);
    });
  });

  return points.map((p, i) => (
    <sprite key={i} ref={(el) => (refs.current[i] = el)}>
      <spriteMaterial map={glow} color={SIGNAL} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
    </sprite>
  ));
};

export const AgentGraph = ({ position = [0, 0, 0], compact = false, showLabels = true }) => {
  const glow = useMemo(getGlowTexture, []);
  const stack = compact ? STACK.slice(0, 8) : STACK;
  const points = useMemo(() => fibonacciSphere(stack.length, compact ? 2.1 : 2.6), [stack.length, compact]);
  const spin = useRef();

  useFrame((_, delta) => {
    spin.current.rotation.y += delta * 0.12;
  });

  return (
    <group position={position} rotation={[0.25, 0, 0]}>
      <group ref={spin}>
        <Core glow={glow} />
        <Links points={points} />
        <Pulses points={points} glow={glow} />
        {stack.map((label, i) => (
          <StackNode key={label} position={points[i]} label={label} glow={glow} showLabel={showLabels} />
        ))}
      </group>
    </group>
  );
};

export default AgentGraph;
