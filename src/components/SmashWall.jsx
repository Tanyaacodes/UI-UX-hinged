import React, { useState, useEffect, useRef } from 'react';

const SmashWall = ({ onClose, playBassDrop, playGlassShatter, playGlitch }) => {
  const [redWallShatteringActive, setRedWallShatteringActive] = useState(false);
  const [canShatter, setCanShatter] = useState(false);
  
  const redWallShardsRef = useRef([]);
  const redWallCanvasRef = useRef(null);
  const redWallAnimFrameRef = useRef(null);

  // Grace period: Wait 1.5 seconds before the user's hover can shatter the wall!
  // This ensures they actually have time to read the "HAHAHA fooled u" text.
  useEffect(() => {
    const timer = setTimeout(() => {
      setCanShatter(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const drawRedWallToCanvas = (ctx, w, h) => {
    ctx.fillStyle = '#ff003c';
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 36px monospace';
    if (w > 768) {
      ctx.font = '900 52px monospace';
      ctx.fillText("HAHAHA fooled u", w / 2, h / 2 - 40);
      ctx.fillText("like ur ex did.", w / 2, h / 2 + 40);
    } else {
      ctx.font = '900 28px monospace';
      ctx.fillText("HAHAHA fooled u", w / 2, h / 2 - 30);
      ctx.fillText("like ur ex did.", w / 2, h / 2 + 30);
    }
    ctx.restore();
  };

  const triggerRedWallShatter = (e) => {
    if (redWallShatteringActive || !canShatter) return;

    if (playBassDrop) playBassDrop();
    if (playGlassShatter) playGlassShatter();
    if (playGlitch) playGlitch();

    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || window.innerWidth / 2;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || window.innerHeight / 2;

    const w = window.innerWidth;
    const h = window.innerHeight;

    const canvas = redWallCanvasRef.current;
    if (!canvas) return;

    setRedWallShatteringActive(true);

    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    drawRedWallToCanvas(ctx, w, h);

    const offscreenCanvas = document.createElement('canvas');
    offscreenCanvas.width = w * dpr;
    offscreenCanvas.height = h * dpr;
    const offscreenCtx = offscreenCanvas.getContext('2d');
    offscreenCtx.drawImage(canvas, 0, 0);

    const impactX = clientX;
    const impactY = clientY;

    // Radially slice solid color red grid coordinates (mesh vertices)
    const rings = [0, 80, 220, 440, 850, 1500];
    const ringSegments = [1, 8, 12, 16, 16, 10];

    const vertices = [];
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i];
      const segments = ringSegments[i];
      const ringVerts = [];

      for (let j = 0; j < segments; j++) {
        if (i === 0) {
          ringVerts.push({ x: impactX, y: impactY });
        } else {
          const angleNoise = (Math.random() * 0.16 - 0.08);
          const theta = (j / segments) * Math.PI * 2 + angleNoise;
          const px = impactX + Math.cos(theta) * r;
          const py = impactY + Math.sin(theta) * r;
          ringVerts.push({ x: px, y: py });
        }
      }
      vertices.push(ringVerts);
    }

    const shards = [];
    for (let i = 0; i < vertices.length - 1; i++) {
      const currentRing = vertices[i];
      const nextRing = vertices[i + 1];

      for (let j = 0; j < currentRing.length; j++) {
        const p1 = currentRing[j];
        const p2 = currentRing[(j + 1) % currentRing.length];

        const n1Idx = Math.floor((j / currentRing.length) * nextRing.length);
        const n2Idx = Math.floor(((j + 1) / currentRing.length) * nextRing.length) % nextRing.length;

        const p3 = nextRing[n2Idx];
        const p4 = nextRing[n1Idx];

        const points = [p1, p2, p3, p4];

        let minX = w, maxX = 0, minY = h, maxY = 0;
        let sumX = 0, sumY = 0;
        points.forEach(p => {
          if (p.x < minX) minX = p.x;
          if (p.x > maxX) maxX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.y > maxY) maxY = p.y;
          sumX += p.x;
          sumY += p.y;
        });

        const cx = sumX / points.length;
        const cy = sumY / points.length;

        const dx = cx - impactX;
        const dy = cy - impactY;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = Math.max(0, 16 - dist * 0.015);
        const vx = (dx / dist) * force + (Math.random() - 0.5) * 4;
        const vy = (dy / dist) * force - Math.random() * 6 - 2;

        shards.push({
          points: points.map(p => ({ x: p.x - cx, y: p.y - cy })),
          cx,
          cy,
          vx,
          vy,
          rotation: 0,
          vRotation: (Math.random() - 0.5) * 0.06,
          opacity: 1
        });
      }
    }

    redWallShardsRef.current = shards;
    animateRedWallShards(offscreenCanvas, dpr, w, h);
  };

  const animateRedWallShards = (textureCanvas, dpr, w, h) => {
    const canvas = redWallCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const loop = () => {
      ctx.clearRect(0, 0, w * dpr, h * dpr);

      ctx.save();
      ctx.scale(dpr, dpr);

      let allDead = true;
      redWallShardsRef.current.forEach(shard => {
        shard.vy += 0.52; // gravity
        shard.cx += shard.vx;
        shard.cy += shard.vy;
        shard.rotation += shard.vRotation;

        if (shard.cy > h) {
          shard.opacity -= 0.035;
        }

        if (shard.opacity > 0) {
          allDead = false;

          ctx.save();
          ctx.translate(shard.cx, shard.cy);
          ctx.rotate(shard.rotation);

          ctx.beginPath();
          shard.points.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.closePath();

          ctx.clip();

          ctx.globalAlpha = Math.max(0, shard.opacity);
          ctx.drawImage(
            textureCanvas,
            0,
            0,
            w * dpr,
            h * dpr,
            -shard.cx,
            -shard.cy,
            w,
            h
          );

          ctx.restore();
        }
      });

      ctx.restore();

      if (allDead) {
        setRedWallShatteringActive(false);
        if (redWallAnimFrameRef.current) cancelAnimationFrame(redWallAnimFrameRef.current);
        if (onClose) onClose();
      } else {
        redWallAnimFrameRef.current = requestAnimationFrame(loop);
      }
    };

    redWallAnimFrameRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    return () => {
      if (redWallAnimFrameRef.current) cancelAnimationFrame(redWallAnimFrameRef.current);
    };
  }, []);

  return (
    <div 
      className={`absolute inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-crosshair select-none ${!redWallShatteringActive ? 'bg-[#ff003c]' : 'bg-transparent'}`}
      onMouseMove={(e) => {
        if (!redWallShatteringActive && canShatter) triggerRedWallShatter(e);
      }}
      onTouchMove={(e) => {
        if (!redWallShatteringActive && canShatter && e.touches && e.touches[0]) triggerRedWallShatter(e.touches[0]);
      }}
      onClick={(e) => {
        // Fallback: if they click immediately, it shatters regardless of grace period
        if (!redWallShatteringActive) triggerRedWallShatter(e);
      }}
    >
      {/* Solid HTML red screen with centered text before shatter */}
      {!redWallShatteringActive && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center select-none pointer-events-none animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-black text-black font-mono tracking-tighter uppercase max-w-4xl leading-tight">
            HAHAHA fooled u <br className="hidden md:inline" /> like ur ex did.
          </h2>
        </div>
      )}

      {/* Shard Physics Canvas overlay */}
      <canvas
        ref={redWallCanvasRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${
          redWallShatteringActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
    </div>
  );
};

export default SmashWall;
