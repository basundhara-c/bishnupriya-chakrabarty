"use client";
import { useEffect, useRef } from "react";

export function Wind({ playing, paused }: { playing: boolean; paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const glyphs = "..:+~*~+:..  .:sa.re.ga.ma.pa.dha.ni..:.";
    let frame = 0;
    let visible = false;
    let last = -100;
    let time = 0;
    function paint(now: number) {
      if (!canvas || !ctx) return;
      if (!paused && !reduce.matches && visible) frame = requestAnimationFrame(paint);
      if (now - last < 45) return;
      time += Math.min(80, now - last) * (playing ? 0.0023 : 0.00085);
      last = now;
      const { clientWidth: w, clientHeight: h } = canvas;
      const scale = Math.min(devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
        canvas.width = Math.round(w * scale);
        canvas.height = Math.round(h * scale);
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#a9531b";
      ctx.font = "10px monospace";
      for (let row = 0; row < 6; row++) {
        for (let p = 0; p < w / 6; p++) {
          const x = p * 6;
          const phase = x / w;
          const wave =
            Math.sin(phase * 11 + time + row * 0.39) * 0.16 +
            Math.sin(phase * 19 - time * 0.65 + row * 0.14) * 0.085;
          ctx.globalAlpha = (0.48 - 0.046 * row) * Math.sin(phase * Math.PI) * (playing ? 1.5 : 1);
          ctx.fillText(
            glyphs[(p + row * 3 + Math.floor(time * 4)) % glyphs.length],
            x,
            h * (0.47 + wave + 0.021 * row),
          );
        }
      }
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = -100;
      paint(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(canvas);
    reduce.addEventListener("change", restart);
    window.addEventListener("resize", restart);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change", restart);
      window.removeEventListener("resize", restart);
    };
  }, [paused, playing]);
  return <canvas ref={ref} className="wind" />;
}
