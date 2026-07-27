"use client";
import { useEffect, useMemo, useRef } from "react";
import { IcosahedronGeometry, type Points } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { createNoise3D } from "simplex-noise";
import styles from "./Sphere.module.css";

function NoisySpherePoints({
  amplitude = 0.15,
  speed = 0.3,
  position = [0, 0, 0]
}: {
  amplitude?: number;
  speed?: number;
  position?: [number, number, number];
}) {
  const pointsRef = useRef<Points>(null);
  const pointerPosRef = useRef({ x: 0, y: 0 });
  const noise3D = useMemo(() => createNoise3D(), []);
  const basePositionsRef = useRef<ArrayLike<number> | null>(null);

  // Geometry is created and attached imperatively (not passed as a JSX prop)
  // since it's mutated every frame in useFrame below.
  useEffect(() => {
    const points = pointsRef.current;

    if (!points) return;

    const geo = new IcosahedronGeometry(1, 48);

    basePositionsRef.current = geo.attributes.position.array.slice(); // clone original coords
    points.geometry = geo;

    return () => geo.dispose();
  }, []);

  useEffect(() => {
    const pointerPos = pointerPosRef.current;
    const handlePointer = (event: PointerEvent) => {
      pointerPos.x = event.clientX;
      pointerPos.y = event.clientY;
    };

    window.addEventListener("pointermove", handlePointer);
    return () => window.removeEventListener("pointermove", handlePointer);
  }, []);

  useFrame(state => {
    const points = pointsRef.current;
    const basePositions = basePositionsRef.current;
    const pointerPosition = pointerPosRef.current;

    if (!points || !basePositions) return;

    points.rotation.y = pointerPosition.x / 800;
    points.rotation.x = pointerPosition.y / 800;

    const t = state.clock.elapsedTime;
    const pos = points.geometry.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      const x0 = basePositions[ix];
      const y0 = basePositions[ix + 1];
      const z0 = basePositions[ix + 2];

      // sample noise in 4D-ish fashion by offsetting with time
      const n = noise3D(x0 * 2 + t * speed, y0 * 2 + t * speed, z0 * 2 + t * speed);
      const scale = 1 + n * amplitude;

      pos.setXYZ(i, x0 * scale, y0 * scale, z0 * scale);
    }

    pos.needsUpdate = true; // tell three.js the buffer changed
  });

  return (
    <points ref={pointsRef} position={position}>
      <pointsMaterial size={0.03} color="#c4f042" />
    </points>
  );
}

export default function Sphere({
  amplitude,
  speed,
  position
}: {
  amplitude?: number;
  speed?: number;
  rotationSpeed?: number;
  position?: [number, number, number];
}) {
  return (
    <div className={styles.wrapper}>
      <Canvas camera={{ position: [0, 0, 9], fov: 15 }}>
        <NoisySpherePoints amplitude={amplitude} speed={speed} position={position} />
      </Canvas>
    </div>
  );
}
