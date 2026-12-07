import { useEffect, useRef } from "react";

type Heart = {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
  wobble: number;
};

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
  ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
  ctx.fill();
}

export default function FloatingHearts({ count = 28 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (anywhere: boolean): Heart => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 30,
      size: 8 + Math.random() * 18,
      speed: 0.2 + Math.random() * 0.5,
      alpha: 0.08 + Math.random() * 0.22,
      wobble: Math.random() * Math.PI * 2,
    });

    resize();
    const hearts: Heart[] = Array.from({ length: count }, () => spawn(true));

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const h of hearts) {
        h.y -= h.speed;
        h.wobble += 0.01;
        if (h.y < -40) Object.assign(h, spawn(false));
        ctx.fillStyle = `rgba(255, 77, 126, ${h.alpha})`;
        drawHeart(ctx, h.x + Math.sin(h.wobble) * 14, h.y, h.size);
      }
      if (!reduceMotion) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return <canvas ref={canvasRef} className="hearts" aria-hidden="true" />;
}