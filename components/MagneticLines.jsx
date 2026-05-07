import { useEffect, useRef } from "react";

export const MagnetLines = ({
  rows = 9,
  cols = 18,
  strength = 60,
  radius = 120,
  lineLen = 28,
  lineWidth = 1.5,
  className = "",
}) => {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { mouse.current = { x: -9999, y: -9999 }; };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const draw = () => {
      const W = canvas.offsetWidth, H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "currentColor";
      ctx.lineWidth = lineWidth;
      ctx.lineCap = "round";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * (W / cols);
          const cy = (r + 0.5) * (H / rows);
          const dx = mouse.current.x - cx;
          const dy = mouse.current.y - cy;
          const dist = Math.hypot(dx, dy);
          const pull = dist < radius ? (1 - dist / radius) * strength : 0;
          const angle = dist < radius
            ? Math.atan2(dy, dx)
            : Math.atan2(r - rows / 2, c - cols / 2) * 0.15;
          const ox = Math.cos(angle) * pull * 0.4;
          const oy = Math.sin(angle) * pull * 0.4;
          const hx = Math.cos(angle) * lineLen * 0.5;
          const hy = Math.sin(angle) * lineLen * 0.5;
          ctx.globalAlpha = 0.2 + Math.min(pull / strength, 1) * 0.7;
          ctx.beginPath();
          ctx.moveTo(cx + ox - hx, cy + oy - hy);
          ctx.lineTo(cx + ox + hx, cy + oy + hy);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [rows, cols, strength, radius, lineLen, lineWidth]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
    />
  );
};