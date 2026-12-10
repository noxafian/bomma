import { useEffect, useRef } from 'react';

const PARTICLE_COLORS = [
  'rgba(251, 240, 211, 0.9)', // Shimmer light gold
  'rgba(230, 198, 124, 0.82)', // Satin gold
  'rgba(201, 157, 68, 0.72)', // Burnished gold
  'rgba(255, 253, 249, 0.85)', // Luminous ivory
];

/**
 * Renders an ambient HiDPI canvas of floating golden bokeh orbs and fine stardust
 * with subtle parallax response to pointer movement.
 */
export default function GoldParticlesCanvas({ pointerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles = [];

    const createParticles = (count) =>
      Array.from({ length: count }, (_, idx) => {
        const isBokeh = idx % 5 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isBokeh ? 3.5 + Math.random() * 5.5 : 1 + Math.random() * 2.1,
          depth: 0.25 + Math.random() * 0.75,
          speedY: -(0.08 + Math.random() * 0.22),
          driftX: (Math.random() - 0.5) * 0.14,
          phase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.008 + Math.random() * 0.015,
          baseAlpha: isBokeh ? 0.18 + Math.random() * 0.22 : 0.35 + Math.random() * 0.45,
          isBokeh,
          color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
        };
      });

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 28 : 46;
      particles = createParticles(targetCount);
    };

    const drawParticle = (p, pointerOffsetX, pointerOffsetY, alpha) => {
      const px = p.x + pointerOffsetX * p.depth;
      const py = p.y + pointerOffsetY * p.depth;

      ctx.save();
      ctx.globalAlpha = alpha;

      if (p.isBokeh) {
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 2.4);
        grad.addColorStop(0, p.color);
        grad.addColorStop(0.55, 'rgba(230, 198, 124, 0.22)');
        grad.addColorStop(1, 'rgba(230, 198, 124, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, p.radius * 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.shadowColor = 'rgba(230, 198, 124, 0.65)';
        ctx.shadowBlur = 8;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const pointer = pointerRef?.current ?? { x: 0.5, y: 0.5 };
      const offsetX = (pointer.x - 0.5) * -28;
      const offsetY = (pointer.y - 0.5) * -20;

      for (const p of particles) {
        if (!reducedMotion) {
          p.y += p.speedY;
          p.x += p.driftX + Math.sin(p.phase) * 0.08;
          p.phase += p.pulseSpeed;

          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }

        const pulse = reducedMotion ? 1 : 0.55 + 0.45 * Math.sin(p.phase);
        drawParticle(p, offsetX, offsetY, p.baseAlpha * pulse);
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    resizeCanvas();
    renderFrame();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [pointerRef]);

  return <canvas ref={canvasRef} className="gold-particles-canvas" />;
}
