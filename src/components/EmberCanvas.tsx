import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  decay: number;
  color: string;
}

export const EmberCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = [
      'rgba(245, 158, 11, ', // Amber
      'rgba(217, 119, 54, ',  // Copper
      'rgba(239, 68, 68, ',   // Flame Red
      'rgba(251, 191, 36, ',  // Gold
    ];

    const particles: Particle[] = [];
    const maxParticles = Math.min(width > 768 ? 55 : 28, 60);

    const createParticle = (): Particle => {
      const colorBase = colors[Math.floor(Math.random() * colors.length)];
      return {
        x: Math.random() * width,
        y: height + Math.random() * 20,
        size: Math.random() * 2.2 + 0.8,
        speedY: Math.random() * 1.4 + 0.6,
        speedX: (Math.random() - 0.48) * 0.8,
        opacity: Math.random() * 0.7 + 0.3,
        decay: Math.random() * 0.003 + 0.002,
        color: colorBase,
      };
    };

    for (let i = 0; i < maxParticles; i++) {
      const p = createParticle();
      p.y = Math.random() * height; // Distribute initially
      particles.push(p);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.015) * 0.3;
        p.opacity -= p.decay;

        if (p.opacity <= 0 || p.y < -10) {
          particles[i] = createParticle();
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity.toFixed(2)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(217, 119, 54, 0.6)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 w-full h-full"
    />
  );
};
