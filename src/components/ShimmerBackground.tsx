import { useEffect, useRef } from 'react';

export default function ShimmerBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#F4F4F2');
      gradient.addColorStop(0.55, '#EEE7DA');
      gradient.addColorStop(1, '#DCC89F');

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(width * 0.5, height * 0.5);
      ctx.strokeStyle = 'rgba(197, 162, 101, 0.16)';
      ctx.lineWidth = 1;

      for (let i = 0; i < 70; i++) {
        ctx.beginPath();
        const amplitude = 28 + i * 1.4;
        const offset = (i - 35) * 8;

        for (let x = -width * 0.45; x <= width * 0.45; x += 18) {
          const y = Math.sin((x + offset) * 0.012) * amplitude + (i - 35) * 4;
          if (x === -width * 0.45) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = 'rgba(197, 162, 101, 0.08)';
      ctx.beginPath();
      ctx.arc(width * 0.78, height * 0.2, Math.min(width, height) * 0.22, 0, Math.PI * 2);
      ctx.fill();
    };

    draw();
    window.addEventListener('resize', draw);

    return () => {
      window.removeEventListener('resize', draw);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
