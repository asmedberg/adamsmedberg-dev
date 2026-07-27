"use client";
import { useEffect, useRef } from "react";
import styles from "./PointCloud.module.css";

type Point = {
  x: number;
  y: number;
  z: number;
  speed: number;
  accent: boolean;
};

const POINT_COUNT = 500;
const ACCENT_RATIO = 0.07;

function hexToRgb(hex: string): string {
  const normalized = hex.trim().replace("#", "");
  const r = parseInt(normalized.substring(0, 2), 16);
  const g = parseInt(normalized.substring(2, 4), 16);
  const b = parseInt(normalized.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

export default function PointCloud() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const rootStyles = getComputedStyle(document.documentElement);
    const fg = hexToRgb(rootStyles.getPropertyValue("--foreground"));
    const accent = hexToRgb(rootStyles.getPropertyValue("--accent"));

    let width = 0;
    let height = 0;
    let points: Point[] = [];
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      points = Array.from({ length: POINT_COUNT }, () => ({
        x: Math.random(),
        y: Math.random(),
        z: Math.random(),
        speed: 0.02 + Math.random() * 0.05,
        accent: Math.random() < ACCENT_RATIO
      }));
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const parallaxX = (targetX - cx) * 0.04;
      const parallaxY = (targetY - cy) * 0.04;

      for (const p of points) {
        const scale = 0.3 + p.z * 1.3;
        const px = p.x * width + parallaxX * p.z;
        const py = p.y * height + parallaxY * p.z;
        const radius = 0.6 * scale;
        const alpha = 0.12 + p.z * 0.55;
        ctx!.beginPath();
        ctx!.arc(px, py, radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.accent ? accent : fg}, ${alpha.toFixed(2)})`;
        ctx!.fill();
      }
    }

    function tick() {
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      for (const p of points) {
        p.z += p.speed * 0.01;
        if (p.z > 1) {
          p.z = 0;
          p.x = Math.random();
          p.y = Math.random();
        }
      }

      draw();
      frame = requestAnimationFrame(tick);
    }

    function handlePointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouseX = event.clientX - rect.left;
      mouseY = event.clientY - rect.top;
    }

    resize();
    seed();
    mouseX = width / 2;
    mouseY = height / 2;
    targetX = mouseX;
    targetY = mouseY;

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("resize", resize);

    if (reducedMotion) {
      draw();
    } else {
      frame = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
