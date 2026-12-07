import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import * as random from "maath/random/dist/maath-random.esm";

import { AgentGraph } from "./AgentGraph";
import { experiences } from "../../constants";

/*
 * "The release pipeline": one fixed WebGL scene behind the whole page.
 * Scrolling drives the camera along a data track. It starts at the agent
 * graph (the hero), passes through one release gate per job (v1.0 → v4.0),
 * and arrives at a "deploy" portal next to the contact section.
 * Everything is procedural, so there are no model or texture downloads.
 */

const BONE = "#EDEAE3";
const SIGNAL = "#FF5B1F";
const INK = "#0B0B0D";

const PATH = [
  [0, 0, 12],
  [0, 0.1, 3],
  [-1.6, 0.5, -14],
  [1.8, -0.5, -30],
  [-2.2, 0.6, -46],
  [1.6, -0.3, -62],
  [-1.2, 0.3, -78],
  [0, 0, -92],
  [0, 0, -100],
];
const curve = new THREE.CatmullRomCurve3(
  PATH.map((p) => new THREE.Vector3(...p)),
  false,
  "catmullrom",
  0.5
);

// Shared input state, written by DOM listeners and read inside the render loop.
const input = { progress: 0, pointerX: 0, pointerY: 0 };

const useScrollInput = () => {
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      input.progress = max > 0 ? THREE.MathUtils.clamp(window.scrollY / max, 0, 1) : 0;
    };
    const onPointer = (e) => {
      input.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      input.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);
};

// Where on the track each release gate sits: aligned with the scroll position
// at which its experience entry ([data-stage]) reaches the upper part of the screen.
const useStageStops = () => {
  const [stops, setStops] = useState([]);

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const els = [...document.querySelectorAll("[data-stage]")];
      const next = els.map((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const t = THREE.MathUtils.clamp((top - window.innerHeight * 0.35) / max, 0.05, 0.95);
        return { id: el.dataset.stage, t };
      });
      setStops((prev) =>
        prev.length === next.length && prev.every((p, i) => Math.abs(p.t - next[i].t) < 0.002) ? prev : next
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("load", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", measure);
    };
  }, []);

  return stops;
};

const CameraRig = ({ compact }) => {
  const smooth = useRef(0);
  const look = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const { camera, size } = useThree();

  // On desktop, shift the projection so the track runs down the right half
  // of the screen, beside the content column instead of behind it.
  useEffect(() => {
    if (compact) camera.clearViewOffset();
    else camera.setViewOffset(size.width, size.height, -size.width * 0.2, 0, size.width, size.height);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height, compact]);

  useFrame((state, delta) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, input.progress, 3.5, delta);
    const t = smooth.current * 0.93;
    curve.getPointAt(t, pos);
    curve.getPointAt(Math.min(t + 0.03, 1), look);
    pos.x += input.pointerX * 0.35;
    pos.y += -input.pointerY * 0.2;
    state.camera.position.lerp(pos, 0.5);
    state.camera.lookAt(look);
  });

  return null;
};

// Dashed rail under the camera path; the dashes flow forward like data.
const Rail = () => {
  const points = useMemo(
    () => curve.getSpacedPoints(400).map((p) => new THREE.Vector3(p.x, p.y - 1.5, p.z)),
    []
  );
  const dashed = useRef();
  useFrame((_, delta) => {
    if (dashed.current?.material) dashed.current.material.dashOffset -= delta * 1.2;
  });

  return (
    <group>
      <Line points={points} color={BONE} lineWidth={1} transparent opacity={0.12} />
      <Line
        ref={dashed}
        points={points}
        color={SIGNAL}
        lineWidth={2}
        dashed
        dashSize={0.6}
        gapSize={1.4}
        transparent
        opacity={0.9}
      />
    </group>
  );
};

// Thin cross ties along the track give a sense of speed.
const Ties = ({ count = 140 }) => {
  const ref = useRef();
  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const tangent = new THREE.Vector3();
    for (let i = 0; i < count; i += 1) {
      const t = i / count;
      const p = curve.getPointAt(t);
      curve.getTangentAt(t, tangent);
      q.setFromUnitVectors(new THREE.Vector3(0, 0, -1), tangent.normalize());
      m.compose(new THREE.Vector3(p.x, p.y - 1.5, p.z), q, new THREE.Vector3(1, 1, 1));
      ref.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [count]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[2.2, 0.015, 0.04]} />
      <meshBasicMaterial color={BONE} transparent opacity={0.18} />
    </instancedMesh>
  );
};

