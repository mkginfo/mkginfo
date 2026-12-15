import React, { useEffect, useRef } from 'react';

interface NeuronNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
  pulseOffset: number;
}

interface SynapsePacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

const NEURON_COLORS = ['#00F0FF', '#B026FF', '#00FF9D', '#38BDF8'];

export const NeuroGalaxyCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = width < 768 ? 38 : 68;
    const nodes: NeuronNode[] = Array.from({ length: nodeCount }, (_, idx) => ({
      x: (Math.random() - 0.5) * width * 1.15,
      y: (Math.random() - 0.5) * height * 1.15,
      z: Math.random() * 600 + 120,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      vz: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.7 + 1.1,
      color: NEURON_COLORS[idx % NEURON_COLORS.length],
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    const packets: SynapsePacket[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: MouseEvent) => {
      targetX = (e.clientX / Math.max(width, 1) - 0.5) * 44;
      targetY = (e.clientY / Math.max(height, 1) - 0.5) * 32;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('resize', resize);

    let rafId = 0;
    let tickCount = 0;

    const renderFrame = (animate: boolean) => {
      tickCount += 1;
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const focal = 520;
      const maxLinkDist = width < 768 ? 135 : 175;

      const projected = nodes.map((n) => {
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;

          const limitX = width * 0.65;
          const limitY = height * 0.65;
          if (n.x < -limitX) n.x = limitX;
          if (n.x > limitX) n.x = -limitX;
          if (n.y < -limitY) n.y = limitY;
          if (n.y > limitY) n.y = -limitY;
          if (n.z < 110) n.z = 700;
          if (n.z > 720) n.z = 120;
        }

        const scale = focal / (focal + n.z);
        return {
          sx: cx + (n.x - pointerX * (720 / n.z)) * scale,
          sy: cy + (n.y - pointerY * (720 / n.z)) * scale,
          scale,
          node: n,
        };
      });

      // Draw neural synaptic links
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * 0.26;
            const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
            grad.addColorStop(0, `rgba(0, 240, 255, ${alpha})`);
            grad.addColorStop(1, `rgba(176, 38, 255, ${alpha * 0.9})`);

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.85;
            ctx.stroke();

            // Occasionally spawn an electric synaptic packet along active links
            if (animate && packets.length < 18 && Math.random() < 0.0025) {
              packets.push({
                fromIdx: i,
                toIdx: j,
                progress: 0,
                speed: 0.018 + Math.random() * 0.022,
                color: Math.random() > 0.45 ? '#00F0FF' : '#00FF9D',
              });
            }
          }
        }
      }

      // Draw traveling synaptic signal packets
      for (let p = packets.length - 1; p >= 0; p -= 1) {
        const pkt = packets[p];
        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          packets.splice(p, 1);
          continue;
        }
        const a = projected[pkt.fromIdx];
        const b = projected[pkt.toIdx];
        if (!a || !b) {
          packets.splice(p, 1);
          continue;
        }
        const px = a.sx + (b.sx - a.sx) * pkt.progress;
        const py = a.sy + (b.sy - a.sy) * pkt.progress;

        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw glowing neuron nodes
      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        const pulse = 0.72 + 0.28 * Math.sin(tickCount * 0.03 + p.node.pulseOffset);
        const r = Math.max(0.8, p.node.radius * p.scale * 1.45 * pulse);

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = p.node.color;
        ctx.shadowColor = p.node.color;
        ctx.shadowBlur = 10 * p.scale;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      const loop = () => {
        renderFrame(true);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
};
