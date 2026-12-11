"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  frictionGlow: number;
};

const MAGNETIC_RADIUS = 280;
const VORTEX_STRENGTH = 0.07;
const PULL_STRENGTH = 0.12;

export function ASMRStaticBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      console.warn("Canvas 2D is unavailable; the ASMR background cannot render.");
      return;
    }

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let animationFrameId = 0;
    let particles: Particle[] = [];
    let isVisible = !document.hidden;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionPreference.matches;
    const mouse = { x: -1000, y: -1000 };

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.7 ? "240, 245, 255" : "80, 80, 85",
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05,
      frictionGlow: 0,
    });

    const updateParticle = (particle: Particle) => {
      const dx = mouse.x - particle.x;
      const dy = mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 0 && distance < MAGNETIC_RADIUS) {
        const force = (MAGNETIC_RADIUS - distance) / MAGNETIC_RADIUS;
        particle.vx += (dx / distance) * force * PULL_STRENGTH;
        particle.vy += (dy / distance) * force * PULL_STRENGTH;
        particle.vx += (dy / distance) * force * VORTEX_STRENGTH * 10;
        particle.vy -= (dx / distance) * force * VORTEX_STRENGTH * 10;
        particle.frictionGlow = force * 0.7;
      } else {
        particle.frictionGlow *= 0.92;
      }

      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.95;
      particle.vy *= 0.95;
      particle.vx += (Math.random() - 0.5) * 0.04;
      particle.vy += (Math.random() - 0.5) * 0.04;
      particle.rotation +=
        particle.rotationSpeed + (Math.abs(particle.vx) + Math.abs(particle.vy)) * 0.05;

      if (particle.x < -20) particle.x = width + 20;
      if (particle.x > width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = height + 20;
      if (particle.y > height + 20) particle.y = -20;
    };

    const drawParticle = (particle: Particle) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.fillStyle = `rgba(${particle.color}, ${Math.min(
        particle.alpha + particle.frictionGlow,
        0.9,
      )})`;

      if (particle.frictionGlow > 0.3) {
        ctx.shadowBlur = 8 * particle.frictionGlow;
        ctx.shadowColor = `rgba(180, 220, 255, ${particle.frictionGlow})`;
      }

      ctx.beginPath();
      ctx.moveTo(0, -particle.size * 2.5);
      ctx.lineTo(particle.size, 0);
      ctx.lineTo(0, particle.size * 2.5);
      ctx.lineTo(-particle.size, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = (update = false) => {
      ctx.clearRect(0, 0, width, height);
      for (const particle of particles) {
        if (update) updateParticle(particle);
        drawParticle(particle);
      }
    };

    const render = () => {
      animationFrameId = 0;
      drawFrame(true);
      if (!reducedMotion && isVisible) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    const stopAnimation = () => {
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const startAnimation = () => {
      if (!reducedMotion && isVisible && animationFrameId === 0) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    const initialize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const particleCount = Math.min(1000, Math.max(300, Math.round((width * height) / 2400)));
      particles = Array.from({ length: particleCount }, createParticle);
      drawFrame();
    };

    const handleResize = () => {
      stopAnimation();
      initialize();
      startAnimation();
    };

    const handlePointerMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) startAnimation();
      else stopAnimation();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      stopAnimation();
      drawFrame();
      startAnimation();
    };

    initialize();
    startAnimation();
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionPreference.addEventListener("change", handleMotionChange);

    return () => {
      stopAnimation();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      className="asmr-background"
      aria-hidden="true"
      style={{
        position: "fixed",
        zIndex: -1,
        inset: 0,
        overflow: "hidden",
        opacity: 0.5,
        pointerEvents: "none",
      }}
    >
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