const Dust = ({ count }) => {
  const ref = useRef();
  const positions = useMemo(() => {
    const box = random.inBox(new Float32Array(count * 3), { sides: [40, 18, 130] });
    for (let i = 2; i < box.length; i += 3) box[i] -= 45; // spread along the track
    return box;
  }, [count]);
  useFrame((_, delta) => {
    ref.current.rotation.z += delta * 0.004;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color={BONE} transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
};

// A square gate the camera flies through, labelled like a release tag.
const Gate = ({ t, release, compact }) => {
  const group = useRef();
  const frame = useRef();
  const { position, quaternion } = useMemo(() => {
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, -1), tangent);
    return { position: p, quaternion: q };
  }, [t]);

  const w = compact ? 4.2 : 6.2;
  const h = compact ? 6.2 : 4.4;
  const bar = 0.035;

  const label = useRef();

  useFrame((state) => {
    const pulse = 0.5 + Math.sin(state.clock.elapsedTime * 2 + t * 10) * 0.5;
    frame.current.children.forEach((c, i) => {
      if (i >= 4) c.material.opacity = 0.55 + pulse * 0.45;
    });
    // Only the release you are approaching is readable; distant ones stay hidden.
    if (label.current) {
      const d = state.camera.position.distanceTo(position);
      const o = THREE.MathUtils.clamp(1 - (d - 7) / 14, 0, 1);
      label.current.style.opacity = String(o);
      label.current.style.visibility = o < 0.02 ? "hidden" : "visible";
    }
  });

  const corner = (x, y) => (
    <mesh position={[x, y, 0]}>
      <boxGeometry args={[0.28, 0.28, 0.02]} />
      <meshBasicMaterial color={SIGNAL} transparent />
    </mesh>
  );

  return (
    <group ref={group} position={position} quaternion={quaternion}>
      <group ref={frame}>
        <mesh position={[0, h / 2, 0]}>
          <boxGeometry args={[w, bar, bar]} />
          <meshBasicMaterial color={BONE} transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, -h / 2, 0]}>
          <boxGeometry args={[w, bar, bar]} />
          <meshBasicMaterial color={BONE} transparent opacity={0.55} />
        </mesh>
        <mesh position={[-w / 2, 0, 0]}>
          <boxGeometry args={[bar, h, bar]} />
          <meshBasicMaterial color={BONE} transparent opacity={0.55} />
        </mesh>
        <mesh position={[w / 2, 0, 0]}>
          <boxGeometry args={[bar, h, bar]} />
          <meshBasicMaterial color={BONE} transparent opacity={0.55} />
        </mesh>
        {corner(-w / 2, h / 2)}
        {corner(w / 2, h / 2)}
        {corner(-w / 2, -h / 2)}
        {corner(w / 2, -h / 2)}
      </group>
      <Html
        transform
        position={[0, h / 2 + 0.55, 0]}
        distanceFactor={compact ? 5 : 6}
        zIndexRange={[1, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div ref={label} className="gate-label" style={{ opacity: 0 }}>
          <span className="gate-label__version">{release.version}</span>
          <span className="gate-label__year">{release.year}</span>
          <span className="gate-label__company">{release.client || release.company}</span>
        </div>
      </Html>
    </group>
  );
};

// Final "deploy" portal at the end of the track.
const Portal = () => {
  const ring = useRef();
  const p = useMemo(() => curve.getPointAt(0.985), []);
  useFrame((_, delta) => {
    ring.current.rotation.z += delta * 0.2;
  });
  return (
    <group position={[p.x, p.y, p.z - 4]}>
      <mesh ref={ring}>
        <torusGeometry args={[4.2, 0.03, 8, 6]} />
        <meshBasicMaterial color={SIGNAL} />
      </mesh>
      <mesh>
        <torusGeometry args={[3.4, 0.012, 8, 64]} />
        <meshBasicMaterial color={BONE} transparent opacity={0.4} />
      </mesh>
      <Html transform position={[0, 5.2, 0]} distanceFactor={7} zIndexRange={[1, 0]} style={{ pointerEvents: "none" }}>
        <div className="gate-label gate-label--deploy">● deploy → production</div>
      </Html>
    </group>
  );
};

const Floor = () => (
  <gridHelper args={[260, 130, "#2a2a30", "#18181c"]} position={[0, -3.2, -45]} />
);

const Scene = () => {
  const { size } = useThree();
  const compact = size.width < 768;
  const stops = useStageStops();
  useScrollInput();

  // Experiences are listed newest first; the gates are ordered by scroll position.
  const releases = useMemo(() => Object.fromEntries(experiences.map((e) => [e.version, e])), []);

  return (
    <>
      <color attach="background" args={[INK]} />
      <fog attach="fog" args={[INK, 8, compact ? 34 : 42]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 6]} intensity={1.4} color="#ffd9c7" />

      <CameraRig compact={compact} />
      <AgentGraph
        position={compact ? [0, 1.6, -2] : [1.2, 0.2, 0]}
        compact={compact}
        showLabels={!compact}
      />
      <Rail />
      <Ties count={compact ? 90 : 160} />
      <Floor />
      <Dust count={compact ? 700 : 1600} />
      {stops.map((s) =>
        releases[s.id] ? <Gate key={s.id} t={s.t} release={releases[s.id]} compact={compact} /> : null
      )}
      <Portal />
    </>
  );
};

const WorldCanvas = () => (
  <Canvas
    dpr={[1, 1.5]}
    camera={{ position: [0, 0, 12], fov: 50, near: 0.1, far: 120 }}
    gl={{ antialias: true, powerPreference: "high-performance" }}
  >
    <Scene />
  </Canvas>
);

export default WorldCanvas;
