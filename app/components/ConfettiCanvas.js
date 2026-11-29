'use client';

import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

const ConfettiCanvas = forwardRef((props, ref) => {
  const canvasRef = useRef(null);
  const piecesRef = useRef([]);
  const animActiveRef = useRef(false);

  useImperativeHandle(ref, () => ({
    trigger(count = 50) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const palette = ['#C9BAF7', '#F2B8D5', '#FFF0F6', '#DCEEFF', '#FFE69A', '#B598F5'];

      for (let i = 0; i < count; i++) {
        piecesRef.current.push({
          x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 120,
          y: window.innerHeight * 0.45,
          vx: (Math.random() - 0.5) * 14,
          vy: -Math.random() * 12 - 4,
          gravity: 0.35,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: Math.random() * 8 + 5,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 12,
          opacity: 1,
        });
      }

      if (!animActiveRef.current) {
        animActiveRef.current = true;
        animate();
      }
    },
  }));

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    piecesRef.current.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotSpeed;
      p.opacity -= 0.009;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });

    piecesRef.current = piecesRef.current.filter((p) => p.opacity > 0 && p.y < canvas.height + 50);

    if (piecesRef.current.length > 0) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animActiveRef.current = false;
    }
  };

  return <canvas ref={canvasRef} id="confetti-canvas" />;
});

ConfettiCanvas.displayName = 'ConfettiCanvas';

export default ConfettiCanvas;
